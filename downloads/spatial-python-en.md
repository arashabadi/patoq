---
title: "Inside a tissue"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/spatial-python.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/spatial-python.html>

# Two cells stand side by side. Are they talking?

Perhaps. Being close is where the question begins, not where it ends.

## Near is not the same as together.

I drew this row after the [carvings on the Apadana stairs](https://www.livius.org/articles/place/persepolis/persepolis-photos/persepolis-apadana-east-stairs) at Persepolis, an ancient palace complex in Iran. Think of people waiting in line at a coffee shop. Who came together? Drag the light to find a clue.

> **Mirza: Every morning you stand beside the same person at the bus stop. You have never said a word.**
>
> Near is only a chance to talk. Look for the hand, not for the metres.

In my drawing, only one pair is holding hands. Measuring the gaps alone would miss that clue. On the stairs, a courtier takes a visitor by the hand.

> **Mirza: Two people in a lift stand close. That does not make them friends.**
>
> You need a sign: a word, a smile, a hand. For cells that is a signal on one side and a receiver on the other.

Cells are the same. A map of a tissue shows who is near whom. To say that two cells talk, you need more: a signal, a receiver, and an experiment.

Signals travel different distances. Some need the two membranes to touch, as when a T cell reads another cell. Others are small proteins that spread a few cell widths before they are caught. So “near” should follow the signal you have in mind. And finding the gene for a signal in one cell and its receiver in the next is still only a possibility: RNA is not protein, and a protein may never be sent out.

<img src="figures/relief-en.svg" style="width:62.0%" alt="Two men hand in hand beside others who only stand near" />

``` python
# Seven people in a row. Near is a distance; together is something you must see
place = {"a": 0.0, "b": 1.1, "c": 2.0, "d": 3.1, "e": 3.9, "f": 5.0, "g": 5.9}
holding_hands = {("d", "e")}

names = list(place)
near = [(p, q) for p, q in zip(names, names[1:]) if place[q] - place[p] < 1.0]
print("near:    ", near)
print("together:", [pair for pair in near if pair in holding_hands])

# For cells: near, one sends the signal, and the other one can hear it
cells = {1: {"x": 0, "sends": True, "hears": False}, 2: {"x": 12, "sends": False, "hears": True},
         3: {"x": 15, "sends": False, "hears": False}, 4: {"x": 90, "sends": False, "hears": True}}
print("could talk:", [(i, j) for i, p in cells.items() for j, q in cells.items()
                      if i != j and abs(p["x"] - q["x"]) <= 30 and p["sends"] and q["hears"]])
```

What it printed when we ran it:

``` default
near:     [('b', 'c'), ('d', 'e'), ('f', 'g')]
together: [('d', 'e')]
could talk: [(1, 2)]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-near-is-not-contact)

## How far away is a neighbour?

You decide. With a small circle, the cell in the middle is surrounded by its own kind.

> **Mirza: Is my family noisy? Ask in the next room, and then ask three houses away.**
>
> The family is the same, only your circle grew. Choose the circle first, then ask.

Drag the edge of the circle outward. The very same tissue now gives another answer.

> **Mirza: In a town where six of ten people wear a hat, six of your ten neighbours will wear one too. It says nothing about you.**
>
> So mix all the hats at random and count again, many times. Only if you beat that game is there something to tell.

So choose the distance before you look, for a reason from biology. Then try a few other distances and say honestly whether the answer survives.

A number of neighbours means nothing without a comparison. If 60% of all cells are B cells, then 60% of anybody’s neighbours are B cells by luck. So shuffle the labels, keep the positions, and count again, a thousand times. If the real count is higher than in almost all shuffles, the two types meet more often than luck allows. Shuffle inside each region of the tissue, or you only rediscover that a tissue has regions.

<img src="figures/radius-en.svg" style="width:62.0%" alt="Choosing how far a neighbour can be" />

``` python
import numpy as np

rng = np.random.default_rng(7)

# A ball of T cells inside a tissue of B cells
where = rng.uniform(0, 300, (600, 2))
kind = np.where(np.linalg.norm(where - 150, axis=1) < 60, "T", "B")
gap = np.linalg.norm(where[:, None] - where[None, :], axis=2)

def b_share(kind, reach):
    """Among the neighbours of T cells, how many are B cells?"""
    close = (gap <= reach) & (gap > 0)
    around_t = close[kind == "T"]
    return around_t[:, kind == "B"].sum() / around_t.sum()

for reach in (15, 30, 60, 100):
    real = b_share(kind, reach)
    luck = [b_share(rng.permutation(kind), reach) for _ in range(200)]
    lower = np.mean([q <= real for q in luck])
    print(f"{reach:3} µm: {real:.0%} B cells, by luck {np.mean(luck):.0%}, "
          f"shuffles as low as this: {lower:.1%}")
```

What it printed when we ran it:

``` default
 15 µm: 7% B cells, by luck 89%, shuffles as low as this: 0.0%
 30 µm: 23% B cells, by luck 89%, shuffles as low as this: 0.0%
 60 µm: 48% B cells, by luck 89%, shuffles as low as this: 0.0%
100 µm: 68% B cells, by luck 89%, shuffles as low as this: 0.0%
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-lab)

## Where does one cell end?

Every dot is [one RNA molecule](https://www.genome.gov/genetics-glossary/RNA-Ribonucleic-Acid). The computer draws a wall between the cells and says which dot belongs to whom.

> **Mirza: Move the garden fence half a metre, and suddenly you own the neighbour’s cherry tree.**
>
> You planted nothing. If a T cell suddenly has the fruit of a B cell, look at the fence.

Move the wall a little. The left cell now seems to use a gene that it never used. Nothing in the tissue has changed.

Drawing these walls is called segmentation. When a cell shows two identities at once, check the wall before you announce a new kind of cell.

Here is a test you can do on any dataset. List pairs of genes that should never share a cell, for example CD3E of T cells and MS4A1 of B cells. Count how many cells show both. In well separated single-cell data that share is small. If your spatial data shows many more, the walls are leaking. You can shrink the outlines a little and see whether the strange cells disappear.

<img src="figures/border-en.svg" style="width:62.0%" alt="Moving the wall between two cells" />

``` python
# Each dot is one RNA molecule: its place on a line and its gene
dots = [(2, "CD3E"), (5, "CD3E"), (8, "CD3E"), (11, "CD3E"),
        (13, "MS4A1"), (16, "MS4A1"), (19, "MS4A1"), (22, "MS4A1")]

def count(wall):
    cells = {"left": {}, "right": {}}
    for x, gene in dots:
        cell = cells["left" if x < wall else "right"]
        cell[gene] = cell.get(gene, 0) + 1
    return cells

for wall in (12, 17):
    cells = count(wall)
    double = [name for name, genes in cells.items() if {"CD3E", "MS4A1"} <= set(genes)]
    print(f"wall at {wall}: {cells}  two identities at once: {double or 'nobody'}")
```

What it printed when we ran it:

``` default
wall at 12: {'left': {'CD3E': 4}, 'right': {'MS4A1': 4}}  two identities at once: nobody
wall at 17: {'left': {'CD3E': 4, 'MS4A1': 2}, 'right': {'MS4A1': 2}}  two identities at once: ['left']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-spatial-foundation-labs)

## A slice has a top and a bottom.

Seen from above, these two cells touch.

> **Mirza: In the holiday photo you hold the tower between two fingers.**
>
> The photo is flat, the tower was far behind you. A slice of tissue plays the same trick.

Drag to look from the side. One is near the top of the slice and the other near the bottom. A flat picture hides the depth.

A slice is typically 5 to 10 micrometres thick, about as thick as a small cell is wide. So most cells you see are cut, and some of their molecules went to the next slice. Two cells can overlap in the picture without touching. Thicker slices and microscopes that focus at several depths help. For thin slices, say “close in the picture”, and do not say “in contact”.

<img src="figures/depth-en.svg" style="width:62.0%" alt="Two cells seen from above and from the side" />

``` python
import math

# Two cells in a slice: x, y and depth of the centre, and the radius, all in micrometres
a = (10, 10, 2, 4)
b = (15, 10, 12, 4)

flat = math.dist(a[:2], b[:2])
real = math.dist(a[:3], b[:3])
touch = a[3] + b[3]

print(f"from above: {flat:.1f} µm apart ->", "they touch" if flat <= touch else "apart")
print(f"in depth:  {real:.1f} µm apart ->", "they touch" if real <= touch else "apart")
```

What it printed when we ran it:

``` default
from above: 5.0 µm apart -> they touch
in depth:  11.2 µm apart -> apart
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-flat-pictures)

## One spot, many cells.

Some methods do not measure single cells. They measure a spot that covers several cells and give one answer for all of them. Drag the spot.

> **Mirza: Taste a soup and guess what is in it. If you never heard of saffron, you will say: turmeric.**
>
> The guess sounds sure and is wrong, because the right answer was not on your list. Unmixing spots works like this.

The colour below is the mix that the machine reports. Two very different neighbourhoods can give nearly the same colour.

Can the mix be taken apart again? Partly. If you know from single-cell data what each pure type looks like, a program searches for the shares that together give the measured spot. That is called deconvolution. It fails quietly when a type is missing from your reference, because its signal is then handed to the most similar type. So always check one share against a marker that you can see in the picture.

<img src="figures/spot-en.svg" style="width:62.0%" alt="One measuring spot covering several cells" />

``` python
import numpy as np

# What each pure kind looks like (columns), for five genes (rows)
pure = np.array([[9, 1, 0],
                 [8, 0, 1],
                 [1, 9, 1],
                 [0, 8, 2],
                 [1, 1, 9]], float)
share = np.array([0.6, 0.3, 0.1])
spot = pure @ share                                  # the machine sees only this mix

def unmix(pure, spot, rounds=5000):
    """Shares that are never negative and rebuild the spot (multiplicative updates)."""
    w = np.ones(pure.shape[1])
    for _ in range(rounds):
        w *= (pure.T @ spot) / (pure.T @ (pure @ w) + 1e-12)
    return w / w.sum(), np.abs(pure @ w - spot).max()

shares, miss = unmix(pure, spot)
print("all kinds known:   ", shares.round(2), "largest miss", round(miss, 2))
shares, miss = unmix(pure[:, :2], spot)
print("third kind missing:", shares.round(2), "largest miss", round(miss, 2))
```

What it printed when we ran it:

``` default
all kinds known:    [0.6 0.3 0.1] largest miss 0.0
third kind missing: [0.65 0.35] largest miss 0.87
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-mixed-spots)

## Lay one slice over another.

Often one slice shows RNA and the next one shows proteins. To compare them, they must lie exactly on top of each other.

> **Mirza: You put the plastic film on the phone. A tiny shift, and the hole is no longer over the camera.**
>
> Ten micrometres are one cell. That is a big hole on the wrong eye.

Drag until the rings fall on the dots. A miss of ten micrometres is about one cell, enough to give a signal to the wrong neighbour.

Laying slices over each other is called registration. First turn and shift the whole slice, then, if needed, stretch it gently, because tissue shrinks and folds. More freedom always gives a prettier match, so do not judge it with the same points you used for the fit. Keep a few landmarks aside, such as the corner of a vessel, and report how far apart they are after the fit, in micrometres.

<img src="figures/align-en.svg" style="width:62.0%" alt="Laying one tissue slice over another" />

``` python
import numpy as np

rng = np.random.default_rng(0)
first = rng.uniform(0, 100, (12, 2))                 # landmarks in the first slice
angle = np.radians(20)
turn = np.array([[np.cos(angle), -np.sin(angle)], [np.sin(angle), np.cos(angle)]])
second = first @ turn.T + [30, -10] + rng.normal(0, 0.5, first.shape)

def fit(a, b):
    """The best turn and shift from a to b (Kabsch)."""
    ca, cb = a.mean(axis=0), b.mean(axis=0)
    u, _, vt = np.linalg.svd((a - ca).T @ (b - cb))
    flip = np.diag([1, np.sign(np.linalg.det(vt.T @ u.T))])
    r = vt.T @ flip @ u.T
    return r, cb - r @ ca

use, keep = slice(0, 8), slice(8, 12)                # four landmarks stay aside for the check
r, shift = fit(first[use], second[use])
miss = np.linalg.norm(first @ r.T + shift - second, axis=1)
print("before:", np.linalg.norm(first - second, axis=1).mean().round(1), "µm")
print("turn:", np.degrees(np.arctan2(r[1, 0], r[0, 0])).round(1), "degrees")
print("after, landmarks used:      ", miss[use].mean().round(2), "µm")
print("after, landmarks kept aside:", miss[keep].mean().round(2), "µm")
```

What it printed when we ran it:

``` default
before: 19.5 µm
turn: 20.2 degrees
after, landmarks used:       0.38 µm
after, landmarks kept aside: 0.75 µm
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-line-up-two-slices)

## More cells, or more animals?

Three mice in the upper row, twelve in the lower one. The bar shows how unsure we still are. Shorter is better.

> **Mirza: Ask one person a thousand times which tea is best. You now have one opinion, very exactly.**
>
> To know what the town drinks, ask more people, not more often.

Measure ten thousand cells from every mouse. After a while the bar stops shrinking, because [three mice are still only three mice](https://doi.org/10.1038/s41467-021-25960-2).

Cells of one mouse are alike because they share a mouse. The spread has two parts: between mice, and inside a mouse. More cells shrink only the second part. With 3 mice, a spread between mice of 2 and inside them of 8, the uncertainty is the square root of 2² ÷ 3 + 8² ÷ (all cells). With 100 cells per mouse it is 1.24. With 10,000 it is 1.16. With 12 mice and only 100 cells each it is 0.62.

> **Mirza: Ask one family a hundred questions. You know that family very well, and still nothing about the city.**
>
> To know the city, ring at more doors. For us the doors are mice and people, not cells.

<img src="figures/animals-en.svg" style="width:62.0%" alt="More cells or more animals" />

**More cells, or more animals?**

``` math
SE = \sqrt{\frac{B^2}{m} + \frac{W^2}{m \times c}}
```

Two kinds of luck under one root: which mice you got, and which cells you got from them.

- $`B`$: How much the mice differ from each other. B for between.
- $`m`$: The number of mice.
- $`\frac{B^2}{m}`$: The luck of the mice. Only more mice make it smaller. Cells do not appear here at all!
- $`W`$: How much the cells of one mouse differ. W for within.
- $`c`$: The cells you measured in each mouse.
- $`\frac{W^2}{m \times c}`$: The luck of the cells, shared by all cells together. With thousands of cells it is nearly zero.
- $`SE`$: How far the mean of your group may be off.

``` python
import math

def unsure(mice, cells_per_mouse, between=2, inside=8):
    return math.sqrt(between**2 / mice + inside**2 / (mice * cells_per_mouse))

for mice in (3, 12):
    for cells in (10, 100, 10_000):
        print(f"{mice:2} mice, {cells:6,} cells from each: ± {unsure(mice, cells):.2f}")
# Ten thousand cells from three mice are worse than ten cells from twelve
```

What it printed when we ran it:

``` default
 3 mice,     10 cells from each: ± 1.86
 3 mice,    100 cells from each: ± 1.24
 3 mice, 10,000 cells from each: ± 1.16
12 mice,     10 cells from each: ± 0.93
12 mice,    100 cells from each: ± 0.62
12 mice, 10,000 cells from each: ± 0.58
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-cells-or-animals)

## The average looked fine.

A model predicts genes from a picture of the tissue. Its average score is 0.85. Good enough?

> **Mirza: My head is in the oven, my feet are in the fridge. On average I feel fine.**
>
> Open the average and look for the coldest foot. Perhaps it is your gene.

Open the average and look at each gene. One of them failed completely. If that gene is the one you need, the model is useless to you.

Compare with the lazy guess too. Many genes simply follow how many cells are in a place, and a crowded place looks dark in the picture. A model can score well by counting nuclei and knowing no biology. So report the score of every gene, name the simple rival, and test on patients and hospitals the model has never seen, because staining differs from one laboratory to the next.

<img src="figures/average-en.svg" style="width:62.0%" alt="A good average hiding one failure" />

``` python
import numpy as np

rng = np.random.default_rng(1)
places = 400
crowd = rng.gamma(5, 1, places)                      # how many cells are in each place
genes = {f"gene_{i}": crowd + rng.normal(0, 0.8, places) for i in range(1, 8)}
genes["the_one_you_need"] = rng.normal(5, 1, places)      # does not follow the crowd

truth = np.array(list(genes.values()))
model = np.array([crowd + rng.normal(0, 0.5, places) for _ in genes])  # it only learned the crowd

scores = [np.corrcoef(m, t)[0, 1] for m, t in zip(model, truth)]
lazy = [np.corrcoef(crowd, t)[0, 1] for t in truth]       # counting nuclei, nothing else
print(f"average score {np.mean(scores):.2f}, lazy guess {np.mean(lazy):.2f}")
for name, s in zip(genes, scores):
    print(f"  {name:17} {s:5.2f}", "<- failed" if s < 0.3 else "")
```

What it printed when we ran it:

``` default
average score 0.78, lazy guess 0.80
  gene_1             0.90
  gene_2             0.90
  gene_3             0.91
  gene_4             0.91
  gene_5             0.92
  gene_6             0.90
  gene_7             0.91
  the_one_you_need  -0.11 < failed
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-a-good-average)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Let the mice be almost the same: a spread of 0.2 between them.**

  ``` default
  - between=2, inside=8
  + between=0.2, inside=8
  ```

  Now more cells do help: from 1.47 with 10 cells to 0.12 with 10,000. Before, three mice stopped at 1.16.

  What limits you decides what to buy. Find the largest spread first, then spend your money there.

- **Move the wall to the left instead of the right.**

  ``` default
  - (12, 17)
  + (12, 9)
  ```

  Now the right cell has two identities. One molecule in the wrong cell was enough.

  A strange new cell type may be a wall in the wrong place. Look at the picture before you give it a name.

- **Add many more easy genes to the test.**

  ``` default
  - for i in range(1, 8)}
  + for i in range(1, 40)}
  ```

  The average rises from 0.78 to 0.89. The gene you need fails exactly as before, and the lazy guess is still a little better.

  An average can be improved without improving anything. Ask for the score of the thing you care about.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb) also runs in Jupyter. The files are in [`4-spatial-python/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/4-spatial-python/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4.

## Try it yourself

Take a small public spatial dataset. Draw the cells. Choose a distance, count the neighbours of one cell type, and write the number down.

Then double the distance and count again. Tell a friend both numbers, not only the nicer one.

## Read the source

- [Visualization and analysis of gene expression in tissue sections by spatial transcriptomics](https://doi.org/10.1126/science.aaf2403)

  Ståhl and others. Science, 2016

  The paper that put gene counts back on the tissue.

- [Exploring tissue architecture using spatial transcriptomics](https://doi.org/10.1038/s41586-021-03634-9)

  Rao and others. Nature, 2021

  A readable overview of the methods and their limits.

- [Museum of spatial transcriptomics](https://doi.org/10.1038/s41592-022-01409-2)

  Moses, Pachter. Nature Methods, 2022

  The history of the field, with a large collection of examples.

- [Squidpy: a scalable framework for spatial omics analysis](https://doi.org/10.1038/s41592-021-01358-2)

  Palla and others. Nature Methods, 2022

  The Python tool for neighbours, distances and images.

- [SpatialData: an open and universal data framework for spatial omics](https://doi.org/10.1038/s41592-024-02212-x)

  Marconato and others. Nature Methods, 2024

  How to keep images, cells and coordinates together.

- [High resolution mapping of the tumor microenvironment using integrated single-cell, spatial and in situ analysis](https://doi.org/10.1038/s41467-023-43458-x)

  Janesick and others. Nature Communications, 2023

  Several methods on one breast tumour. A good dataset for practice.

- [Confronting false discoveries in single-cell differential expression](https://doi.org/10.1038/s41467-021-25960-2)

  Squair and others. Nature Communications, 2021

  Why cells cannot stand in for animals or patients.

### Multimodal Spatial Biology by DigitalSreeni

سه جور عکس از همون برش‌های بافت: رنگ‌آمیزی معمولی (H&E)، پروتئین با کامت (COMET) و آران‌ای با زنیوم (Xenium). ویدیوها قدم‌به‌قدم نشون می‌دن چطور عکس‌ها رو روی هم بندازی، سلول‌ها رو جدا کنی و سیگنال‌ها رو با هم مقایسه کنی.

Three kinds of pictures of the same tissue slices: ordinary H&E staining, proteins with COMET, and RNA with Xenium. Step by step, the videos line the pictures up, separate the cells and compare the signals.

- [YouTube playlist](https://www.youtube.com/playlist?list=PLH_6wD9oP3kc)
- [Companion code and notebooks](https://github.com/bnsreenu/Multimodal-Spatial-Biology)

### More about neighbours, for later

**Say what you count.** Pairs of cells, the mix around one cell, the nearest cell, or the distance to an airway? They are different questions. The distance to the middle of an airway is not the distance to its wall.

**A fixed distance or a fixed number?** With a fixed distance, crowded places give more neighbours. With the nearest six, a lonely cell gets neighbours that are far away. Look at both on the tissue before you choose.

**Shuffling needs a reason.** A common test shuffles the names of the cells and asks if the pattern was luck. But if some cells can only live in one part of the tissue, shuffling them everywhere is an unfair comparison. Decide where they may move from the biology, not from the p value.

**Compare samples, not cells.** First get one number for each animal or person. Then compare those numbers.
