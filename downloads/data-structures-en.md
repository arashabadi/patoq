---
title: "Boxes for single-cell data"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/data-structures.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/data-structures.html>

# Where does every number of an experiment live?

In a box with labelled drawers. Python has AnnData, MuData and SpatialData from the [scverse](https://scverse.org/) family. R has Seurat. Learn the drawers once, and half of the code of an analysis explains itself. You need to read a little Python: [Read Python](https://arashabadi.github.io/patoq/en/python.html). We use the versions of December 2026.

## One box, ten drawers.

Think of the register of a school class. The big page holds the marks: pupils in rows, subjects in columns. In AnnData this page is `X`, with cells in rows and genes in columns. `obs` says something about each pupil, `var` about each subject.

The names follow a rule. `obs` means cells, `var` means genes. An `m` at the end means several numbers for each one, such as a place on a map: `obsm`. A `p` means pairs, such as who is a neighbour of whom: `obsp`.

> **Mirza: A drawer for socks, a drawer for forks. Nobody looks for a fork among the socks.**
>
> The number itself is not special. Its drawer tells you what it means: the same 3 is a count in X and a place on a map in obsm.

Three drawers remain. `layers` holds more pages of the same size, for example the raw counts. `raw` is a frozen copy from an earlier day. `uns` takes what fits nowhere else: settings, colours, notes.

The most common mistake is not about drawers but about what lies in them. Is `X` raw or already a logarithm? The box does not know. Keep the counts in `layers["counts"]` before anything else touches them. [Is this table raw?](https://arashabadi.github.io/patoq/en/python-omics.html#raw-or-not) shows how to find out.

<img src="figures/box-drawers-en.svg" style="width:62.0%" alt="The ten drawers of an AnnData box" />

``` python
import anndata as ad
import numpy as np
import pandas as pd

counts = np.array([[4, 0, 6], [0, 3, 2], [8, 0, 2], [1, 5, 4]], dtype="float32")
cells = pd.DataFrame({"donor": ["A", "A", "B", "B"]}, index=["c1", "c2", "c3", "c4"])
genes = pd.DataFrame({"length": [1300, 3500, 1500]}, index=["CD3E", "MS4A1", "LYZ"])

adata = ad.AnnData(counts, obs=cells, var=genes)       # the big table, one row of facts per cell and per gene
adata.layers["counts"] = adata.X.copy()                # another table of the same size: keep the raw counts here
adata.raw = adata                                      # a frozen copy
adata.X = np.log1p(adata.X)                            # now the big table changes, the two copies do not

adata.obsm["X_umap"] = np.array([[0, 1], [5, 5], [1, 0], [6, 5]])     # several numbers for each cell
adata.varm["PCs"] = np.ones((3, 2))                                   # several numbers for each gene
adata.obsp["distances"] = np.zeros((4, 4))                            # every cell with every cell
adata.varp["together"] = np.eye(3)                                    # every gene with every gene
adata.uns["how"] = "log1p of the counts"                              # everything that fits nowhere else

print(adata)
print("X:     ", adata.X[0].round(2))
print("counts:", adata.layers["counts"][0])
```

What it printed when we ran it:

``` default
AnnData object with n_obs × n_vars = 4 × 3
    obs: 'donor'
    var: 'length'
    uns: 'how'
    obsm: 'X_umap'
    varm: 'PCs'
    obsp: 'distances'
    varp: 'together'
    layers: None (.X), 'counts'
X:      [1.61 0.   1.95]
counts: [4. 0. 6.]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-ten-drawers)

## Cut one page, and all pages are cut.

`adata[cells, genes]` takes a piece. Every drawer that belongs to the cells becomes shorter, and every drawer that belongs to the genes becomes narrower. That is why we use a box at all: with ten loose tables you would forget one.

> **Mirza: You cut a sandwich in half: bread, cheese and tomato, all at once.**
>
> Only the note on the box still says “two sandwiches”. That note is uns. Correct it by hand.

Two drawers do not follow. `uns` stays as it was, so a note such as “4 cells” is now wrong. And `raw` loses the cells but keeps all genes.

At first a piece is only a view, a window onto the big box. Write `.copy()` when you want to work on it. And a new column with names finds its cells by name: we gave the ages in the wrong order, and each one still reached its owner.

> **Mirza: Two children leave the class trip. The bus list gets shorter, but the note on the door still says “30 children”.**
>
> Lists that belong to the children follow by themselves. A note that somebody wrote by hand does not. After a cut, write such notes again.

<img src="figures/box-cut-en.svg" style="width:62.0%" alt="Two cells and two genes are cut out of the box" />

``` python
import anndata as ad
import numpy as np
import pandas as pd

adata = ad.AnnData(
    np.array([[4, 0, 6], [0, 3, 2], [8, 0, 2], [1, 5, 4]], dtype="float32"),
    obs=pd.DataFrame({"donor": ["A", "A", "B", "B"]}, index=["c1", "c2", "c3", "c4"]),
    var=pd.DataFrame(index=["CD3E", "MS4A1", "LYZ"]),
)
adata.obsm["X_umap"] = np.zeros((4, 2))
adata.obsp["distances"] = np.zeros((4, 4))
adata.uns["cells"] = 4
adata.raw = adata

small = adata[adata.obs["donor"] == "B", ["CD3E", "LYZ"]]
print("X", small.shape, " umap", small.obsm["X_umap"].shape, " distances", small.obsp["distances"].shape)
print("raw", small.raw.shape, " uns still says", small.uns["cells"], "cells")

# So far it is only a window onto the big box. Say copy() when you want a box of your own
print("a window:", small.is_view, "  after copy():", small.copy().is_view)

# A new column finds its cells by name, not by order
adata.obs["age"] = pd.Series([20, 61, 34, 50], index=["c4", "c3", "c2", "c1"])
print(adata.obs)
```

What it printed when we ran it:

``` default
X (2, 2)  umap (2, 2)  distances (2, 2)
raw (2, 3)  uns still says 4 cells
a window: True   after copy(): False
   donor  age
c1     A   50
c2     A   34
c3     B   61
c4     B   20
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-cut-the-box)

## Two measurements, one list of cells.

Some methods read RNA and proteins from the same cell. The school has two registers now: one for the class, one for the sports club. Not every pupil does sports. `MuData` holds both, each as an AnnData of its own in `mod`, and above them one list of all pupils.

> **Mirza: The school list says “Ali”, the football list says “Ali R.”. Suddenly the class has one more boy.**
>
> Two boxes find each other only by name. Compare the names before you marry the lists.

Our cell c3 has no protein, and that is allowed. MuData remembers it: `obsm["protein"]` says True or False for each cell. The boxes find each other by the names of the cells. If one file says `c4` and the other `c4-1`, you suddenly have five cells and no warning.

> **Mirza: “Sara” on one guest list and “Sara M.” on the other. The host now expects two people.**
>
> The machine compares letters, not people. So before you join two boxes, count how many names they share.

Since mudata 0.4 the facts about a cell stay in the small box until you call `pull_obs()`. Older code expected them upstairs by themselves. In the new place the column is called `rna:genes`, so you see where it came from.

<img src="figures/box-mudata-en.svg" style="width:62.0%" alt="Two AnnData boxes of the same cells become one MuData" />

``` python
import anndata as ad
import mudata as md
import numpy as np
import pandas as pd

def box(cells, names):
    return ad.AnnData(np.ones((len(cells), len(names))), obs=pd.DataFrame(index=cells), var=pd.DataFrame(index=names))

rna = box(["c1", "c2", "c3", "c4"], ["CD3E", "MS4A1", "LYZ"])
protein = box(["c1", "c2", "c4"], ["CD3", "CD19"])              # the protein of c3 was lost
rna.obs["genes"] = [3, 2, 2, 3]

both = md.MuData({"rna": rna, "protein": protein})
print(both)
print("who has protein:", dict(zip(both.obs_names, both.obsm["protein"].ravel().tolist())))

# What you know about a cell stays in the small box until you bring it up
print("before:", list(both.obs.columns))
both.pull_obs()
print("after: ", list(both.obs.columns))

# Keep only the cells that have everything
complete = both[both.obsm["rna"].ravel() & both.obsm["protein"].ravel()]
print("complete cells:", list(complete.obs_names))
```

What it printed when we ran it:

``` default
MuData object with n_obs × n_vars = 4 × 5
  2 modalities
    rna:    4 × 3
      obs:  'genes'
      layers:   None
    protein:    3 × 2
      layers:   None
who has protein: {'c1': True, 'c2': True, 'c3': False, 'c4': True}
before: []
after:  ['rna:genes']
complete cells: ['c1', 'c2', 'c4']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-two-measurements)

## And where was the cell?

A slice of tissue is more than a table. Think of a café seen from above. There is the photo (`images`), every coin on the floor (`points`, our molecules), and the outline of every chair (`shapes`; when each pixel says to which cell it belongs, `labels`).

> **Mirza: A seating plan, a photo of the hall and the list of guests. Together you know who sat by the window.**
>
> The seat number ties them. Lose it, and you have a nice photo of strangers.

The numbers still live in an ordinary AnnData, under `tables`. Two columns tie them to the map: `region_key` says which set of outlines, `instance_key` says which outline. Cut out a corner, and the photo, the coins and the rows of the table are cut together.

> **Mirza: The coat has a number, and the hook has the same number. That is how the coat finds its place.**
>
> The table has the coats, the map has the hooks. If the two numbers do not agree, the coats hang on the wrong hooks, and it still looks tidy.

Look at the printout. `molecules` still says 3 columns and `<Delayed>` rows: large lists are only counted when you ask. The photo, the outlines and the molecules carry a coordinate system. The table has none, because a table has no place.

There is one more relative: [TreeData](https://treedata.readthedocs.io/) is an AnnData with family trees of cells. More about tissue: [the lesson on spatial biology](https://arashabadi.github.io/patoq/en/spatial-intro.html).

<img src="figures/box-spatial-en.svg" style="width:62.0%" alt="A photo, molecules, outlines and a table share one map" />

``` python
import anndata as ad
import geopandas as gpd
import numpy as np
import pandas as pd
import spatialdata as sd
from shapely import Point
from spatialdata.models import Image2DModel, PointsModel, ShapesModel, TableModel

photo = Image2DModel.parse(np.zeros((1, 20, 20)), dims=("c", "y", "x"))
molecules = PointsModel.parse(pd.DataFrame({"x": [4, 5, 12, 8], "y": [5, 6, 6, 13], "gene": ["CD3E", "CD3E", "LYZ", "LYZ"]}))
outlines = ShapesModel.parse(gpd.GeoDataFrame(
    {"radius": [3, 3, 3]}, geometry=[Point(5, 5), Point(12, 6), Point(8, 14)], index=["c1", "c2", "c3"]))

# The table is an ordinary AnnData. Two columns say to which outline each row belongs
counts = ad.AnnData(np.array([[2, 0], [0, 1], [0, 1]]), var=pd.DataFrame(index=["CD3E", "LYZ"]),
                    obs=pd.DataFrame({"where": pd.Categorical(["cells"] * 3), "cell": ["c1", "c2", "c3"]}, index=["c1", "c2", "c3"]))
counts = TableModel.parse(counts, region="cells", region_key="where", instance_key="cell")

tissue = sd.SpatialData(images={"photo": photo}, points={"molecules": molecules}, shapes={"cells": outlines}, tables={"counts": counts})
corner = tissue.query.bounding_box(axes=("x", "y"), min_coordinate=[0, 0], max_coordinate=[10, 10], target_coordinate_system="global")

print(corner)
print("rows left in the table:", list(corner["counts"].obs["cell"]))
```

What it printed when we ran it:

``` default
SpatialData object
├── Images
│     └── 'photo': DataArray[cyx] (1, 10, 10)
├── Points
│     └── 'molecules': DataFrame with shape: (<Delayed>, 3) (2D points)
├── Shapes
│     └── 'cells': GeoDataFrame shape: (1, 2) (2D shapes)
└── Tables
      └── 'counts': AnnData (1, 2)
with coordinate systems:
    ▸ 'global', with elements:
        photo (Images), molecules (Points), cells (Shapes)
rows left in the table: ['c1']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-where-is-the-cell)

## The cupboard called Seurat.

Seurat keeps the same things on other shelves. A measurement is an assay: `RNA`, or `ADT` for proteins. Inside an assay are layers: `counts` is raw, `data` is normalized, `scale.data` is scaled. The facts about the cells are in `meta.data`, and you read them with `obj[[]]` or `obj$donor`.

> **Mirza: “Bring me the glass.” In every house somebody brings the one that stands in front.**
>
> That is the default assay. Say which glass you mean, or look what stands in front today.

One assay is active. A command that names no assay uses that one, so `DefaultAssay(obj)` is worth a look before you trust a plot. The same holds for `Idents(obj)`, the name that each cell has at the moment.

Since version 5 one layer can be split: `counts.A`, `counts.B`, one for each donor. This is how several samples live in one object. Many tests want them back in one piece, and `JoinLayers()` does it. If a function complains about multiple layers, this is the reason.

<img src="figures/box-seurat-en.svg" style="width:62.0%" alt="The shelves of a Seurat object" />

``` r
suppressPackageStartupMessages(library(SeuratObject))

counts <- Matrix::Matrix(c(4,0,6, 0,3,2, 8,0,2, 1,5,4), nrow = 3, sparse = TRUE,
  dimnames = list(c("CD3E", "MS4A1", "LYZ"), c("c1", "c2", "c3", "c4")))     # genes in rows
people <- data.frame(donor = c("A", "A", "B", "B"), row.names = colnames(counts))

obj <- CreateSeuratObject(counts, meta.data = people)
obj[["RNA"]]$data <- log1p(obj[["RNA"]]$counts)                              # a second layer of the assay RNA
obj[["ADT"]] <- CreateAssay5Object(counts[1:2, ])                            # a second assay, for proteins

print(obj)
print(obj[[c("nCount_RNA", "donor")]])                                       # two brackets: facts about the cells
cat("assays:", Assays(obj), "  active:", DefaultAssay(obj), "\n")
cat("layers of RNA:", Layers(obj[["RNA"]]), "\n")

# One layer for each donor, and back
obj[["RNA"]] <- split(obj[["RNA"]], f = obj$donor)
cat("split: ", Layers(obj[["RNA"]]), "\n")
obj[["RNA"]] <- JoinLayers(obj[["RNA"]])
cat("joined:", Layers(obj[["RNA"]]), "\n")
```

What it printed when we ran it:

``` default
An object of class Seurat
5 features across 4 samples within 2 assays
Active assay: RNA (3 features, 0 variable features)
 2 layers present: counts, data
 1 other assay present: ADT
   nCount_RNA donor
c1         10     A
c2          5     A
c3         10     B
c4         10     B
assays: RNA ADT   active: RNA
layers of RNA: counts data
split:  counts.A counts.B data.A data.B
joined: data counts
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-the-seurat-cupboard)

## Two teachers, one class.

Most drawers have a twin. Only the big table is turned: AnnData has cells in rows, Seurat and SingleCellExperiment have cells in columns. A few have no good twin. `varp`, gene with gene, has no shelf in Seurat, and the diary `commands` of Seurat has none in AnnData.

> **Mirza: You move to a flat where the kitchen is on the other side. Everything is there, only your hand goes wrong.**
>
> After the move open three drawers: the size, one cell, the names. Then make tea.

The package [anndataR](https://bioconductor.org/packages/anndataR) carries a box from one house to the other. It wants Seurat itself to be installed too. And tell it what goes where. When we said nothing, `X` stayed empty, because Seurat has no layer with that name. With `x_mapping = "data"` it knows.

After any move, open three drawers: the shape, one cell of the counts, and the names. We sent the counts there and back, and they were the same.

> **Mirza: You move to a new flat. The boxes say “kitchen”, “books”, “bath”. One box has no label.**
>
> The movers put it somewhere, or leave it at the door. x_mapping is the label. Then open a few boxes and see that nothing is broken.

<img src="figures/box-two-en.svg" style="width:62.0%" alt="The same class, written by two teachers" />

``` r
suppressPackageStartupMessages({ library(SeuratObject); library(anndataR) })

counts <- Matrix::Matrix(c(4,0,6, 0,3,2, 8,0,2, 1,5,4), nrow = 3, sparse = TRUE,
  dimnames = list(c("CD3E", "MS4A1", "LYZ"), c("c1", "c2", "c3", "c4")))
obj <- CreateSeuratObject(counts)
obj[["RNA"]]$data <- log1p(obj[["RNA"]]$counts)

# Say nothing, and the big table X of AnnData stays empty
cat("X without a word from you:", if (is.null(as_AnnData(obj)$X)) "empty" else "full", "\n")

adata <- as_AnnData(obj, x_mapping = "data", layers_mapping = c(counts = "counts"))
print(adata)
cat("Seurat, genes x cells: ", dim(obj), "\n")
cat("AnnData, cells x genes:", dim(adata), "\n")

back <- adata$as_Seurat(x_mapping = "data", layers_mapping = c(counts = "counts"))
same <- identical(as.matrix(back[["RNA"]]$counts), as.matrix(obj[["RNA"]]$counts))
cat("the counts after there and back:", if (same) "the same" else "changed", "\n")
```

What it printed when we ran it:

``` default
X without a word from you: empty
InMemoryAnnData object with n_obs × n_vars = 4 × 3
    obs: 'orig.ident', 'nCount_RNA', 'nFeature_RNA'
    layers: 'counts'
Seurat, genes x cells:  3 4
AnnData, cells x genes: 4 3
the counts after there and back: the same
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-side-by-side)

## The old lines that AI still writes.

An AI model learned from years of old scripts, so it often writes lines that no longer exist. Each line in this picture stopped with an error on our computer, and its new form ran. The error is your friend. It names the line, and the repair is short.

> **Mirza: Uncle gives perfect directions: “turn at the cinema”. The cinema closed ten years ago.**
>
> Big Brain learned from old maps. Tell him the year first: the versions you use.

Worse are changes that give no error. In Seurat 6 the main steps were rewritten to be faster, so a UMAP or the number of clusters may differ a little from the same script in version 5. So write the versions beside your results: `sessionInfo()` in R, `pip freeze` in Python.

And tell the AI at the start: “Use anndata 0.14 and Seurat 6. Read the changelog before you write.”

<img src="figures/box-old-en.svg" style="width:62.0%" alt="Old lines and the lines that replace them" />

``` r
suppressPackageStartupMessages(library(SeuratObject))

counts <- Matrix::Matrix(c(4,0,6, 0,3,2), nrow = 3, sparse = TRUE, dimnames = list(c("CD3E", "MS4A1", "LYZ"), c("c1", "c2")))
obj <- CreateSeuratObject(counts)

first <- function(text) paste(head(strsplit(text, "\n")[[1]], 2), collapse = " ")
says <- function(line) tryCatch({ eval(parse(text = line)); "works" }, error = function(e) first(conditionMessage(e)))
for (line in c('obj@assays$RNA@counts',
               'GetAssayData(obj, slot = "counts")',
               'GetAssayData(obj, layer = "counts")',
               'obj[["RNA"]]$counts')) {
  cat(line, "\n   ", says(line), "\n")
}
```

What it printed when we ran it:

``` default
obj@assays$RNA@counts
    no slot of name "counts" for this object of class "Assay5"
GetAssayData(obj, slot = "counts")
    The `slot` argument of `GetAssayData()` was deprecated in SeuratObject 5.0.0 and is now defunct.
GetAssayData(obj, layer = "counts")
    works
obj[["RNA"]]$counts
    works
```

``` python
import anndata as ad
import numpy as np

adata = ad.AnnData(np.ones((2, 3), dtype="float32"))
adata.write_h5ad("small.h5ad")

old = {
    'ad.read("small.h5ad")': 'ad.read_h5ad("small.h5ad")',
    'adata.concatenate(adata)': 'ad.concat([adata, adata], index_unique="-")',
    'adata.isview': 'adata.is_view',
    'ad.AnnData(np.ones((2, 3)), dtype="float32")': 'ad.AnnData(np.ones((2, 3), dtype="float32"))',
}
for before, now in old.items():
    try:
        eval(before)
        print("still works:", before)
    except (AttributeError, TypeError) as error:
        eval(now)
        print(f"{type(error).__name__:14} {before}\n{'now':14} {now}")
```

What it printed when we ran it:

``` default
AttributeError ad.read("small.h5ad")
now            ad.read_h5ad("small.h5ad")
AttributeError adata.concatenate(adata)
now            ad.concat([adata, adata], index_unique="-")
AttributeError adata.isview
now            adata.is_view
TypeError      ad.AnnData(np.ones((2, 3)), dtype="float32")
now            ad.AnnData(np.ones((2, 3), dtype="float32"))
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-old-lines)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **In the protein box, call the last cell c4-1 instead of c4. Many machines add such an ending.**

  ``` default
  - protein = box(["c1", "c2", "c4"]
  + protein = box(["c1", "c2", "c4-1"]
  ```

  MuData now counts five cells, and only c1 and c2 seem to have both. There is no error.

  AI joins the boxes and goes on. The sign is small: more cells than before. Ask for the number of shared names before every join.

- **Give the four ages without the names of the cells.**

  ``` default
  - pd.Series([20, 61, 34, 50], index=["c4", "c3", "c2", "c1"])
  + pd.Series([20, 61, 34, 50])
  ```

  All ages become NaN. The names 0, 1, 2, 3 match no cell, and nobody complains.

  A column full of NaN often comes from here. Give the names, or a plain list if you are sure of the order.

- **Make the corner wider: x up to 16 instead of 10.**

  ``` default
  - max_coordinate=[10, 10]
  + max_coordinate=[16, 10]
  ```

  Now two rows are left, c1 and c2. You cut the map, and the table followed.

  If AI cuts the table and the picture separately, the two can disagree. Ask for one cut of the whole box.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb) also runs in Jupyter. The files are in [`8-data-structures/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/8-data-structures/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4, pandas 2.3, anndata 0.14, mudata 0.4, SpatialData 0.9, R 4.5, SeuratObject 5.4, anndataR 1.4.

## Which box do I need?

| You have                               | The box       | Newest |
|----------------------------------------|---------------|--------|
| One measurement, Python                | `AnnData`     | 0.14.0 |
| Several measurements of the same cells | `MuData`      | 0.4.2  |
| Pictures and places                    | `SpatialData` | 0.9.1  |
| Family trees of cells                  | `TreeData`    | 0.4.0  |
| Any of these, in R                     | `Seurat`      | 6.0.1  |
| Bioconductor tools                     | `SCE`         | 1.36.0 |

SCE is short for SingleCellExperiment. We read these numbers on 27 December 2026 at [PyPI](https://pypi.org/project/anndata/), [CRAN](https://cran.r-project.org/package=Seurat) and [Bioconductor](https://bioconductor.org/packages/SingleCellExperiment). The box of Seurat is a package of its own, SeuratObject 5.4.0. So a script may load Seurat 6 while the box says version 5. Nothing is wrong then.

## What changed, box by box

**anndata.** 0.12 took away `ad.read`. 0.13 took away `.concatenate` and shows `X` as the first of the layers, `None (.X)`. 0.14 took away `isview` and wants Python 3.13.

**mudata.** Since 0.4 `update()` no longer lifts the columns. You do it with `pull_obs()` and send them down with `push_obs()`.

**Seurat 5** (2023) turned slots into layers: `slot =` became `layer =`. **Seurat 6** (November 2026) kept the box and rewrote the engine: faster steps on several cores, and new tools that compare whole samples.

## Read the source

- [anndata: Access and store annotated data matrices](https://doi.org/10.21105/joss.04371)

  Virshup, Rybakov, Theis, Angerer and Wolf. Journal of Open Source Software, 2024

  Why the box looks as it does.

- [MUON: multimodal omics analysis framework](https://doi.org/10.1186/s13059-021-02577-8)

  Bredikhin, Kats and Stegle. Genome Biology, 2022

  Where MuData was born.

- [SpatialData: an open and universal data framework for spatial omics](https://doi.org/10.1038/s41592-024-02212-x)

  Marconato et al. Nature Methods, 2025

  Look at the first figure: photo, points, shapes, table.

- [Dictionary learning for integrative, multimodal and scalable single-cell analysis](https://doi.org/10.1038/s41587-023-01767-y)

  Hao et al. Nature Biotechnology, 2024

  The paper of Seurat 5, with its layers.
