---
title: "Single cells"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/single-cell.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/single-cell.html>

# Ten thousand cells went in. Which numbers can you believe?

This is the whole road of a single-cell study, from the drop to the last figure. At every stop we ask one thing: what could look like biology here, and is not? A little [Python](https://arashabadi.github.io/patoq/en/python.html) helps. The boxes that hold the data have [a lesson of their own](https://arashabadi.github.io/patoq/en/data-structures.html).

## One cell, one drop.

Think of a post office on a busy day. Thousands of parcels, all thrown onto one belt. That works only because every parcel has a label.

In the [droplet method](https://doi.org/10.1016/j.cell.2015.05.002) a small machine closes each cell into its own drop of water in oil, together with a bead. The bead carries thousands of short DNA labels. They all share one word, the barcode of this drop. So everything that is caught here says: I come from drop AAC.

> **Mirza: Ten people at a party tell the same story, but it happened only once.**
>
> The UMI is the name of the story. Hear “u1” three times from one cell, and it is still one molecule.

After that all drops are broken and read together. The barcode sorts them again, cell by cell.

To have enough to read, the machine copies every molecule many times. Some are copied more often than others, only by luck. The second label, the UMI, was put on before the copying. Same cell, same gene, same UMI: that is one molecule, seen again. Count it once.

There are other roads too. In a plate each cell has its own small well: few cells, but the whole length of each RNA. In [split and pool](https://doi.org/10.1126/science.aam8940) the cells are mixed and labelled again and again, without any drops. And when a tissue is frozen or hard to take apart, people read only the nuclei. The later steps are nearly the same, but nuclei hold more unfinished RNA, so say which one you used.

<img src="figures/cell-umi-en.svg" style="width:62.0%" alt="Eight reads become five molecules" />

``` python
from collections import Counter

# Each read carries three labels: the drop, the molecule, the gene
reads = [("AAC", "u1", "CD3E"), ("AAC", "u1", "CD3E"), ("AAC", "u1", "CD3E"),
         ("AAC", "u2", "CD3E"), ("AAC", "u3", "LYZ"),
         ("GGT", "u1", "LYZ"), ("GGT", "u1", "LYZ"), ("GGT", "u4", "LYZ")]

# Copies of one molecule agree in all three labels, and a set keeps each only once
molecules = set(reads)
table = Counter((drop, gene) for drop, _, gene in molecules)

assert len(molecules) <= len(reads)

for (drop, gene), found in sorted(table.items()):
    copies = sum(d == drop and g == gene for d, _, g in reads)
    print(f"{drop} {gene}: reads {copies}, molecules {found}")
```

What it printed when we ran it:

``` default
AAC CD3E: reads 4, molecules 2
AAC LYZ: reads 1, molecules 1
GGT LYZ: reads 3, molecules 2
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-one-cell-one-drop)

## When two cells share a drop.

Nobody can push exactly one cell into each drop. They fall in by luck, like raisins into cake. If you want hardly any pieces with two raisins, most pieces must have none.

> **Mirza: Raisin cake: no piece with two raisins? Then most pieces have none, and the guests complain.**
>
> Full drops against pure drops: you cannot have both. Decide before you load the machine.

So you choose. Load more cells, and you get more for your money, and more shared drops. These are called doublets. In one [comparison by the maker of a common machine](https://cdn.10xgenomics.com/image/upload/v1660261286/support-documents/CG000422_ChroumiumNextGEM_SingleCell3-_HT_v3.1_Reagent__Workflow___Data_Overview_Rev_A_.pdf), the usual kit gave about 0.8% doublets for every thousand cells recovered. With ten thousand cells that is about 8%.

A doublet of a T cell and a B cell looks like a wonderful new cell that is both. Programs such as [Scrublet](https://doi.org/10.1016/j.cels.2018.11.005) find them with a trick: they add real cells together by twos and look which cells lie near these invented pairs. Run them on each sample alone, because two cells from different tubes cannot meet in a drop. And they cannot see a T cell with a T cell. Nobody can.

<img src="figures/cell-load-en.svg" style="width:62.0%" alt="Drops with no cell, one cell, or more" />

**How many of the full drops are shared**

``` math
S = 1 - \frac{m \times \exp(-m)}{1 - \exp(-m)}
```

Of the drops that are not empty, take away those with exactly one cell. What is left is shared.

- $`m`$: The mean number of cells for each drop. You choose it when you load the machine.
- $`\exp(-m)`$: The share of empty drops. The more you load, the fewer stay empty.
- $`m \times \exp(-m)`$: The share of drops with exactly one cell. These are the ones we want!
- $`1 - \exp(-m)`$: All drops with something inside. The machine sees only these.
- $`S`$: The share of doublets among the full drops.

``` python
from math import exp, factorial

# The mean number of cells for each drop. You choose it when you load the machine
loads = [0.05, 0.1, 0.3]


def chance(k, load):
    return load**k * exp(-load) / factorial(k)


for load in loads:
    empty, one = chance(0, load), chance(1, load)
    more = 1 - empty - one
    shared = more / (one + more)
    assert 0 < shared < 1
    print(f"{load} cells per drop: {empty:.0%} of the drops empty, {shared:.1%} of the full ones shared")
```

What it printed when we ran it:

``` default
0.05 cells per drop: 95% of the drops empty, 2.5% of the full ones shared
0.1 cells per drop: 90% of the drops empty, 4.9% of the full ones shared
0.3 cells per drop: 74% of the drops empty, 14.3% of the full ones shared
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-two-in-one-drop)

## There is soup in every drop.

When a tissue is taken apart, some cells burst. Their RNA floats in the water, and a little of it gets into every drop, also into the empty ones. People call it ambient RNA. I call it soup.

That is why a T cell in blood may show the gene of haemoglobin. It is not a T cell with a secret.

> **Mirza: Fry onions, and every coat in the hall smells of onion. The coats did not cook.**
>
> The smell in the empty hall tells you what to subtract. The empty drops do the same.

The empty drops tell us the recipe of the soup, because there is nothing else in them. Then take a gene that this cell surely does not make. All of it must be soup. From that you know how much soup there is, and you can take it away from every gene. [SoupX](https://doi.org/10.1093/gigascience/giaa151) works like this, and CellBender learns it from the data.

The same empty drops help with another question: which barcodes are cells at all? A small cell and a rich soup can have the same number of molecules. [EmptyDrops](https://doi.org/10.1186/s13059-019-1662-y) therefore asks if the mix of genes differs from the soup, and not only if there is much of it.

<img src="figures/cell-soup-en.svg" style="width:62.0%" alt="What the cell made, and what floated in" />

``` python
import numpy as np

genes = ["HBB", "CD3E", "LYZ"]
empty_drops = np.array([[6, 1, 3], [5, 1, 4], [7, 1, 2]])
t_cell = np.array([12, 82, 6])

soup = empty_drops.sum(axis=0) / empty_drops.sum()
# A T cell makes no haemoglobin, so all of its HBB came with the soup
share = t_cell[0] / soup[0] / t_cell.sum()
clean = t_cell - share * t_cell.sum() * soup

assert np.all(clean > -1e-9)
print("the soup:", dict(zip(genes, soup.round(2).tolist())))
print(f"soup in this drop: {share:.0%}")
print("the cell alone:", dict(zip(genes, clean.round().astype(int).tolist())))
```

What it printed when we ran it:

``` default
the soup: {'HBB': 0.6, 'CD3E': 0.1, 'LYZ': 0.3}
soup in this drop: 20%
the cell alone: {'HBB': 0, 'CD3E': 80, 'LYZ': 0}
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-soup-in-every-drop)

## Who may stay?

Now some barcodes must go. We look at three numbers for each: how many molecules, how many different genes, and which share comes from mitochondria. When the wall of a cell breaks, its RNA flows out, but the mitochondria are too large and stay. So a very high share often means a dying cell.

Tutorials write “below 5%”. That number was made for blood.

> **Mirza: A door for children at a basketball club: “nobody above 1.40 m”. The whole team stands outside.**
>
> A limit belongs to one group. First ask what is normal here, and then who is strange.

A heart cell works all day and is full of mitochondria. With the rule for blood you throw a healthy heart into the bin. So do not copy a limit. Ask the data: what is usual here, and how far from it is this cell? A common choice is five typical distances (MAD) from the middle.

Draw the numbers before you cut, one sample at a time. Be gentle at first: you can throw a cell out later, but you cannot bring it back. The [chapter on quality in the best-practices book](https://www.sc-best-practices.org/preprocessing_visualization/quality_control.html) goes through it with real data.

<img src="figures/cell-limit-en.svg" style="width:62.0%" alt="One limit for blood, heart and dying cells" />

``` python
import numpy as np

rng = np.random.default_rng(0)
# The share of mitochondrial RNA, in percent. A heart cell is full of mitochondria
blood = rng.normal(4, 1, 200)
heart = rng.normal(30, 4, 200)
dying = np.array([58, 61, 63, 66, 70])


def too_high(share, others):
    middle = np.median(others)
    spread = 1.4826 * np.median(np.abs(others - middle))
    return share > middle + 5 * spread


tissue = np.concatenate([heart, dying])
assert np.median(tissue) > np.median(blood)
print(f"one limit of 5% for all: {np.mean(heart > 5):.0%} of the healthy heart is thrown away")
print(f"a limit from the heart itself: {np.mean(too_high(heart, tissue)):.0%} healthy cells lost,",
      f"{too_high(dying, tissue).sum()} of {len(dying)} dying ones found")
```

What it printed when we ran it:

``` default
one limit of 5% for all: 100% of the healthy heart is thrown away
a limit from the heart itself: 0% healthy cells lost, 5 of 5 dying ones found
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-who-stays)

## PCA, step by step.

Every cell is now a row with thousands of genes. Many of them say the same thing: where CD3D is high, CD3E is high too. Why keep two words for one idea? PCA writes a shorter text with fewer words. [The idea with a picture](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html#pca) is in the lesson on numbers. Here we do it by hand.

Each dot is a cell. Its shadow falls on the line. On a bad line all shadows lie in one heap.

> **Mirza: A school report has twelve marks, but two words say most of it: “likes numbers, hates sport”.**
>
> PCA finds such words by itself. The weights say which subjects are inside each word.

Turn it until the shadows spread most. This line is the first component, PC1. The next one stands at a right angle to it and takes the most of what is left. And so on.

Four steps, then: take the mean of each gene away, find the directions, let every cell fall onto them, and look at how much each one explains. The recipe of a direction is a list of weights, one for each gene. Read it! In our small table PC1 gives plus to the T genes and minus to the B genes. Nobody told it what a T cell is.

How many components should you keep? Often 10 to 50. Draw the shares and look where the curve becomes flat, then try a few more and a few less. If your answer depends on whether you took 20 or 25, it is not an answer yet. And read the genes behind each one: PC1 is often only “big cell or small cell”, or the day of the experiment.

<img src="figures/cell-axis-en.svg" style="width:62.0%" alt="A line turning through a cloud of cells" />

**Where one cell stands on PC1**

``` math
z = \sum_{g} w_g \times (x_g - m_g)
```

For each gene: how unusual is it in this cell, times how much this gene counts. Then add everything up.

- $`x_g`$: How much of gene g we found in this cell.
- $`m_g`$: The mean of this gene over all cells. What is ordinary.
- $`(x_g - m_g)`$: More or less than ordinary? Zero says: nothing special.
- $`w_g`$: The weight of the gene in this direction. Plus pulls one way, minus the other.
- $`\sum_{g}`$: Do this for every gene and add it all.
- $`z`$: One number instead of thousands: the place of the cell on this line.

``` python
import numpy as np

genes = ["CD3D", "CD3E", "MS4A1", "CD79A"]
cells = np.array([[5, 4, 0, 1], [4, 5, 1, 0], [6, 5, 0, 0],
                  [0, 1, 5, 4], [1, 0, 4, 6], [0, 0, 6, 5]], dtype=float)

centred = cells - cells.mean(axis=0)
_, size, recipes = np.linalg.svd(centred, full_matrices=False)
# A direction may point either way. Let CD3D be positive, so that everybody sees the same signs
recipes *= np.sign(recipes[:, [0]])
scores = centred @ recipes.T
spread = size**2 / np.sum(size**2)

assert np.allclose(scores @ recipes, centred)
print("recipe of PC1:", dict(zip(genes, recipes[0].round(2).tolist())))
print("cells on PC1:", scores[:, 0].round(1).tolist())
print("share of the spread:", spread.round(2).tolist())
```

What it printed when we ran it:

``` default
recipe of PC1: {'CD3D': 0.51, 'CD3E': 0.47, 'MS4A1': -0.51, 'CD79A': -0.51}
cells on PC1: [4.1, 4.1, 5.6, -3.9, -4.4, -5.4]
share of the spread: [0.95, 0.04, 0.01, 0.0]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-pca-step-by-step)

## A map is not a ruler.

With the components we ask each cell for its nearest neighbours and draw a line to each. Where many lines cross, there is a group. That is how [Leiden](https://doi.org/10.1038/s41598-019-41695-z) finds clusters, on this net and not on the picture. How many groups there are depends on a number that you choose, the resolution. So a cluster is a suggestion.

Then comes the picture that everybody knows, the UMAP. It presses the net onto paper. Somebody takes a ruler and says: these two groups are close, so they are related.

> **Mirza: On the map of the underground two stations are a finger apart. On foot it is forty minutes, in the rain.**
>
> The map is right about who comes next on the line. It never promised you metres.

Look at the same cells again, with another random start. In our invented data all kinds are equally far from each other. The map cannot show that, because paper has only two directions. So it keeps the close neighbours and gives up the long distances, the sizes and the shapes.

Use it as a place to colour things in, and nothing more. For “how far?”, “how many?” and “which first?” go back to the components or to the counts. [Chari and Pachter](https://doi.org/10.1371/journal.pcbi.1011288) show how large the mistake can be.

<img src="figures/cell-ruler-en.svg" style="width:62.0%" alt="Two flat maps of the same six kinds of cells" />

``` python
import numpy as np
from scipy.spatial.distance import pdist
from sklearn.manifold import TSNE

rng = np.random.default_rng(0)
kinds, each = 8, 40
# Every kind has a gene of its own, so all kinds are equally far from each other
middles = 10 * np.eye(kinds)
cells = np.repeat(middles, each, axis=0) + rng.normal(0, 1, (kinds * each, kinds))
flat = TSNE(random_state=0).fit_transform(cells)


def longest_to_shortest(space):
    gaps = pdist(space.reshape(kinds, each, -1).mean(axis=1))
    return gaps.max() / gaps.min()


assert longest_to_shortest(cells) < 1.1
print(f"real distances, longest to shortest: {longest_to_shortest(cells):.1f}")
print(f"on the flat map: {longest_to_shortest(flat):.1f}")
```

What it printed when we ran it:

``` default
real distances, longest to shortest: 1.1
on the flat map: 3.1
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-a-map-is-not-a-ruler)

## Monday’s cells and Tuesday’s cells.

The same cells, measured on two days, do not agree. Another bottle, another hand, another temperature. On the map they make two islands, and it looks like two kinds of cells. This is a batch effect.

Normalization does not repair it. That only makes the baskets equally large. Here the balance itself is different.

> **Mirza: Two scales in two kitchens: one always shows 300 grams too much. The flour is the same.**
>
> Weigh the same cup on both. Now you know the difference, and you subtract only that.

The quick idea is to give both days the same mean. But on Monday came mostly T cells and on Tuesday mostly B cells. Force the means together, and T cells lie beside nobody. We have made a new mistake, and it looks tidy.

Compare like with like instead. [Harmony](https://doi.org/10.1038/s41592-019-0619-0), scVI and the anchors of Seurat all do this, each in its own way: find cells that belong together, learn the shift from them, and remove only that.

Two warnings. If all patients were measured on Monday and all healthy people on Tuesday, no program can help you: the day and the illness are one thing now. And use the corrected numbers for the map and the groups. To ask which genes differ, go back to the raw counts and tell the test which day it was.

> **Mirza: Two shops, one full of apples, one full of melons. Do not say the melon shop has a broken scale.**
>
> The mean of a day also knows who came that day. So compare T with T and B with B.

<img src="figures/cell-days-en.svg" style="width:62.0%" alt="Two days of measuring, moved against each other" />

``` python
import numpy as np

rng = np.random.default_rng(0)
level = {"T": 0.0, "B": 4.0}
monday = np.repeat(["T", "B"], [160, 40])
tuesday = np.repeat(["T", "B"], [40, 160])


def measure(day, extra):
    return np.array([level[k] for k in day]) + extra + rng.normal(0, 0.2, len(day))


def gap(first, second):
    return second[tuesday == "T"].mean() - first[monday == "T"].mean()


one, two = measure(monday, 0), measure(tuesday, 3)
assert abs(gap(one, two) - 3) < 0.2
print(f"as measured: T cells differ by {gap(one, two):.1f}")
print(f"both days forced to one mean: {gap(one - one.mean(), two - two.mean()):.1f}")
shift = np.mean([two[tuesday == k].mean() - one[monday == k].mean() for k in level])
print(f"like compared with like: {abs(gap(one, two - shift)):.1f}")
```

What it printed when we ran it:

``` default
as measured: T cells differ by 3.0
both days forced to one mean: -2.4
like compared with like: 0.0
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-two-days)

## Give the groups a name.

Now there are groups with numbers. To name them we look at marker genes, those that only one kind of cell uses. CD3D and CD3E together say T cell. One marker alone is weak, because a gene is often missed, and because cells do not read our books. CD45 was the classic sign of blood cells, until it turned up in [some cells of the gut wall](https://doi.org/10.64898/2026.07.24.740376) (preprint).

> **Mirza: White coat, stethoscope, tired eyes: a doctor. Only a white coat? It may be the baker.**
>
> Two or three signs together make a name. And “I do not know him” is a good answer.

And if nothing fits? Then say “unknown” and look at the genes that this group does use. In our example they belong to the walls of vessels, which nobody had put on the list. Programs such as CellTypist, SingleR or Azimuth compare your cells with a known collection. That is quick and good, but a cell that is not in the collection gets the name of its nearest relative.

Two full names in one group? Think of doublets first and of a discovery last. AI models can suggest names from a list of genes too. Use them like a colleague who has read a lot: ask for the reason, and check the genes yourself.

<img src="figures/cell-markers-en.svg" style="width:62.0%" alt="Which genes speak in which group" />

``` python
markers = {"T cell": ["CD3D", "CD3E"], "B cell": ["MS4A1", "CD79A"], "monocyte": ["LYZ", "S100A8"]}
groups = {
    0: {"CD3D": 2.1, "CD3E": 1.8, "LYZ": 0.2},
    1: {"MS4A1": 2.4, "CD79A": 2.0, "CD3E": 0.1},
    2: {"PECAM1": 2.2, "VWF": 1.9, "LYZ": 0.3},
    3: {"CD3D": 1.9, "CD3E": 1.7, "MS4A1": 2.0, "CD79A": 1.8},
}

for group, level in groups.items():
    score = {kind: sum(level.get(g, 0) for g in genes) / len(genes) for kind, genes in markers.items()}
    second, best = sorted(score, key=score.get)[-2:]
    assert score[best] >= score[second]
    if score[best] < 1:
        name = "unknown. Look at its own top genes"
    elif score[second] > score[best] / 2:
        name = f"{best} and {second}. Two cells in one drop?"
    else:
        name = best
    print(f"group {group}: {name}")
```

What it printed when we ran it:

``` default
group 0: T cell
group 1: B cell
group 2: unknown. Look at its own top genes
group 3: B cell and T cell. Two cells in one drop?
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-name-the-cells)

## More of them, or fewer of the others?

With names we can compare people. First question: which kinds of cells became more? The machine gives you ten thousand cells from everybody, whether there were a thousand in the tube or a billion. So you only see shares.

> **Mirza: Five friends share a pizza, then five more come. Your slice is smaller. You did not lose weight.**
>
> When one share grows, the others must shrink. Ask for the whole number before you worry.

And shares hang together. In this ill person only the monocytes grew. Yet the T cells “fell” from 50% to 28%, although not one of them was lost. Tools such as [scCODA](https://doi.org/10.1038/s41467-021-27150-6) know this trap. A real count from the clinic, cells per litre of blood, solves it.

Second question: which genes changed inside one kind of cell? Here the witnesses are people, not cells. Add up the counts of each person and compare the persons: [a thousand cells are not a thousand patients](https://arashabadi.github.io/patoq/en/python-omics.html#cells-are-not-patients).

<img src="figures/cell-pie-en.svg" style="width:62.0%" alt="Only one kind grows, and all shares move" />

``` python
healthy = {"T cell": 500, "B cell": 300, "monocyte": 200}
ill = {"T cell": 500, "B cell": 300, "monocyte": 1000}


def share(blood):
    total = sum(blood.values())
    return {kind: n / total for kind, n in blood.items()}


before, after = share(healthy), share(ill)
assert abs(sum(after.values()) - 1) < 1e-9
for kind in healthy:
    print(f"{kind}: {before[kind]:.0%} -> {after[kind]:.0%}, but in truth {healthy[kind]} -> {ill[kind]}")
print(f"T cells for each B cell: {before['T cell'] / before['B cell']:.2f} -> {after['T cell'] / after['B cell']:.2f}")
```

What it printed when we ran it:

``` default
T cell: 50% -> 28%, but in truth 500 -> 500
B cell: 30% -> 17%, but in truth 300 -> 300
monocyte: 20% -> 56%, but in truth 200 -> 1000
T cells for each B cell: 1.67 -> 1.67
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-more-or-fewer)

## Where is this cell going?

A single-cell dataset is a photograph. But cells in a tissue are not all at the same point of their life. Put them in a row from the most alike to the next most alike, and you get a road, from stem cell to blood cell. The place on this road is called pseudotime.

It is a road and not a clock. The program does not know where the start is. You tell it, and if you choose the wrong end, everything runs backwards without an error. It will also draw a road between cells that never turn into each other. In a [large comparison](https://doi.org/10.1038/s41587-019-0071-9) no method was best everywhere, so try two.

> **Mirza: A photo of the stairs: one person on step five. Going up or down? Look at the feet.**
>
> Fresh RNA is the foot in the air. It tells you the next step, not the whole journey.

Can the photo tell us the direction? A little. Fresh RNA still has its introns. Much fresh RNA and little finished RNA means: this gene was just switched on. That is [RNA velocity](https://doi.org/10.1038/s41586-018-0414-6). Our gene has the same amount of finished RNA at two moments, and the arrow points up at one and down at the other.

It looks only a few hours ahead, and it guesses speeds that nobody measured. The pretty arrows on a UMAP are smoothed on top of that. Believe a direction when a time course, a genetic mark or a known order of genes says the same.

<img src="figures/cell-velocity-en.svg" style="width:62.0%" alt="Young and finished RNA of one gene over twenty hours" />

**Up or down in the next hours**

``` math
v = \beta \times u - \gamma \times s
```

What comes in, minus what goes out. Like the water in a bath.

- $`u`$: Young RNA with its introns still inside. u stands for unspliced.
- $`\beta`$: How fast young RNA is finished, for each hour.
- $`\beta \times u`$: What comes in: new finished RNA.
- $`s`$: Finished RNA, s for spliced.
- $`\gamma`$: How fast finished RNA breaks. Nobody measured it here, the program guesses it.
- $`\gamma \times s`$: What goes out.
- $`v`$: The arrow. Plus: there will be more. Minus: less.

``` python
beta, gamma = 0.6, 0.3
young = finished = 0.0
step = 0.01

for i in range(2001):
    hour = i * step
    made = 6 if hour < 10 else 0
    velocity = beta * young - gamma * finished
    if i in (333, 1474):
        print(f"hour {hour:.1f}: young {young:.1f}, finished {finished:.1f}, velocity {velocity:+.1f}")
    young += step * (made - beta * young)
    finished += step * velocity

assert velocity < 0
```

What it printed when we ran it:

``` default
hour 3.3: young 8.7, finished 8.0, velocity +2.8
hour 14.7: young 0.6, finished 8.0, velocity -2.1
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-a-road-not-a-clock)

## Who talks to whom?

One cell sends a signal, another has the receiver. So people look for pairs: a signal gene high in monocytes, its receiver high in T cells. Multiply the two, and you have a score.

> **Mirza: Everybody in the street has a phone. That does not mean the baker calls the dentist.**
>
> Ask who has a phone that nobody else has. And then ask if somebody picked up.

But a gene that everybody uses gives an even higher score, and it says nothing about these two. So shuffle the names of the cells and calculate again. Only what luck cannot reach is worth a second look.

Even then it is a possibility. RNA is not protein, and the two cells may live in different corners of the tissue. Different tools with different lists of pairs give different answers ([a good overview](https://doi.org/10.1038/s41576-023-00685-8)). Ask three things: are the cells near each other, is the protein there, and does the receiver change its genes?

<img src="figures/cell-talk-en.svg" style="width:62.0%" alt="The real score beside 260 shuffles" />

``` python
import numpy as np

rng = np.random.default_rng(0)
kind = np.repeat(["monocyte", "T cell", "B cell"], 100)
# For each pair: the mean level of the signal and of its receiver in the three kinds
pairs = {"a signal of its own": ([4, 0.2, 0.2], [0.2, 3, 0.2]),
         "genes that all cells use": ([9, 9, 9], [8, 8, 8])}


def score(signal, receiver, names):
    return signal[names == "monocyte"].mean() * receiver[names == "T cell"].mean()


for name, (send, hear) in pairs.items():
    signal = rng.poisson(np.repeat(send, 100))
    receiver = rng.poisson(np.repeat(hear, 100))
    real = score(signal, receiver, kind)
    luck = np.array([score(signal, receiver, rng.permutation(kind)) for _ in range(1000)])
    beaten = np.mean(luck >= real)
    assert 0 <= beaten <= 1
    print(f"{name}: score {real:.0f}, luck does as well in {beaten:.0%} of the shuffles")
```

What it printed when we ran it:

``` default
a signal of its own: score 13, luck does as well in 0% of the shuffles
genes that all cells use: score 77, luck does as well in 27% of the shuffles
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-who-talks)

## One cell, many layers.

So far we read only RNA, what the cell orders at this moment. The same drop can also read other layers, each with its own question.

> **Mirza: To know a family you can read the recipe book, the shopping list, or look at the table.**
>
> DNA is the book, RNA the list, protein the dinner. The list may say soup, and they eat pizza.

[CITE-seq](https://doi.org/10.1038/nmeth.4380) ties a short DNA label to an antibody, so that proteins on the surface are counted like RNA. This helps at once: the RNA of CD4 is often missed in helper T cells, and its protein nearly never.

Each layer has another kind of zero. Of DNA there are only two copies, so in scATAC-seq a zero mostly means “missed”. Do not treat it like RNA. And when two layers were read in the same cell, join them by the name of the cell. When they come from different cells, the partner is only a guess.

<img src="figures/cell-layers-en.svg" style="width:62.0%" alt="Six things you can read from one cell" />

``` python
import numpy as np

rng = np.random.default_rng(0)
cells = 1000
# Invented, but of a usual size: how much each method catches of CD4 in one cell
seen = {"open DNA": rng.binomial(2, 0.1, cells),
        "RNA": rng.poisson(0.5, cells),
        "protein": rng.poisson(120, cells)}

for layer, counts in seen.items():
    assert len(counts) == cells
    print(f"{layer}: CD4 seen in {np.mean(counts > 0):.0%} of the cells, at most {counts.max()} in one")
```

What it printed when we ran it:

``` default
open DNA: CD4 seen in 20% of the cells, at most 2 in one
RNA: CD4 seen in 37% of the cells, at most 3 in one
protein: CD4 seen in 100% of the cells, at most 157 in one
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-every-layer)

## Which layer answers what?

| Layer and method | Its question | Look out |
|----|----|----|
| RNA `scRNA-seq`, `snRNA-seq` | What does the cell order now? | Soup, doublets, missed genes |
| Open DNA `scATAC-seq` | Which switches can be reached? | Nearly all zeros |
| Marks on the DNA `snmC-seq`, `scCUT&Tag` | What is kept silent or ready? | Few cells, high price |
| Surface proteins `CITE-seq` | What does it show outside? | Antibodies that stick anywhere |
| All proteins `SCoPE-MS` | What works in there? | Weighed, not copied, so few are seen |
| Receptors `scTCR-seq`, `scBCR-seq` | Which cells are one family? | Often only one of two chains |
| Metabolites `MALDI` | What does it burn? | They change in seconds |
| A push `Perturb-seq` | What follows from what? | Did the push arrive in this cell? |
| Place spatial methods | Who are its neighbours? | Edges of the cells |

Many kits read two layers of the same cell at once, most often RNA with open DNA, or RNA with proteins. [Hao and colleagues](https://doi.org/10.1016/j.cell.2021.04.048) show how both decide together who is a neighbour of whom. With [Perturb-seq](https://doi.org/10.1016/j.cell.2016.11.038) you do more than watch: you switch a gene off in each cell and see what follows. Place has [a lesson of its own](https://arashabadi.github.io/patoq/en/spatial-omics.html).

## Will my laptop do?

Everybody asks this first, so here is the sum. Nineteen of twenty numbers in the table are zero. A good format writes down only the others. Then a hundred thousand cells need about 1.2 GB. With every zero written out it is 24 GB, and the computer stops.

So 8 GB of memory is fine for learning, and 16 GB for many real studies. Keep three to four times the size of the table free, because every step makes copies. What fills the memory is one careless line, such as scaling all genes instead of the 2,000 most variable ones. For an atlas use a server, or [Colab](https://arashabadi.github.io/patoq/en/colab.html) for a first look.

``` python
from scipy import sparse

genes, filled = 30_000, 0.05
# A small real table first: 4 bytes for a number and 4 for its place
small = sparse.random(1000, genes, filled, format="csr", dtype="float32", random_state=0)
bytes_used = small.data.nbytes + small.indices.nbytes
assert bytes_used == 8 * small.nnz

for cells in (10_000, 100_000, 1_000_000):
    full = cells * genes * 8 / 1e9
    light = cells * genes * filled * 8 / 1e9
    print(f"{cells:>9,} cells: {light:.1f} GB, or {full:.0f} GB with every zero written out")
```

What it printed when we ran it:

``` default
   10,000 cells: 0.1 GB, or 2 GB with every zero written out
  100,000 cells: 1.2 GB, or 24 GB with every zero written out
1,000,000 cells: 12.0 GB, or 240 GB with every zero written out
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-will-my-laptop-do)

## Which tool for which stop?

| Stop | Python | R |
|----|----|----|
| Reads to counts | `STARsolo`, `kb-python`, `alevin-fry` | the same |
| The usual road | [`Scanpy`](https://scanpy.readthedocs.io/) | [`Seurat`](https://satijalab.org/seurat/), [`scran`](https://bioconductor.org/packages/scran) |
| Soup | `CellBender` | `SoupX`, `DropletUtils` |
| Doublets | `Scrublet` | [`scDblFinder`](https://bioconductor.org/packages/scDblFinder) |
| Several days or studies | [`scvi-tools`](https://scvi-tools.org/), `harmonypy` | `harmony`, `Seurat` |
| Names | [`CellTypist`](https://www.celltypist.org/) | [`SingleR`](https://bioconductor.org/packages/SingleR), `Azimuth` |
| Which genes changed | `PyDESeq2`, `decoupler` | `DESeq2`, `edgeR`, `muscat` |
| More or fewer cells | [`pertpy`](https://pertpy.readthedocs.io/) (`scCODA`) | [`miloR`](https://bioconductor.org/packages/miloR), `sccomp` |
| Roads and directions | `scVelo`, [`CellRank`](https://cellrank.readthedocs.io/) | `slingshot`, `monocle3` |
| Who talks | [`LIANA+`](https://liana-py.readthedocs.io/), `CellPhoneDB` | `CellChat`, `nichenetr` |
| Who gives the orders | `pySCENIC`, `SCENIC+` | `SCENIC` |
| Open DNA | `SnapATAC2` | `Signac`, `ArchR` |
| Several layers | [`muon`](https://muon.readthedocs.io/), `MOFA+` | `Seurat`, `MOFA2` |
| Receptors | [`scirpy`](https://scirpy.scverse.org/) | `scRepertoire` |
| Very many cells | [`rapids-singlecell`](https://rapids-singlecell.readthedocs.io/) (GPU) | `BPCells` |

Do not collect tools. Learn one road well, in the language that your group speaks. Three open books walk it with you: [Single-cell best practices](https://www.sc-best-practices.org/) (Python), [OSCA](https://bioconductor.org/books/release/OSCA/) (R and Bioconductor) and the [Harvard course](https://hbctraining.github.io/Intro-to-scRNAseq/) (Seurat). For a first dataset take one that is small and well known, such as the 3,000 blood cells of the Scanpy and Seurat tutorials. After that, choose a paper with open data, repeat one figure and compare. Data lives in [GEO](https://www.ncbi.nlm.nih.gov/geo/) and [CELLxGENE](https://cellxgene.cziscience.com/).

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Load ten times as many cells: 1.0 for each drop instead of 0.1.**

  ``` default
  - loads = [0.05, 0.1, 0.3]
  + loads = [0.05, 0.1, 1.0]
  ```

  Now only 37% of the drops are empty, but 41.8% of the full ones hold two or more.

  “More cells for the same price” is an offer with a hidden cost. Ask for the doublet rate before you accept it.

- **Let the dying cells be less extreme: 38 to 46% instead of 58 to 70%.**

  ``` default
  - dying = np.array([58, 61, 63, 66, 70])
  + dying = np.array([38, 40, 42, 44, 46])
  ```

  The limit finds none of them any more. They hide among the healthy heart cells.

  No limit is perfect. When an AI writes one into your script, ask which cells it can never catch, and look at other signs too, such as very few genes.

- **Let the same mix of cells come on both days: 160 T and 40 B.**

  ``` default
  - tuesday = np.repeat(["T", "B"], [40, 160])
  + tuesday = np.repeat(["T", "B"], [160, 40])
  ```

  Now the quick repair works too: the T cells of the two days differ by about 0.

  A simple correction is fine when the days have the same mix. So look at who came on which day before you, or an AI, choose a method.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb) also runs in Jupyter. The files are in [`2-single-cell/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/2-single-cell/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4, SciPy 1.16, scikit-learn 1.7.

## Try it yourself

Take a paper with a UMAP that you like. Find four numbers: how many people, how many cells were thrown away, which limit was used for mitochondria, and how many doublets were removed. Then choose one sentence of the text that needs a distance on the map to be true. Would it survive without the map?

## Read the source

- [Best practices for single-cell analysis across modalities](https://doi.org/10.1038/s41576-023-00586-w)

  Heumos and others. Nature Reviews Genetics, 2023

  If you read only one: every step, with a reason.

- [Highly Parallel Genome-wide Expression Profiling of Individual Cells Using Nanoliter Droplets](https://doi.org/10.1016/j.cell.2015.05.002)

  Macosko and others. Cell, 2015

  Drop-seq. One of the papers that put cells into drops.

- [Massively parallel digital transcriptional profiling of single cells](https://doi.org/10.1038/ncomms14049)

  Zheng and others. Nature Communications, 2017

  The machine that most laboratories use today, in its first version.

- [The specious art of single-cell genomics](https://doi.org/10.1371/journal.pcbi.1011288)

  Chari and Pachter. PLoS Computational Biology, 2023

  Why flat maps mislead. Not everybody agrees with it, and that makes it worth reading.

- [RNA velocity of single cells](https://doi.org/10.1038/s41586-018-0414-6)

  La Manno and others. Nature, 2018

  Where the arrows come from.

- [Over 1000 tools reveal trends in the single-cell RNA-seq analysis landscape](https://doi.org/10.1186/s13059-021-02519-4)

  Zappia and Theis. Genome Biology, 2021

  For the evening when you feel that you must know all tools.
