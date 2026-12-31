---
title: "Every layer in its place"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/spatial-omics.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/spatial-omics.html>

# A tissue has many maps. Which one do you need?

RNA, proteins, sugars and fats, open DNA: today all of them can be measured in their places. This page walks the road from the picture to the answer. Its order follows the free book [OSTA](https://bioconductor.org/books/release/OSTA/). If the subject is new to you, begin with [who sits where](https://arashabadi.github.io/patoq/en/spatial-intro.html).

## Which map answers which question?

A city has a street map, a map of the underground and a map of the rents. None is the true one. You take the one that fits your question, and it is the same with a tissue.

| Layer and method | Good for | Its price |
|----|----|----|
| RNA, read by a sequencer `Visium`, `Visium HD`, `Slide-seq`, `Stereo-seq` | Nearly every gene, when you do not know what to look for | A spot or square is not a cell |
| RNA, seen by a microscope `Xenium`, `CosMx`, `MERSCOPE` | Single molecules inside cells | Only the genes on your list |
| Proteins, with light `COMET`, `PhenoCycler` (CODEX), `CyCIF` | Who a cell is and what it does | Every antibody must be tested |
| Proteins, with metals `IMC`, `MIBI` | About 40 at once, without glow | Small areas, slowly |
| Proteins, weighed [`Deep Visual Proteomics`](https://doi.org/10.1038/s41587-022-01302-5), [`openDVP`](https://doi.org/10.1038/s41592-026-03262-z) | Thousands of proteins without antibodies | Cut out cell by cell |
| Metabolites and fats `MALDI`, `DESI` | What the tissue burns and builds | A weight is not yet a name |
| Open DNA [`spatial-ATAC-seq`](https://doi.org/10.1038/s41586-022-05094-1) | Which switches are open, and where | Very few pieces in each square |
| Two layers on one slice [`spatial CITE-seq`](https://doi.org/10.1038/s41587-023-01676-0), `DBiT-seq` | How RNA and protein agree | Each layer is a little weaker |

Three words decide: how many things (plex), how small (resolution), how many of the real molecules are found (sensitivity). No machine wins in all three, and the brochures talk about the one where they win. [A comparison on the same tumours](https://doi.org/10.1038/s41467-025-63414-1) is worth more than three brochures.

## A word made of light.

How does a microscope tell a thousand genes apart when it knows only a few colours? Like a lighthouse: not by its colour, but by its rhythm. The slide is photographed many times, and in each round every molecule is either on or off.

> **Mirza: On a bad phone line you say “B as in Berlin”. One crackle, and the other still understands.**
>
> The words of the genes are long for the same reason. And “blank” is the name nobody has.

The words are chosen far apart, so that one wrong light still leads to the right gene. In our small book each two words differ in four rounds. One mistake is repaired. Two mistakes and nobody knows, so the dot is thrown away.

Some words belong to no gene at all. If they are “found”, you are counting your own mistakes, and that is wonderful: now you know how many there are. [Negative probes](https://bioconductor.org/books/release/OSTA/pages/img-introduction.html) do the same for sticking. A gene that is not clearly above these controls was not measured, whatever the table says.

<img src="figures/tissue-code-en.svg" style="width:62.0%" alt="Five dots over eight rounds of light" />

``` python
# On (1) or off (0) in each of eight rounds of photographs
book = {"CD3E": "11110000", "MS4A1": "11001100", "LYZ": "10101010", "blank": "00111100"}
dots = ["11110000", "11010000", "10101011", "11000000", "00111100"]


def differences(a, b):
    return sum(x != y for x, y in zip(a, b))


def read(dot):
    best = min(book, key=lambda gene: differences(dot, book[gene]))
    # The words differ in four rounds, so one mistake still leads home, and two do not
    return best if differences(dot, book[best]) <= 1 else "thrown away"


words = list(book.values())
assert all(differences(a, b) >= 4 for a in words for b in words if a != b)
for dot in dots:
    print(dot, "->", read(dot))
```

What it printed when we ran it:

``` default
11110000 -> CD3E
11010000 -> CD3E
10101011 -> LYZ
11000000 -> thrown away
00111100 -> blank
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-a-code-of-light)

## Forty proteins, one slice.

A protein is found by an antibody that carries a colour. But a camera separates only a few colours at a time. So machines such as [COMET](https://doi.org/10.1038/s41598-023-43435-w) work in turns: stain two proteins, take a photo, wash the antibodies off, stain the next two. Twenty turns make forty proteins, all on the same cells.

Tissue also glows by itself, above all red blood cells, collagen and old, fatty cells. In the raw photo a red blood cell looks as if it had CD3.

> **Mirza: A white shirt at a party with blue lamps looks blue. First look at it in the empty room.**
>
> The photo before the antibody is the empty room. Subtract the lamps, not the shirt.

That is why the first photo is taken without any antibody. Scale it to the exposure time and take it away. Pull further, and you remove too much: dark holes appear, and holes are as wrong as glow.

Then look with your own eyes, protein by protein. Is the colour where biology expects it, CD3 on the skin of the cell and FOXP3 in the nucleus? Did the last photo of the round before really become dark? Did the tissue move or fold? A stain that fails gives no error. It gives a picture. How the tissue was prepared matters as much as the machine: [a test of 24 recipes with 27 markers](https://doi.org/10.1038/s41592-026-03317-1) found clear winners, so use one recipe for all samples of a study. The [workflow for such images](https://doi.org/10.1038/s41596-023-00881-0) and [MCMICRO](https://doi.org/10.1038/s41592-021-01308-y) show every step.

<img src="figures/tissue-glow-en.svg" style="width:62.0%" alt="Taking the glow of the tissue away" />

**Taking the glow of the tissue away**

``` math
S = R - \frac{t_2}{t_1} \times A
```

The photo with the antibody, minus the photo before it, stretched to the same time.

- $`R`$: What the camera saw with the antibody. R for raw.
- $`A`$: The same pixel in the photo before. The tissue glowed all alone!
- $`t_1`$: How long the first photo took.
- $`t_2`$: How long the second one took. Longer collects more light.
- $`\frac{t_2}{t_1}`$: How many times longer? Stretch the glow by this much.
- $`S`$: The signal that belongs to the antibody.

``` python
import numpy as np

cells = ["fibroblast", "T cell", "red blood cell", "T cell"]
before = np.array([10, 12, 90, 11])
after = np.array([24, 124, 184, 322])
time_before, time_after = 100, 200

# Twice the time gives twice the glow, so scale it before you take it away
glow = before * time_after / time_before
signal = after - glow
limit = 50

assert signal.min() >= 0
print("without the first photo:", [c for c, v in zip(cells, after) if v > limit])
print("with it:", [c for c, v in zip(cells, signal) if v > limit])
```

What it printed when we ran it:

``` default
without the first photo: ['T cell', 'red blood cell', 'T cell']
with it: ['T cell', 'T cell']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-forty-proteins)

## Two cells in a hug.

Everything that follows depends on one drawing: where does each cell end? This is [segmentation](https://arashabadi.github.io/patoq/en/spatial-intro.html#picture-to-cells). When cells stand apart, it is easy. Whatever is connected is one cell.

> **Mirza: Two people under one blanket: from the door it is one large sleeper. Count the noses.**
>
> The tops of the hills are the noses. Where there is no nose to see, no program can count well.

But in a lymph node they lie cheek to cheek. Then an old trick helps: ask each pixel how far it is from the dark. Cells become hills, and two tops mean two cells.

Push them closer and even the hills melt. Here models that have seen a million cells are better: [Cellpose](https://doi.org/10.1038/s41592-020-01018-x) and its newer form [Cellpose-SAM](https://doi.org/10.1101/2025.04.28.651001), [CellSAM](https://doi.org/10.1038/s41592-025-02879-w), or [Mesmer](https://doi.org/10.1038/s41587-021-01094-0), which was trained on tissue. If you have only nuclei, the machine draws a wider ring around each. In one common system this ring was 15 micrometres and is [now 5](https://bioconductor.org/books/release/OSTA/pages/img-segmentation.html). The same slide, two versions, two results!

With RNA there is one more witness: the molecules themselves. [Baysor](https://doi.org/10.1038/s41587-021-01044-w) and [Proseg](https://doi.org/10.1038/s41592-025-02697-0) move the wall until it explains the molecules best. Whatever you use, draw fifty cells by hand and compare. The overlap (IoU) says how well two drawings agree.

<img src="figures/tissue-hills-en.svg" style="width:62.0%" alt="Two touching cells and the hills inside them" />

**How well two drawings of a cell agree**

``` math
J = \frac{c}{a + b - c}
```

What both drawings share, divided by all that they cover together.

- $`a`$: Pixels in the drawing of the program.
- $`b`$: Pixels in your drawing by hand.
- $`c`$: Pixels that lie in both.
- $`a + b - c`$: All pixels together. The shared ones were counted twice, so take them away once.
- $`J`$: 1 means the same drawing, 0 means they never met. People call it IoU.

``` python
import numpy as np
from scipy import ndimage

y, x = np.mgrid[0:60, 0:90]
left = (x - 32) ** 2 + (y - 30) ** 2 < 15**2
right = ((x - 58) ** 2 + (y - 30) ** 2 < 15**2) & ~left
tissue = left | right

_, simple = ndimage.label(tissue)

# The middle of a cell is far from the dark. Two hills mean two cells
depth = ndimage.distance_transform_edt(tissue)
tops = (depth == ndimage.maximum_filter(depth, size=15)) & (depth > 8)
seeds, found = ndimage.label(tops)
nearest = ndimage.distance_transform_edt(seeds == 0, return_distances=False, return_indices=True)
cells = np.where(tissue, seeds[tuple(nearest)], 0)


def overlap(drawn, true):
    return (drawn & true).sum() / (drawn | true).sum()


assert found == 2
print("connected pixels:", simple, "cell")
print("hills:", found, "cells")
print("overlap with the truth:", [round(float(overlap(cells == k, t)), 2) for k, t in ((1, left), (2, right))])
```

What it printed when we ran it:

``` default
connected pixels: 1 cell
hills: 2 cells
overlap with the truth: [0.98, 0.98]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-draw-the-cell)

## When the walls leak.

No drawing is perfect, and a slice has cells above and below each other. So some molecules of a B cell are counted for the T cell next door.

> **Mirza: The neighbour plays the trumpet. Someone listens at your door and writes: “owns a trumpet”.**
>
> Ask who lives next door before you believe a strange sound in a quiet flat.

How bad can that be? Let only 5% of the molecules lie in the wrong cell. With ten molecules of a gene in each cell, four of ten T cells now show a gene of B cells. No new cell type was born.

It gets worse: T cells beside a tumour now “switch on” tumour genes. Compare T cells near and far from the tumour, and you find a hundred genes that are only the neighbours. [Mitchel and colleagues](https://doi.org/10.1038/s41588-025-02497-4) show this on real data.

First measure the leak: how many cells carry two genes that never live together? Then try the nuclei only, where walls matter less. Programs such as [SPLIT](https://doi.org/10.1038/s41592-026-03089-8), cellAdmix and [ResolVI](https://doi.org/10.1038/s41592-026-03212-9) take the foreign part away, mostly with the help of single-cell data. A result that survives both ways is a result.

<img src="figures/tissue-leak-en.svg" style="width:62.0%" alt="T cells beside leaking B cells" />

``` python
import numpy as np

rng = np.random.default_rng(0)
cells, molecules = 2000, 10


def both(leak):
    own = rng.poisson(molecules * (1 - leak), cells)
    foreign = rng.poisson(molecules * leak, cells)
    return np.mean((own > 0) & (foreign > 0))


assert both(0) == 0
for leak in (0.01, 0.05, 0.2):
    print(f"{leak:.0%} of the molecules in the wrong cell: {both(leak):.0%} of the T cells look like B cells too")
```

What it printed when we ran it:

``` default
1% of the molecules in the wrong cell: 9% of the T cells look like B cells too
5% of the molecules in the wrong cell: 41% of the T cells look like B cells too
20% of the molecules in the wrong cell: 86% of the T cells look like B cells too
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-when-walls-leak)

## Strange, or only from another street?

With [single cells](https://arashabadi.github.io/patoq/en/single-cell.html#who-stays) we threw out those with very few molecules. In a tissue that is dangerous, because quiet places can be healthy. In the brain, white matter has few cell bodies and few molecules. One limit for the whole slide deletes it, and leaves a neat hole in your map.

> **Mirza: At a library whispering is normal, at a football match it is a sign of illness.**
>
> Judge a spot by its own street. A quiet spot in a loud street deserves a visit.

So compare each spot with its neighbours. Strange means: different from its own street. [SpotSweeper](https://doi.org/10.1038/s41592-025-02713-3) does this in R and Python. Draw what you remove on the tissue. Lost spots that form a shape are anatomy, or a scratch, a bubble, a fold. Your eye can tell which.

Images have questions of their own: how large is each cell, how many molecules for its size, how near is it to the edge of a photo? [OSTA has a chapter on it](https://bioconductor.org/books/release/OSTA/pages/img-quality-control.html), and [a study of many Xenium datasets](https://doi.org/10.1038/s41592-025-02617-2) says which steps matter.

<img src="figures/tissue-limit-en.svg" style="width:62.0%" alt="One limit for the whole slide, or the neighbours" />

``` python
import numpy as np
from scipy import ndimage

rng = np.random.default_rng(0)
# Counts in 10 x 10 spots of a brain. White matter has few cell bodies, so it is quiet by nature
counts = np.where(np.arange(10) < 6, 1000, 300) + rng.normal(0, 15, (10, 10))
counts[4, 2] = 300

one_limit = counts < 500

around = np.ones((3, 3)); around[1, 1] = 0
usual = ndimage.generic_filter(counts, np.median, footprint=around, mode="nearest")
own_street = counts < usual / 2

assert own_street[4, 2]
print("one limit for all:", one_limit.sum(), "spots thrown away")
print("compared with the neighbours:", own_street.sum(), "spot thrown away")
```

What it printed when we ran it:

``` default
one limit for all: 41 spots thrown away
compared with the neighbours: 1 spot thrown away
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-quality-on-the-map)

## Is there a pattern, or do I only see one?

We see faces in clouds. So a pattern needs a number. The oldest one is from Moran: does a spot stand on the same side of the mean as its neighbours? If nearly always, the number comes close to 1.

> **Mirza: In a street where all fences are green, you guess the colour of the next fence. That is a pattern.**
>
> If the neighbour tells you nothing, there is none. If he tells you the opposite, that is one too!

Now the same numbers, mixed. The mean is the same, and every test without a map gives the same answer as before. Only Moran’s number falls to about 0. That is why there are two lists of interesting genes: those that vary at all, and those that vary with the place (spatially variable genes).

And a chessboard gives -1: every neighbour is the opposite. The number also depends on whom you call a neighbour, so write it down. Many of the genes you find will only repeat where the cell types live. To learn more, ask inside one cell type or one region. `nnSVG` and `Voyager` do this in R, `Squidpy` in Python.

<img src="figures/tissue-moran-en.svg" style="width:62.0%" alt="The same numbers in order, mixed, and as a chessboard" />

**Moran’s question to the neighbours**

``` math
I = \frac{n}{p} \times \frac{C}{V}
```

Are neighbours on the same side of the mean? And how strongly, compared with how much the numbers vary at all?

- $`C`$: For each pair of neighbours: the distance of one from the mean times that of the other. All added. Same side gives plus.
- $`p`$: How many pairs of neighbours there are, each counted from both sides.
- $`V`$: How much the numbers vary: all distances from the mean, squared and added.
- $`n`$: How many spots.
- $`I`$: Near 1: alike. Near 0: no pattern. Below 0: opposites.

``` python
import numpy as np

rng = np.random.default_rng(0)
row, column = np.mgrid[0:10, 0:10]
maps = {"gradient": column.astype(float),
        "shuffled": rng.permutation(column.ravel()).reshape(10, 10).astype(float),
        "chessboard": ((row + column) % 2).astype(float)}


def moran(z):
    away = z - z.mean()
    together = 2 * ((away[:, 1:] * away[:, :-1]).sum() + (away[1:] * away[:-1]).sum())
    pairs = 2 * (away[:, 1:].size + away[1:].size)
    return z.size / pairs * together / (away**2).sum()


assert moran(maps["gradient"]) > moran(maps["shuffled"]) > moran(maps["chessboard"])
for name, z in maps.items():
    print(f"{name}: Moran's I = {moran(z):+.2f}, mean {z.mean():.1f}")
```

What it printed when we ran it:

``` default
gradient: Moran's I = +0.89, mean 4.5
shuffled: Moran's I = +0.09, mean 4.5
chessboard: Moran's I = -1.00, mean 0.5
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-near-things-are-alike)

## From the cell to the street.

Here are two regions. Both have both kinds of cells, only in another mix. Colour each cell by its own kind, and the border is hard to see.

> **Mirza: One person with a surfboard says little. Ten in a row? You are near the beach.**
>
> Ask too many, up to the next town, and the beach is gone again.

Now ask ten neighbours too. The border appears, because one cell knows only its kind, but the street knows the city. This one idea stands behind most methods for tissue domains and niches: [BANKSY](https://doi.org/10.1038/s41588-024-01664-3), BayesSpace, [CellCharter](https://doi.org/10.1038/s41588-023-01588-4), and [UTAG](https://doi.org/10.1038/s41592-022-01657-2) for pictures of proteins.

More neighbours give a smoother map, and they swallow small things. A thin layer or a lone group of ten cells disappears into its surroundings. There is no best number and no best method for all tissues. Try two sizes, look which regions stay, and give each a name only after you have seen it on the H&E picture.

<img src="figures/tissue-street-en.svg" style="width:62.0%" alt="Two regions found by asking the neighbours" />

``` python
import numpy as np
from scipy.spatial import cKDTree

rng = np.random.default_rng(0)
place = rng.uniform(0, 1000, (2000, 2))
follicle = place[:, 0] < 500
# Both regions have both kinds of cells. Only the mix is different
b_cell = rng.random(2000) < np.where(follicle, 0.75, 0.25)

tree = cKDTree(place)


def right(neighbours):
    _, who = tree.query(place, k=neighbours)
    share = b_cell[who].reshape(2000, -1).mean(axis=1)
    return np.mean((share > 0.5) == follicle)


assert right(31) > right(1)
for neighbours in (1, 11, 31):
    print(f"{neighbours - 1:>2} neighbours: {right(neighbours):.0%} of the cells in the right region")
```

What it printed when we ran it:

``` default
 0 neighbours: 75% of the cells in the right region
10 neighbours: 95% of the cells in the right region
30 neighbours: 98% of the cells in the right region
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-streets-and-cities)

## Sugars and fats have no barcode.

A metabolite cannot be sequenced, and there is hardly an antibody for it. So it is weighed. In MALDI imaging a thin layer of helper crystals covers the slice. A laser walks over it, spot by spot, lifts molecules out, and a very fine balance weighs them. Each pixel becomes a list of weights.

> **Mirza: Your suitcase weighs 23.0 kilos. Books or cheese? The balance has no opinion.**
>
> A finer balance throws out some guesses. For twins with the same weight you must open the case.

A weight is not yet a name. With a coarse balance, a sugar and an asthma drug are the same. With a fine one the drug drops out. How far off you may be is given in parts per million, ppm.

And glucose and fructose stay together for ever, because they are built of the same atoms. So a paper should write “a hexose” and not “glucose”, unless a second experiment took the molecule apart. [METASPACE](https://doi.org/10.1038/nmeth.4072) looks up the weights and tests with impossible molecules how often it would be wrong.

Three more habits of this layer. Metabolites change within seconds, so freeze the tissue at once. A weak spot may only mean that something else took the charge. And a pixel is often larger than a cell. For proteins there is a lovely trick: [let the tissue itself swell](https://doi.org/10.1038/s41586-025-09734-0) before the laser comes, and the same pixel covers 1 to 5 micrometres. In R, [Cardinal](https://doi.org/10.1038/s41592-023-02070-z) reads such data. The next steps, from normalization to regions, you know already.

<img src="figures/tissue-mass-en.svg" style="width:62.0%" alt="A balance that gets finer" />

**How far off is the balance?**

``` math
E = \frac{m - t}{t} \times 10^{6}
```

The mistake, compared with the weight itself, counted in millionths.

- $`m`$: The weight that the machine measured.
- $`t`$: The weight that the molecule should have. t for true.
- $`m - t`$: How far off we are.
- $`10^{6}`$: One million. Otherwise the number would be too small to read.
- $`E`$: The mistake in ppm. Close to zero is good.

``` python
atom = {"C": 12.0, "H": 1.00782503, "N": 14.00307400, "O": 15.99491462}
proton = 1.00727647
known = {"glucose": {"C": 6, "H": 12, "O": 6},
         "fructose": {"C": 6, "H": 12, "O": 6},
         "theophylline": {"C": 7, "H": 8, "N": 4, "O": 2}}
measured = 181.0708


def ppm(name):
    true = sum(atom[a] * n for a, n in known[name].items()) + proton
    return (measured - true) / true * 1e6


assert ppm("glucose") == ppm("fructose")
for limit in (10, 3):
    print(f"within {limit} ppm:", [name for name in known if abs(ppm(name)) <= limit])
```

What it printed when we ran it:

``` default
within 10 ppm: ['glucose', 'fructose', 'theophylline']
within 3 ppm: ['glucose', 'fructose']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-weigh-the-molecules)

## The order is not the dinner.

Now put two layers on one map, RNA and protein of the same gene. Cell by cell they hardly agree, and many papers conclude that RNA is useless. Careful! We caught only one or two molecules in each cell. Small numbers jump.

> **Mirza: Read one receipt and look at one plate: they do not match. Read those of a whole week, and they do.**
>
> First collect enough. Then ask what still does not match. There is the story.

Let fifty cells of a region speak together, and the two layers agree well. What still disagrees now is interesting: a protein that lives for weeks after its RNA is gone, or one that was made elsewhere and swam here.

Best are both layers from the same slice. After the RNA was read, a slide can often go under the microscope once more, and [the new photo also gives better edges of the cells](https://doi.org/10.1186/s13059-025-03624-4). From two neighbouring slices you must first [lay one over the other](https://arashabadi.github.io/patoq/en/spatial-python.html#line-up-two-slices), and then compare regions and not cells, because the next slice cut other cells. With only an H&E picture, models can guess genes. [A test of many such models](https://arxiv.org/abs/2609.05956) is a good place to see how far that goes, gene by gene.

<img src="figures/tissue-layers-en.svg" style="width:62.0%" alt="RNA and protein, cell by cell and region by region" />

``` python
import numpy as np

rng = np.random.default_rng(0)
regions, each = 30, 50
active = np.repeat(rng.uniform(0.2, 3, regions), each)
rna = rng.poisson(0.5 * active)
protein = 100 * active * rng.lognormal(0, 0.5, regions * each)


def agree(a, b):
    return np.corrcoef(a, b)[0, 1]


def by_region(layer):
    return layer.reshape(regions, each).mean(axis=1)


assert agree(by_region(rna), by_region(protein)) > agree(rna, protein)
print(f"cell by cell: {agree(rna, protein):.2f}")
print(f"region by region: {agree(by_region(rna), by_region(protein)):.2f}")
```

What it printed when we ran it:

``` default
cell by cell: 0.28
region by region: 0.94
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-rna-is-not-protein)

## Neighbours in the photo, strangers in the house.

A slice has a thickness, and a photo has none. Two cells can lie on top of each other and look like a couple. You met this [in the lesson before](https://arashabadi.github.io/patoq/en/spatial-python.html#flat-pictures). Now a number for it.

> **Mirza: From above, the man on the third floor stands beside the woman in the cellar. They never met.**
>
> Before you write “in contact”, ask how thick the slice was.

In a usual slice of 5 micrometres nearly all neighbours of the photo are real. At 30 micrometres more than half of them are not. So a thick slice needs depth: photos at many heights, or it tells you fairy tales.

Three roads lead to whole tissue. Cut a hundred thin slices and stack them again in the computer, as [CODA](https://doi.org/10.1038/s41592-022-01650-9) does. Photograph thick slices at many heights: [proteins in tumours, in slices eight to ten times thicker](https://doi.org/10.1038/s41592-025-02824-x), or [RNA through a block of tissue](https://doi.org/10.1038/s41592-025-02867-0). Or make the organ clear like glass and light it from the side with a sheet of light: a whole lung, but only a few colours. And always write down in which direction the organ was cut.

<img src="figures/depth-en.svg" style="width:62.0%" alt="Two cells seen from above and from the side" />

``` python
import numpy as np
from scipy.spatial import cKDTree

rng = np.random.default_rng(0)
crowd = 0.0005
reach = 12


def really_near(thick):
    n = int(300 * 300 * thick * crowd)
    cells = rng.uniform(0, [300, 300, thick], (n, 3))
    flat = cKDTree(cells[:, :2]).query_pairs(reach, output_type="ndarray")
    true = np.linalg.norm(cells[flat[:, 0]] - cells[flat[:, 1]], axis=1)
    return np.mean(true <= reach)


assert really_near(5) > really_near(30)
for thick in (5, 10, 30):
    print(f"{thick} µm thick: {really_near(thick):.0%} of the neighbours in the photo really are")
```

What it printed when we ran it:

``` default
5 µm thick: 96% of the neighbours in the photo really are
10 µm thick: 89% of the neighbours in the photo really are
30 µm thick: 44% of the neighbours in the photo really are
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-flat-or-deep)

## The road and its tools.

These are the stops of OSTA, with a tool for each side. Its [chapter on R and Python together](https://bioconductor.org/books/release/OSTA/pages/bkg-python-interoperability.html) shows how to walk with one foot in each.

| Stop | R | Python |
|----|----|----|
| The box | [`SpatialExperiment`](https://bioconductor.org/packages/SpatialExperiment), `Giotto`, `Seurat` | [`SpatialData`](https://spatialdata.scverse.org/), `AnnData` |
| Look at the picture | `cytomapper`, `ggspavis` | [`napari`](https://napari.org/), [`QuPath`](https://qupath.github.io/) |
| Draw the cells | [see OSTA](https://bioconductor.org/books/release/OSTA/pages/img-segmentation.html) | [`Cellpose`](https://www.cellpose.org/), `CellSAM`, `Mesmer`, `Baysor`, `Proseg` |
| From image to table | `SpatialExperimentIO` | [`Sopa`](https://doi.org/10.1038/s41467-024-48981-z), `MCMICRO` |
| Quality | `SpotSweeper`, `SpaceTrooper` | `Squidpy`, `SpotSweeper-py` |
| Leaks | `SPLIT`, `cellAdmix` | `ResolVI`, `segger` |
| What is in a spot | `spacexr` (RCTD), `SPOTlight` | [`cell2location`](https://doi.org/10.1038/s41587-021-01139-4), `Tangram` |
| Genes with a pattern | `nnSVG`, `DESpace`, [`Voyager`](https://pachterlab.github.io/voyager/) | `Squidpy`, `SpatialDE` |
| Regions and niches | `BANKSY`, `BayesSpace`, `imcRtools` | `CellCharter`, `NicheCompass`, `UTAG` |
| Who talks | `CellChat` | `COMMOT`, `LIANA+` |
| Compare people | `spicyR`, `smoothclust` | `Squidpy`, `statsmodels` |
| Metabolites | `Cardinal` | [`METASPACE`](https://metaspace2020.org/) |

Spots with many cells have a lesson part of their own: [one spot, many cells](https://arashabadi.github.io/patoq/en/spatial-python.html#mixed-spots). For all methods there is [a large comparison](https://doi.org/10.1038/s41467-023-37168-7). And the last stop is always the same: give each person or animal one number, and compare those, because [more cells are not more animals](https://arashabadi.github.io/patoq/en/spatial-python.html#cells-or-animals).

The pictures are heavy. One slide can be larger than your whole laptop. Learn on a small cut-out, keep the raw picture untouched, and write down the version of every program, also of the one inside the machine.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Take a busier gene: 100 molecules in each cell instead of 10.**

  ``` default
  - cells, molecules = 2000, 10
  + cells, molecules = 2000, 100
  ```

  With the same leak of 5%, now 99% of the T cells carry the B gene.

  The stronger the neighbour’s gene, the more cells it dirties. If an AI reports a strong tumour gene in immune cells, ask for the number in the nuclei.

- **Be generous: accept a dot with two mistakes.**

  ``` default
  - differences(dot, book[best]) <= 1
  + differences(dot, book[best]) <= 2
  ```

  The fourth dot now gets the name CD3E. But it is just as near to MS4A1. The program took the first one in the list.

  More dots look like a better experiment. When an AI loosens a limit to save data, ask how many of the new names are only a coin toss.

- **Forget that the second photo took twice as long.**

  ``` default
  - time_before, time_after = 100, 200
  + time_before, time_after = 100, 100
  ```

  The red blood cell is back among the T cells, although we did take the glow away.

  A correction with the wrong scale looks like a correction. Ask where the exposure times are written, and look at one red blood cell yourself.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb) also runs in Jupyter. The files are in [`5-spatial-omics/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/5-spatial-omics/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4, SciPy 1.16.

## Try it yourself

Take a paper with a picture of proteins in a tissue. Look for four things in the methods: who drew the cells, how the glow of the tissue was removed, how thick the slice was, and how many people are behind the picture. Then find one sentence with the word “interact”. Which of the four could break it?

## Read the source

- [Orchestrating Spatial Transcriptomics Analysis with Bioconductor](https://bioconductor.org/books/release/OSTA/)

  Crowell, Robinson, Hicks, Weber and others. Bioconductor, 2026

  The free book behind the order of this page. Its code runs.

- [A practical guide to spatial transcriptomics: lessons from over 1000 samples](https://doi.org/10.1016/j.tibtech.2025.08.020)

  Grases and Porta-Pardo. Trends in Biotechnology, 2026

  What goes wrong before the computer is even on.

- [Method of the Year 2024: spatial proteomics](https://doi.org/10.1038/s41592-024-02565-3)

  Nature Methods, 2024

  Two pages that explain why proteins in place matter.

- [Fully automated sequential immunofluorescence (seqIF) for hyperplex spatial proteomics](https://doi.org/10.1038/s41598-023-43435-w)

  Rivest and others. Scientific Reports, 2023

  How COMET works, written by its makers. Read it with that in mind.

- [Impact and correction of segmentation errors in spatial transcriptomics](https://doi.org/10.1038/s41588-025-02497-4)

  Mitchel and others. Nature Genetics, 2026

  How far a wrong wall travels into the results.

- [FDR-controlled metabolite annotation for high-resolution imaging mass spectrometry](https://doi.org/10.1038/nmeth.4072)

  Palmer and others. Nature Methods, 2017

  How impossible molecules keep us honest.

## Where this comes from

The order of the stops comes from [OSTA](https://bioconductor.org/books/release/OSTA/), and we name it where we use a fact from it. The words, pictures, invented data and code are our own. The authors of OSTA did not check or approve this page. OSTA works in R. A Python road through the same stops is in the spatial chapters of [Single-cell best practices](https://www.sc-best-practices.org/spatial/introduction).
