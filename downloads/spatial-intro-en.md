---
title: "Spatial biology"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/spatial-intro.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/spatial-intro.html>

# You know who is in the room. Do you know where they sit?

Spatial biology asks both questions at once. This page is the way in: no code until the last part.

## The map we used to throw away.

Look at this little tissue. The orange cells sit together, the gold ones make a ring around them. You saw that at once, didn’t you?

> **Mirza: Put a salad into the blender, and you still know how many tomatoes there were.**
>
> But who lay beside the cucumber? Nobody can say it any more. Look at the plate before you press the button.

For [single-cell sequencing](https://arashabadi.github.io/patoq/en/single-cell.html) we first pull the tissue apart. I still know how many cells of each kind there were. But who sat beside whom? That is gone.

Spatial methods measure the genes while the cells are still in their places.

Pulling a tissue apart does more harm than losing the map. Enzymes and warmth switch on stress genes within minutes, and fragile cells, such as neurons and fat cells, often do not survive. So the list of cells you get is not only without addresses, it is also a little biased. Many studies now use both: single cells for depth, and a slice of the same tissue for place.

> **Mirza: A list of guests tells you who came to the wedding. Only the seating plan tells you who sat with whom.**
>
> Take the tissue apart and you keep the list and lose the plan. Spatial methods keep both.

<img src="figures/dissolve-en.svg" style="width:62.0%" alt="A tissue taken apart into loose cells" />

``` python
import numpy as np

# The same cells in two tissues: 1 is an orange cell, 0 a gold one
together = np.array([[0, 0, 0, 0, 0],
                     [0, 1, 1, 1, 0],
                     [0, 1, 1, 1, 0],
                     [0, 1, 1, 1, 0],
                     [0, 0, 0, 0, 0]])
mixed = np.random.default_rng(1).permutation(together.ravel()).reshape(5, 5)

def orange_beside_orange(tissue):
    t = np.pad(tissue, 1)
    around = t[:-2, 1:-1] + t[2:, 1:-1] + t[1:-1, :-2] + t[1:-1, 2:]
    return (around * tissue).sum() / (4 * tissue.sum())

for name, tissue in (("together", together), ("mixed", mixed)):
    share = orange_beside_orange(tissue)
    print(f"{name:8}  orange cells: {tissue.sum()}  orange neighbours of orange: {share:.0%}")
# Pull the tissue apart and only the first number is left
```

What it printed when we ran it:

``` default
together  orange cells: 9  orange neighbours of orange: 67%
mixed     orange cells: 9  orange neighbours of orange: 39%
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-why-space)

## How small is one measurement?

Think of a mosaic floor. From far away you see only a colour. Here each square gives one answer for everything inside it. A spot in [Visium](https://www.10xgenomics.com/platforms/visium), one well-known method, is about 55 micrometres wide, so several cells share it.

Do the sum. A round spot 55 micrometres wide covers about 2,400 square micrometres. A cell 10 micrometres wide covers about 80. In a tightly packed tissue some thirty cells could lie under one spot; in practice it is often between one and ten, because tissue has gaps and a slice cuts many cells. The centres of the spots are 100 micrometres apart, so the space between them is not measured at all.

> **Mirza: From the plane you see a green field. From the fence you see that half of it is mint.**
>
> Fly lower, but not too low: with your nose on one leaf you lose the field.

Smaller squares, about 10 micrometres. Now most squares hold one cell or part of one. The hidden group shows up.

> **Mirza: From a plane you see a forest. From the ground you see leaves. Somewhere between, you see trees.**
>
> Too far and everything mixes. Too close and you must glue the pieces together again. Choose the height that fits your question.

Smaller still, and one cell covers many squares. More detail, but a new job: which squares belong to the same cell?

Small squares have a price: each one catches few molecules, so a single square is mostly zeros. Molecules also drift a little before they are caught, so some land in the neighbour’s square. People therefore join squares again, either in blocks of a fixed size or along the drawn edges of cells. Resolution on the box of the machine and resolution of your answer are two different numbers.

<img src="figures/zoom-en.svg" style="width:62.0%" alt="The same tissue seen through larger or smaller squares" />

``` python
import math

import numpy as np

spot = math.pi * (55 / 2) ** 2
cell = math.pi * (10 / 2) ** 2
print(f"spot {spot:.0f} µm², cell {cell:.0f} µm², at most about {spot / cell:.0f} cells under a spot")

# 300 cells in a square of 200 µm. A small group near one corner is of another kind
rng = np.random.default_rng(0)
where = rng.uniform(0, 200, (300, 2))
rare = np.linalg.norm(where - [150, 150], axis=1) < 15

for width in (100, 50, 10):
    square = (where // width).astype(int)
    ids = square[:, 0] * 1000 + square[:, 1]
    purest = max(rare[ids == i].mean() for i in np.unique(ids))
    per = len(where) / len(np.unique(ids))
    print(f"squares of {width:3} µm: {per:5.1f} cells in each, the rare kind fills at most {purest:.0%} of one")
```

What it printed when we ran it:

``` default
spot 2376 µm², cell 79 µm², at most about 30 cells under a spot
squares of 100 µm:  75.0 cells in each, the rare kind fills at most 2% of one
squares of  50 µm:  18.8 cells in each, the rare kind fills at most 8% of one
squares of  10 µm:   1.4 cells in each, the rare kind fills at most 100% of one
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-resolution)

## Two families of methods

**Read the address.** The slide is covered with tiny addresses. RNA sticks to the nearest one, and a sequencer reads both. You can look at almost every gene, but a square may hold no cell, one, or many. [Visium](https://www.10xgenomics.com/platforms/visium) and Slide-seq work this way.

**Take photographs.** You choose a list of genes, and a microscope finds their molecules one by one. You see inside the cell, but only what was on your list. [Xenium](https://www.10xgenomics.com/platforms/xenium) and MERFISH work this way.

Neither is better. If you do not know which genes matter, start wide. If you already know, and the place matters most, go close. Proteins can be photographed too, for example with [COMET](https://lunaphore.com/products/comet/).

How does a photograph name a gene? Each molecule is lit up and washed in several rounds, and each gene has its own pattern of light and dark over those rounds, a barcode in time. With 16 rounds and carefully spaced codes, a few hundred to thousands of genes can be told apart, and a single wrong flash can still be recognised as an error. The limit is crowding: when too many molecules glow in one place, their dots melt together.

## One cell, three records.

A spatial dataset keeps a picture, a table of counts, and the coordinates. The number of the cell ties them together, like a student number on an exam, a photo and a seating plan.

Two coordinate systems cause most of the trouble. The picture counts in pixels, usually from the top left corner with y going down. The biology is in micrometres, often with y going up. A number called pixel size joins them, for example 0.5 micrometres per pixel. Write the unit in the name of the column, `x_um` or `x_px`, and half of the classic mistakes disappear.

> **Mirza: One photo counts from the top of the page, the other map from the bottom. Put them together and everybody stands on their head.**
>
> Before the big analysis, find three people you know in the photo, in the list and on the map. If they agree, go on.

So before any clever analysis, I pick a few cells and follow them by hand through all three. A shifted number gives no error message. It only gives a beautiful wrong map.

In Python, [AnnData](https://anndata.readthedocs.io/) holds the table and [SpatialData](https://spatialdata.scverse.org/) holds everything together.

<img src="figures/linked-en.svg" style="width:62.0%" alt="One cell in the picture, the table and the map" />

``` python
import numpy as np

# Three records of the same cells, joined by the number of the cell
picture = np.zeros((40, 40), int)                 # each pixel holds a cell number, 0 is empty
picture[5:12, 6:14] = 1
picture[20:30, 18:26] = 2
table = {1: {"CD3E": 7, "MS4A1": 0}, 2: {"CD3E": 0, "MS4A1": 9}}
place_um = {1: (4.75, 4.0), 2: (10.75, 12.25)}    # x, y in micrometres
pixel_um = 0.5

for cell in table:
    rows, cols = np.nonzero(picture == cell)
    centre = (float(cols.mean() * pixel_um), float(rows.mean() * pixel_um))
    miss = np.hypot(centre[0] - place_um[cell][0], centre[1] - place_um[cell][1])
    print(f"cell {cell}: {table[cell]}  picture {centre}  table {place_um[cell]}  miss {miss:.2f} µm")

assert set(np.unique(picture)) - {0} == set(table) == set(place_um), "the records do not fit"
```

What it printed when we ran it:

``` default
cell 1: {'CD3E': 7, 'MS4A1': 0}  picture (4.75, 4.0)  table (4.75, 4.0)  miss 0.00 µm
cell 2: {'CD3E': 0, 'MS4A1': 9}  picture (10.75, 12.25)  table (10.75, 12.25)  miss 0.00 µm
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-three-records)

## From picture to cells

Before you can count a cell, someone has to draw its edge. This is called segmentation. A model such as [Cellpose](https://www.cellpose.org/) does the drawing, but people make choices before it and after it. Here are two that quietly change the answer.

## What counts as dark?

Your phone does this too: it looks at the whole photo and decides what is black and what is white. We do the same to a tissue before the model sees it.

> **Mirza: Your phone photographs a white cat in the snow, and the cat turns grey.**
>
> The cat did not change. The phone looked at all that snow. Empty glass is snow.

Now put more empty glass in the picture. The cells did not change, but one row of them looks different. The model gets that row.

So write down which pixels set the scale. Only then can two slides be compared.

A common choice is to map the 1st percentile of the pixels to black and the 99th to white. If half of the picture is empty glass, those percentiles describe glass, not tissue. Compute them on tissue only, or use one fixed scale for all slides of a study. And keep the raw picture. The stretched one is for the eye and for the model, never for measuring how much protein there was.

<img src="figures/scale-en.svg" style="width:62.0%" alt="Blank glass changes how bright the cells look" />

``` python
import numpy as np

rng = np.random.default_rng(0)
tissue = rng.normal(400, 80, 10_000)              # pixels of cells
glass = rng.normal(100, 5, 40_000)                # empty glass around them

def scale(pixels, based_on):
    low, high = np.percentile(based_on, [1, 99])
    return np.clip((pixels - low) / (high - low), 0, 1)

print("tissue only:       ", scale(tissue, tissue).mean().round(2))
print("with a lot of glass:", scale(tissue, np.concatenate([tissue, glass])).mean().round(2))
# The cells did not change. Only the pixels that set the scale did
```

What it printed when we ran it:

``` default
tissue only:        0.51
with a lot of glass: 0.7
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-intensity-scale)

## A cell on the border.

A whole slide is too big for one go, so we cut it into tiles. Each tile looks a little past its edge, or it would see half a cell. But now two tiles see the same cell.

How far should a tile look past its edge? At least as far as the largest cell is wide, and better a little more, because the model also uses what is around a cell. For cells of 20 micrometres and pixels of 0.5, that is 40 pixels at the very least; people often take 60 to 100. A quick check afterwards: draw the density of cells along the slide. A stripe that repeats at the tile size is a seam, not biology.

> **Mirza: You count sheep in two photos, and one sheep stands exactly on the edge.**
>
> Counted twice, or never. My rule: the sheep belongs to the photo with its middle.

We need a rule. Mine is simple: the tile that holds the centre keeps the cell. Other tools join the two outlines into one. Either is fine, if you know which one you used and you check the seams.

<img src="figures/seam-en.svg" style="width:62.0%" alt="A cell on the border between two tiles" />

``` python
# Cells of 20 µm on a strip of 1,000 pixels, cut into tiles of 250. One pixel is 0.5 µm
centres = [60, 130, 245, 252, 330, 495, 505, 610, 748, 760, 880]
half_cell, tile, overlap = 20, 250, 40

def tiles_that_see(centre):
    return [t for t in range(4)
            if centre + half_cell <= (t + 1) * tile + overlap and centre - half_cell >= t * tile - overlap]

seen = [(c, t) for c in centres for t in tiles_that_see(c)]
kept = [(c, t) for c, t in seen if t * tile <= c < (t + 1) * tile]    # the tile with the centre keeps it

print("real cells:", len(centres))
print("seen by all tiles together:", len(seen))
print("after the rule:", len(kept))
assert [c for c, _ in kept] == centres
```

What it printed when we ran it:

``` default
real cells: 11
seen by all tiles together: 17
after the rule: 11
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-tile-borders)

## Before you book the machine

Four questions are cheaper on paper than on a slide:

1.  **How many animals or people?** Ten thousand cells from one mouse are still [one mouse](https://arashabadi.github.io/patoq/en/spatial-python.html#cells-or-animals). Two slices of the same block are not two animals either.
2.  **Which slide goes when?** If all patients run on Monday and all healthy people on Friday, you measured the day.
3.  **Where was the slice cut?** The top and the middle of an organ can look like two different diseases.
4.  **What would change your mind?** Write the comparison and the distance before you see the picture. Pretty pictures are persuasive.

## Your first spatial question in Python

How many B cells are near each T cell? Five cells are enough to see the whole idea. Read it first, and guess the two printed lines.

``` python
import numpy as np

# five cells: where they are (in micrometres) and what they are
where = np.array([[10, 10], [18, 12], [25, 30], [60, 55], [66, 50]])
kind = np.array(["T", "B", "B", "T", "B"])

# the distance from every cell to every other cell
gap = np.linalg.norm(where[:, None] - where[None, :], axis=2)

for reach in (10, 30):
    close = (gap <= reach) & (gap > 0)
    print(reach, "µm:", close[kind == "T"][:, kind == "B"].sum(axis=1))
```

### See what it prints

``` text
10 µm: [1 1]
30 µm: [2 1]
```

Same cells, another distance, another answer. That is why the next page starts with [choosing the distance](https://arashabadi.github.io/patoq/en/spatial-python.html#lab).

With real data you will not write this by hand. [Squidpy](https://squidpy.scverse.org/) builds the neighbours for a million cells. But now you know what to ask it.

``` python
import numpy as np

# five cells: where they are (in micrometres) and what they are
where = np.array([[10, 10], [18, 12], [25, 30], [60, 55], [66, 50]])
kind = np.array(["T", "B", "B", "T", "B"])

# the distance from every cell to every other cell
gap = np.linalg.norm(where[:, None] - where[None, :], axis=2)

for reach in (10, 30):
    close = (gap <= reach) & (gap > 0)
    print(reach, "µm:", close[kind == "T"][:, kind == "B"].sum(axis=1))
```

What it printed when we ran it:

``` default
10 µm: [1 1]
30 µm: [2 1]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-first-python)

## Where this road goes

We are building a full course here, in Python, for biologists. Three pages are ready. The rest will come one by one:

- **Ready.** The map (this page) and [Inside a tissue](https://arashabadi.github.io/patoq/en/spatial-python.html): distance, borders, slices, replicates. Then [Every layer in its place](https://arashabadi.github.io/patoq/en/spatial-omics.html): proteins, sugars, quality, patterns, regions and tools.
- **Next.** One real public dataset, from the file to the figure.
- **Later.** Unmixing spots, whole tissues in 3D, comparing many samples.

You do not have to wait for us. [OSTA](https://lmweber.org/OSTA/) teaches the whole subject in R, and [Single-cell best practices](https://www.sc-best-practices.org/spatial/introduction) has spatial chapters in Python. Both are free.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Look 60 micrometres around each T cell instead of 30.**

  ``` default
  - (10, 30)
  + (10, 60)
  ```

  The second T cell now has two B neighbours, like the first. The difference between them is gone.

  You chose the distance, so you also chose the answer. Say it, and say why.

- **Leave only 100 pixels of glass in the picture.**

  ``` default
  - 40_000)
  + 100)
  ```

  The mean of the tissue is 0.61 instead of 0.70. We did not touch one cell.

  If a slide has more empty glass, its cells look brighter. Check what set the scale before you compare two slides.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb) also runs in Jupyter. The files are in [`3-spatial-intro/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/3-spatial-intro/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4.

## Try it yourself

Choose a spatial figure from a paper you like. Find three things: how wide is one measurement, how many animals or people are behind it, and who drew the edges of the cells. Which one was hardest to find?

## Read the source

- [Orchestrating Spatial Transcriptomics Analysis with Bioconductor](https://doi.org/10.1101/2025.11.20.688607)

  Crowell and others. bioRxiv, 2025 (preprint)

  The book OSTA in a paper. Its order helped us plan this section.

- [Best practices for single-cell analysis across modalities](https://doi.org/10.1038/s41576-023-00586-w)

  Heumos and others. Nature Reviews Genetics, 2023

  What experienced people do at each step, and why.

- [Visualization and analysis of gene expression in tissue sections by spatial transcriptomics](https://doi.org/10.1126/science.aaf2403)

  Ståhl and others. Science, 2016

  The paper that put gene counts back on the tissue.

## Where this comes from

We looked at how two open books order the subject: [OSTA](https://lmweber.org/OSTA/) (CC BY 4.0) and [Single-cell best practices](https://www.sc-best-practices.org/) (Apache 2.0). The words, pictures, invented data and code here are our own. The authors of those books did not check or approve this page.
