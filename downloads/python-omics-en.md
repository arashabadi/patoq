---
title: "Python for omics"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/python-omics.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/python-omics.html>

# The script ran. How do you know that it is right?

This lesson reads the code that AI writes for omics tables: arrays, joins, AnnData and the usual Scanpy steps. Each part shows one mistake that gives no error. If Python is new to you, spend half an hour with [Read Python](https://arashabadi.github.io/patoq/en/python.html) first.

## Which way does the sum go?

Omics data is a large table of numbers. In Python the habit is: cells in rows, genes in columns. `axis=1` adds along a row and gives one number for each cell. `axis=0` adds down a column and gives one number for each gene.

`shape` tells you which is which. If you have 3,000 cells and 20,000 genes, `(3000, 20000)` is what you want to see. Print it first, always.

> **Mirza: A cinema: count along a row, and you know who sits in row five. Count down, and you know who sits by the aisle.**
>
> Same chairs, two different answers. axis=1 goes along the row. Ask which one you wanted.

To divide each cell by its own total, the totals must stand as a column: `keepdims=True` does that. Without it NumPy divides each gene by the total of some cell. Usually the sizes do not fit and you get an error. In our small square table they fit, so the answer is simply wrong: the shares add up to 0.9, 0.8 and 1.8.

The check is one line: after normalizing, the sum of every cell must be the same.

> **Mirza: Split the restaurant bill by table, not by dish.**
>
> If you divide the price of each dish by the total of some other table, the sums look like money and are nonsense. Afterwards each table must add up to its own bill.

<img src="figures/om-axis-en.svg" style="width:62.0%" alt="Which way does the sum go?" />

``` python
import numpy as np

# Rows are cells, columns are genes. That is the habit in Python
counts = np.array([[4, 0, 1],
                   [0, 3, 2],
                   [8, 0, 2]])
print("shape:", counts.shape)
print("total of each cell:", counts.sum(axis=1))   # along the columns: one number for each row
print("total of each gene:", counts.sum(axis=0))   # down the rows: one number for each column

right = counts / counts.sum(axis=1, keepdims=True)
wrong = counts / counts.sum(axis=1)                 # no error, because this table is square
print("shares of a cell add up to:", right.sum(axis=1).round(2), "and, wrong:", wrong.sum(axis=1).round(2))
```

What it printed when we ran it:

``` default
shape: (3, 3)
total of each cell: [ 5  5 10]
total of each gene: [12  3  5]
shares of a cell add up to: [1. 1. 1.] and, wrong: [0.9 0.8 1.8]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-rows-and-columns)

## Join by name, and count again.

Your cells stand in one table, the age of the patients in another. `merge(on="sample")` finds the partner by name. That is good: never join two tables only because their rows happen to stand in the same order.

> **Mirza: You hand out coats by name. Two guests are called Sara, so one coat suddenly becomes two.**
>
> Count the coats before and after. A good doorman, validate, stops at the second Sara.

But here patient s2 stands twice in the second table. So cell c2 is copied: three cells became four. And s3 is missing, so c3 has no age. Both without a word from Python.

Two habits protect you. Print the number of rows before and after. And write `validate="many_to_one"`: many cells, one patient. Then pandas itself stops at a double name.

> **Mirza: Two people named Ali on the guest list, and one Ali at the door. Who gets the present?**
>
> The machine gives one to each Ali and copies the guest. So count the guests before and after, and make the list say each name once.

<img src="figures/om-join-en.svg" style="width:62.0%" alt="Join by name" />

``` python
import pandas as pd

cells = pd.DataFrame({"cell": ["c1", "c2", "c3"], "sample": ["s1", "s2", "s3"]})
people = pd.DataFrame({"sample": ["s1", "s2", "s2"], "age": [50, 61, 16]})   # s2 twice, s3 missing

joined = cells.merge(people, on="sample", how="left")
print(joined)
print("cells before:", len(cells), " after:", len(joined))

# Say what you expect, and pandas checks it for you
try:
    cells.merge(people, on="sample", how="left", validate="many_to_one")
except pd.errors.MergeError as error:
    print("stopped:", str(error).split(";")[0])

print("without an age:", joined["age"].isna().sum())
```

What it printed when we ran it:

``` default
  cell sample   age
0   c1     s1  50.0
1   c2     s2  61.0
2   c2     s2  16.0
3   c3     s3   NaN
cells before: 3  after: 4
stopped: Merge keys are not unique in right dataset
without an age: 1
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-join-by-name)

## The box called AnnData.

[AnnData](https://anndata.readthedocs.io/en/stable/) keeps things together that belong together. `X` is the table of numbers. `obs` says something about each cell, `var` about each gene. Cut the box, and all of them are cut in the same way, so no label can slip.

You cut with `adata[cells, genes]`: first which cells, then which genes.

> **Mirza: A lunch box with compartments. Take out half, and the names on the lid shrink with it.**
>
> But keep one untouched portion in the fridge. After the pepper is in, nobody can take it out again.

The piece is a view, a window on the old box. If you want to change it, take a real one with `.copy()`. And before anything changes `X`, keep the raw numbers: `adata.layers["counts"] = adata.X.copy()`. Many later steps need them. If this line is missing in a script, that is the first thing to repair.

<img src="figures/om-anndata-en.svg" style="width:62.0%" alt="The box called AnnData" />

``` python
import anndata as ad
import numpy as np
import pandas as pd

counts = np.array([[4, 0, 1], [0, 3, 2], [8, 0, 2], [0, 5, 0]], dtype=float)
adata = ad.AnnData(
    X=counts,
    obs=pd.DataFrame({"donor": ["A", "A", "B", "B"]}, index=["c1", "c2", "c3", "c4"]),
    var=pd.DataFrame(index=["CD3E", "MS4A1", "ACTB"]),
)
print(adata.n_obs, "cells and", adata.n_vars, "genes")

from_a = adata[adata.obs["donor"] == "A", ["CD3E", "ACTB"]]   # [which cells, which genes]
print(from_a.X)
print("a view:", from_a.is_view)          # a window on the old box, not a new box

adata.layers["counts"] = adata.X.copy()   # keep the raw numbers before anything changes them
adata.obs["total"] = adata.X.sum(axis=1)  # a new column about each cell
print(adata.obs)
```

What it printed when we ran it:

``` default
4 cells and 3 genes
[[4. 1.]
 [0. 2.]]
a view: True
   donor  total
c1     A    5.0
c2     A    5.0
c3     B   10.0
c4     B    5.0
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-the-box-called-anndata)

## The usual script, line by line.

Nearly every single-cell analysis in Python has this skeleton, from the [Scanpy tutorial](https://scanpy.readthedocs.io/en/stable/tutorials/basics/clustering.html). Leave out poor cells. Keep the raw counts. Give each cell the same total. Take the logarithm. Choose the genes that differ most. Press them into a few directions with PCA. Find the neighbours. Make groups.

Our 300 invented cells are of three kinds, and the script finds exactly three groups. With real tissue it is never so clean.

> **Mirza: Eight steps to a pizza. Everybody knows them. But “how hot?” and “how long?” decide the evening.**
>
> resolution is the pizza cutter. Eight slices do not mean that there were eight pizzas.

The order matters. Normalize after the filter, take the logarithm after normalizing. And look at the numbers in brackets: `min_genes`, `n_top_genes`, `n_neighbors`, `resolution`. They are decisions, and AI often takes them from a tutorial about blood. `resolution` alone decides whether you get five groups or fifteen. So a group is a suggestion of the algorithm, not yet a kind of cell.

> **Mirza: The recipe says: 180 degrees, 40 minutes. It was written for another oven.**
>
> The steps are good. The numbers are a first try. Open the door and look before you serve it.

<img src="figures/om-script-en.svg" style="width:62.0%" alt="The usual script" />

``` python
import warnings

import anndata as ad
import numpy as np
import pandas as pd
import scanpy as sc

warnings.filterwarnings("ignore")

# 300 invented cells of three kinds, and 15 that are nearly empty
rng = np.random.default_rng(0)
kind = np.repeat(["T", "B", "mono"], 100)
mean = np.full((300, 200), 0.6)
for k, name in enumerate(["T", "B", "mono"]):
    mean[kind == name, k * 20:(k + 1) * 20] = 4
counts = np.vstack([rng.poisson(mean), rng.poisson(0.05, (15, 200))]).astype(float)
adata = ad.AnnData(counts, obs=pd.DataFrame({"kind": [*kind, *["empty"] * 15]}, index=[f"c{i}" for i in range(315)]),
                   var=pd.DataFrame(index=[f"gene_{i}" for i in range(200)]))

sc.pp.filter_cells(adata, min_genes=30)           # 1. leave out nearly empty cells
adata.layers["counts"] = adata.X.copy()           # 2. keep the raw counts
sc.pp.normalize_total(adata, target_sum=1e4)      # 3. the same total for every cell
sc.pp.log1p(adata)                                # 4. calm the very busy genes
sc.pp.highly_variable_genes(adata, n_top_genes=60)
sc.pp.pca(adata, n_comps=10, random_state=0)      # 5. from many genes to a few directions
sc.pp.neighbors(adata, n_neighbors=15, random_state=0)
sc.tl.leiden(adata, resolution=0.5, flavor="igraph", n_iterations=2, random_state=0)

print("cells left:", adata.n_obs, "of 315")
print(pd.crosstab(adata.obs["kind"].astype(str), adata.obs["leiden"]))
```

What it printed when we ran it:

``` default
cells left: 300 of 315
leiden    0    1    2
kind
B         0  100    0
T       100    0    0
mono      0    0  100
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-the-usual-script)

## Raw, logged, or logged twice?

Tools want different numbers. A test for counts, as in DESeq2, wants raw whole numbers. A UMAP wants normalized and logged ones. Give a tool the wrong kind and it usually calculates without a complaint.

> **Mirza: Was the tea sweetened already? Taste it before you add two more spoons.**
>
> A table that was logged looks like any other table. Three small questions are your teaspoon.

Three questions tell them apart. Are there negative numbers? Then it was scaled. Are all numbers whole? Then it is raw. Does every cell add up to the same total when you undo the logarithm? Then it was logged once.

AI often logs a second time, because it cannot see that a file was already logged. The plots still look fine. This small function finds it.

<img src="figures/om-raw-en.svg" style="width:62.0%" alt="Raw or not?" />

**The log2 fold change**

``` math
L = \log_{2} \frac{a}{b}
```

How many times did it double? That is all a log2 asks.

- $`a`$: The expression in the group you look at, already divided by the size of each cell.
- $`b`$: The same gene in the control group.
- $`\frac{a}{b}`$: The ratio. 40 to 10 is four times. But 10 to 40 is 0.25, which looks small and is just as far.
- $`\log_{2} \frac{a}{b}`$: The log makes both ways equal: four times more is 2, four times less is −2, no change is 0.
- $`L`$: The number on the flat axis of a volcano plot. Ask which group stands on top of the ratio.

``` python
import numpy as np

def what_is_this(x):
    """Three questions tell most tables apart."""
    x = np.asarray(x, float)
    if (x < 0).any():
        return "scaled: it has negative numbers"
    if np.allclose(x, np.round(x)):
        return "raw counts: only whole numbers"
    totals = np.expm1(x).sum(axis=1)
    if np.allclose(totals, totals[0]):
        return f"normalized and logged once: every cell adds up to {totals[0]:,.0f}"
    return "changed, but not in the usual way. Ask before you use it"

rng = np.random.default_rng(0)
raw = rng.poisson(2, (5, 50))
once = np.log1p(raw / raw.sum(axis=1, keepdims=True) * 1e4)

for name, x in [("raw", raw), ("once", once), ("twice", np.log1p(once)), ("scaled", once - once.mean(axis=0))]:
    print(f"{name:7}", what_is_this(x))
```

What it printed when we ran it:

``` default
raw     raw counts: only whole numbers
once    normalized and logged once: every cell adds up to 10,000
twice   changed, but not in the usual way. Ask before you use it
scaled  scaled: it has negative numbers
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-raw-or-not)

## A thousand cells are not a thousand patients.

Ask for the genes that differ between healthy and ill, and many scripts compare all cells with all cells. The numbers become huge and the p-values tiny. But cells of one person are alike, so they are not independent witnesses.

We invented 500 studies in which the disease does nothing. Counting cells as samples gave a “discovery” in 85% of them. One mean for each person gave 5%, as it should.

> **Mirza: Taste the same soup a thousand times. You still know only one cook.**
>
> To say that cooks in one town use more salt, you need more cooks, not more spoons.

The repair is called pseudobulk: add up the raw counts of each kind of cell for each person, and compare people. [Squair and colleagues](https://doi.org/10.1038/s41467-021-25960-2) showed on real data that this protects from false discoveries. When you read a test in a script, ask only one thing: how many people went in?

<img src="figures/om-people-en.svg" style="width:62.0%" alt="Cells are not patients" />

``` python
import numpy as np
from scipy import stats

rng = np.random.default_rng(4)

def study():
    """Three healthy and three ill people, 200 cells each. The disease does nothing here."""
    people = rng.normal(5, 1, 6)                       # people differ from each other
    return rng.normal(people[:, None], 1, (6, 200))    # and so do the cells inside a person

def false_alarms(test, studies=500):
    return np.mean([test(study()) < 0.05 for _ in range(studies)])

by_cell = lambda x: stats.ttest_ind(x[:3].ravel(), x[3:].ravel()).pvalue
by_person = lambda x: stats.ttest_ind(x[:3].mean(axis=1), x[3:].mean(axis=1)).pvalue

print(f"cells as samples:  {false_alarms(by_cell):.0%} false alarms")
print(f"people as samples: {false_alarms(by_person):.0%} false alarms")
```

What it printed when we ran it:

``` default
cells as samples:  85% false alarms
people as samples: 5% false alarms
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-cells-are-not-patients)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Raise the resolution from 0.5 to 2.**

  ``` default
  - resolution=0.5
  + resolution=2
  ```

  Now there are 12 groups instead of 3.

  The cells are the same and there are still three kinds. The number of groups came from you, so never report it as a discovery.

- **Make all six people exactly alike: a spread of 0 between them.**

  ``` default
  - rng.normal(5, 1, 6)
  + rng.normal(5, 0, 6)
  ```

  Both ways are near 5% now: 7% and 5%.

  The mistake of counting cells comes from the differences between people. In real life these never vanish, so an AI cannot assume them away.

- **Repair the table of people: s1, s2, s3.**

  ``` default
  - ["s1", "s2", "s2"]
  + ["s1", "s2", "s3"]
  ```

  Three cells stay three, nobody is without an age, and validate has nothing to say.

  This is how a healthy join looks. Know it, and you see at once when a join is ill.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb) also runs in Jupyter. The files are in [`5-python-omics/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/5-python-omics/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4, SciPy 1.16, pandas 2.3, anndata 0.14, Scanpy 1.13.

## Ask the AI for this

You do not have to write the script. You have to ask for the lines that make it possible to check. Copy this into your next request:

“Print the shape after each step and how many cells and genes were lost. Keep the raw counts in a layer. Join tables with validate. Set every random seed. List each number you chose, where it comes from, and what changes if I double it. Compare people, not cells.”

## Read the source

- [Single-cell best practices](https://www.sc-best-practices.org/)

  Heumos, Schaar and colleagues

  The free book behind most good single-cell scripts.

- [Scanpy tutorials](https://scanpy.readthedocs.io/en/stable/tutorials/)

  Scanpy documentation

  The source of the skeleton on this page.

- [Confronting false discoveries in single-cell differential expression](https://doi.org/10.1038/s41467-021-25960-2)

  Squair et al. Nature Communications, 2021

  Why people, and not cells, are the samples.

- [NumPy: broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html)

  NumPy documentation

  The rule behind the wrong division in the first part.
