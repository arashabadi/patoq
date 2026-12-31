---
title: "جعبه‌های داده تک‌سلولی"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/data-structures.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/data-structures.html>

# هر عدد یه آزمایش کجا زندگی می‌کنه؟

توی یه جعبه با کشوهای برچسب‌دار. پایتون AnnData و MuData و SpatialData رو داره، از خانواده [scverse](https://scverse.org/)، و R هم Seurat رو. یه بار کشوها رو یاد بگیر، نصف کد یه تحلیل خودش خودش رو توضیح می‌ده. باید یه کم پایتون بخونی: [پایتون رو بخون](https://arashabadi.github.io/patoq/fa/python.html). نسخه‌ها مال دسامبر ۲۰۲۶ هستن.

## یه جعبه، ده تا کشو.

دفتر نمره یه کلاس رو تصور کن. صفحه بزرگش نمره‌هاست: شاگردها توی سطر، درس‌ها توی ستون. توی AnnData این صفحه `X` هست، با سلول‌ها توی سطر و ژن‌ها توی ستون. `obs` درباره هر شاگرد چیزی می‌گه و `var` درباره هر درس.

اسم‌ها قانون دارن. `obs` یعنی سلول‌ها و `var` یعنی ژن‌ها. حرف `m` آخرش یعنی چند تا عدد برای هرکدوم، مثل جاش روی یه نقشه: `obsm`. حرف `p` یعنی جفت‌ها، مثل اینکه کی همسایه کیه: `obsp`.

> **میرزا: یه کشو برای جوراب، یه کشو برای چنگال. هیچ‌کس بین جوراب‌ها دنبال چنگال نمی‌گرده.**
>
> خود عدد چیز خاصی نیست. کشوش می‌گه یعنی چی: همون ۳ توی X یه شمارشه و توی obsm یه جا روی نقشه.

سه تا کشو می‌مونه. `layers` صفحه‌های دیگه‌ای هم‌اندازه `X` نگه می‌داره، مثلا شمارش‌های خام. `raw` یه نسخه یخ‌زده از یه روز قبل‌تره. `uns` هم هرچی جای دیگه جا نشه: تنظیم‌ها، رنگ‌ها، یادداشت‌ها.

رایج‌ترین اشتباه درباره کشوها نیست، درباره چیزیه که توشونه. `X` خامه یا ازش لگاریتم گرفتن؟ جعبه خبر نداره. قبل از هر کاری شمارش‌ها رو توی `layers["counts"]` بذار. [این جدول خامه؟](https://arashabadi.github.io/patoq/fa/python-omics.html#raw-or-not) نشون می‌ده چطور بفهمی.

<img src="figures/box-drawers-fa.svg" style="width:62.0%" alt="ده کشوی جعبه AnnData" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-ten-drawers)

## یه صفحه رو ببر، همه صفحه‌ها بریده می‌شن.

`adata[cells, genes]` یه تکه برمی‌داره. هر کشویی که مال سلول‌هاست کوتاه‌تر می‌شه و هر کشویی که مال ژن‌هاست باریک‌تر. اصلا برای همین از جعبه استفاده می‌کنیم: با ده تا جدول جدا، یکیش رو یادت می‌رفت.

> **میرزا: ساندویچ رو نصف می‌کنی: نون و پنیر و گوجه، همه با هم.**
>
> فقط یادداشت روی جعبه هنوز می‌گه «دو تا ساندویچ». اون یادداشت uns ـه. خودت درستش کن.

دو تا کشو همراهی نمی‌کنن. `uns` همون‌طور می‌مونه، پس یادداشتی مثل «۴ سلول» دیگه غلطه. `raw` هم سلول‌ها رو از دست می‌ده ولی همه ژن‌ها رو نگه می‌داره.

اولش اون تکه فقط یه نما (view) هست، پنجره‌ای رو به جعبه بزرگ. وقتی می‌خوای روش کار کنی بنویس `.copy()`. ستون تازه‌ای که اسم داره هم سلول‌هاش رو با اسم پیدا می‌کنه: سن‌ها رو با ترتیب به‌هم‌ریخته دادیم و هرکدوم باز به صاحبش رسید.

> **میرزا: دو تا بچه از اردو انصراف می‌دن. فهرست اتوبوس کوتاه‌تر می‌شه، ولی کاغذ روی در هنوز می‌گه «۳۰ نفر».**
>
> فهرست‌هایی که مال بچه‌هان خودشون عوض می‌شن. یادداشتی که یکی با دست نوشته نه. بعد از هر برش، این یادداشت‌ها رو از نو بنویس.

<img src="figures/box-cut-fa.svg" style="width:62.0%" alt="دو سلول و دو ژن از جعبه بریده می‌شن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-cut-the-box)

## دو جور اندازه‌گیری، یه فهرست از سلول‌ها.

بعضی روش‌ها هم RNA و هم پروتئین رو از یه سلول می‌خونن. حالا مدرسه دو تا دفتر داره: یکی مال کلاس، یکی مال باشگاه ورزشی. همه شاگردها هم ورزش نمی‌رن. `MuData` هر دو رو نگه می‌داره، هرکدوم یه AnnData جدا توی `mod`، و بالاشون یه فهرست از همه شاگردها.

> **میرزا: لیست مدرسه نوشته «علی»، لیست فوتبال نوشته «علی ر.» یهو کلاس یه نفر بیشتر شد!**
>
> دو تا جعبه فقط با اسم هم رو پیدا می‌کنن. قبل از یکی کردن لیست‌ها، اسم‌ها رو مقایسه کن.

سلول c3 ما پروتئین نداره، و این مجازه. MuData یادش می‌مونه: `obsm["protein"]` برای هر سلول می‌گه True یا False. جعبه‌ها همدیگه رو با اسم سلول‌ها پیدا می‌کنن. اگه یه فایل بگه `c4` و اون یکی `c4-1`، یهو پنج تا سلول داری و هیچ هشداری هم نمیاد.

> **میرزا: توی یه فهرست مهمون‌ها نوشته «سارا»، توی اون یکی «سارا م.». حالا میزبان منتظر دو نفره.**
>
> ماشین حرف‌ها رو مقایسه می‌کنه، نه آدم‌ها رو. پس قبل از وصل کردن دو تا جعبه، بشمار چند تا اسم مشترک دارن.

از mudata 0.4 به بعد مشخصات سلول توی جعبه کوچیک می‌مونه تا وقتی `pull_obs()` رو صدا بزنی. کدهای قدیمی‌تر انتظار داشتن خودش بیاد بالا. اسم ستون توی جای تازه `rna:genes` هست، پس می‌بینی از کجا اومده.

<img src="figures/box-mudata-fa.svg" style="width:62.0%" alt="دو جعبه AnnData از همون سلول‌ها یه MuData می‌شن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-two-measurements)

## و سلول کجا بود؟

یه برش از بافت، بیشتر از یه جدوله. یه کافه رو از بالا تصور کن. عکسش هست (`images`)، هر سکه‌ای که روی زمین افتاده (`points`، مولکول‌های ما) و دور هر صندلی (`shapes`؛ وقتی هر پیکسل بگه مال کدوم سلوله، می‌شه `labels`).

> **میرزا: نقشه صندلی‌ها، عکس سالن و لیست مهمون‌ها. با هم می‌فهمی کی کنار پنجره بود.**
>
> شماره صندلی به هم وصلشون می‌کنه. گمش کنی، یه عکس قشنگ از غریبه‌ها داری!

عددها هنوز توی یه AnnData معمولی زندگی می‌کنن، زیر `tables`. دو تا ستون به نقشه وصلشون می‌کنه: `region_key` می‌گه کدوم دسته از دورها، `instance_key` می‌گه کدوم دور. یه گوشه رو ببر، عکس و سکه‌ها و سطرهای جدول با هم بریده می‌شن.

> **میرزا: پالتو یه شماره داره و جالباسی همون شماره رو. پالتو این‌طوری جاش رو پیدا می‌کنه.**
>
> جدول پالتوها رو داره و نقشه جالباسی‌ها رو. اگه شماره‌ها با هم نخونن، پالتوها جای اشتباه آویزون می‌شن و باز هم مرتب به نظر میاد.

به چیزی که چاپ شد نگاه کن. جلوی `molecules` نوشته `<Delayed>`: فهرست‌های بزرگ فقط وقتی شمرده می‌شن که بخوای. عکس و دورها و مولکول‌ها دستگاه مختصات دارن. جدول نداره، چون جدول جایی نیست که باشه.

یه فامیل دیگه هم هست: [TreeData](https://treedata.readthedocs.io/) همون AnnData هست، به‌اضافه شجره‌نامه سلول‌ها. درباره بافت بیشتر بخون: [درس زیست‌شناسی فضایی](https://arashabadi.github.io/patoq/fa/spatial-intro.html).

<img src="figures/box-spatial-fa.svg" style="width:62.0%" alt="عکس، مولکول‌ها، دور سلول‌ها و جدول روی یه نقشه" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-where-is-the-cell)

## کمدی به اسم Seurat.

سورات (Seurat) همون چیزها رو توی طبقه‌های دیگه می‌ذاره. هر اندازه‌گیری یه assay هست: `RNA`، یا `ADT` برای پروتئین‌ها. توی هر assay چند تا لایه (layer) هست: `counts` خامه، `data` نرمال شده و `scale.data` مقیاس شده. مشخصات سلول‌ها توی `meta.data` هست و با `obj[[]]` یا `obj$donor` می‌خونیش.

> **میرزا: «یه لیوان بیار.» توی هر خونه‌ای همون جلویی رو میارن.**
>
> اون جلویی همون default assay ـه. بگو کدوم لیوان، یا نگاه کن امروز کدوم جلوئه.

یکی از assay ها فعاله. فرمانی که اسم assay رو نگه، از همون استفاده می‌کنه. پس قبل از اینکه به یه شکل اعتماد کنی، `DefaultAssay(obj)` رو ببین. `Idents(obj)` هم همین‌طوره: اسمی که هر سلول همین الان داره.

از نسخه ۵ به بعد می‌شه یه لایه رو تکه کرد: `counts.A` و `counts.B`، یکی برای هر اهداکننده. چند تا نمونه همین‌طوری توی یه شیء زندگی می‌کنن. خیلی از آزمون‌ها یه‌تکه می‌خوانش و `JoinLayers()` این کار رو می‌کنه. اگه یه تابع از چند لایه بودن شکایت کرد، دلیلش همینه.

<img src="figures/box-seurat-fa.svg" style="width:62.0%" alt="طبقه‌های یه شیء Seurat" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-the-seurat-cupboard)

## دو تا معلم، یه کلاس.

بیشتر کشوها یه دوقلو دارن. فقط جدول بزرگ چرخیده: توی AnnData سلول‌ها توی سطرن و توی Seurat و SingleCellExperiment توی ستون. چند تاشون دوقلوی خوبی ندارن. `varp`، یعنی ژن با ژن، توی Seurat طبقه‌ای نداره و دفتر خاطرات Seurat، یعنی `commands`، توی AnnData.

> **میرزا: می‌ری توی خونه‌ای که آشپزخونه‌اش اون‌طرفه. همه‌چیز هست، فقط دستت اشتباه می‌ره.**
>
> بعد از اسباب‌کشی سه تا کشو رو باز کن: اندازه، یه سلول، اسم‌ها. بعد چایی بذار.

بسته [anndataR](https://bioconductor.org/packages/anndataR) جعبه رو از یه خونه می‌بره خونه بعدی. خود Seurat هم باید نصب باشه. و بهش بگو هر چیز کجا بره. وقتی چیزی نگفتیم `X` خالی موند، چون Seurat لایه‌ای به این اسم نداره. با `x_mapping = "data"` می‌فهمه.

بعد از هر اسباب‌کشی سه تا کشو رو باز کن: اندازه، شمارش‌های یه سلول، و اسم‌ها. ما شمارش‌ها رو فرستادیم رفتن و برگشتن، و همون بودن.

> **میرزا: اسباب‌کشی داری. روی کارتن‌ها نوشته «آشپزخونه»، «کتاب»، «حموم». یکیشون برچسب نداره.**
>
> کارگرها یه جایی می‌ذارنش، یا دم در ولش می‌کنن. x_mapping همون برچسبه. بعدش چند تا کارتن رو باز کن و ببین چیزی نشکسته باشه.

<img src="figures/box-two-fa.svg" style="width:62.0%" alt="همون کلاس، به قلم دو تا معلم" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
X without a word from you: empty
InMemoryAnnData object with n_obs × n_vars = 4 × 3
    obs: 'orig.ident', 'nCount_RNA', 'nFeature_RNA'
    layers: 'counts'
Seurat, genes x cells:  3 4
AnnData, cells x genes: 4 3
the counts after there and back: the same
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-side-by-side)

## خط‌های قدیمی‌ای که هوش مصنوعی هنوز می‌نویسه.

مدل هوش مصنوعی از سال‌ها اسکریپت قدیمی یاد گرفته، برای همین خیلی وقت‌ها خطی می‌نویسه که دیگه وجود نداره. هر خط این شکل روی کامپیوتر ما با خطا ایستاد و شکل تازه‌اش اجرا شد. خطا رفیقته. می‌گه کدوم خط، و تعمیرش کوتاهه.

> **میرزا: عمو آدرس دقیق می‌ده: «سر سینما بپیچ.» سینما ده ساله تعطیله!**
>
> مخ اعظم از روی نقشه‌های قدیمی یاد گرفته. اول سال رو بهش بگو: نسخه‌هایی که داری.

بدتر، تغییرهایی‌ان که خطا نمی‌دن. توی Seurat 6 قدم‌های اصلی از نو نوشته شدن تا سریع‌تر باشن، پس ممکنه UMAP یا تعداد خوشه‌ها با همون اسکریپت توی نسخه ۵ یه کم فرق کنه. پس نسخه‌ها رو کنار نتیجه‌هات بنویس: `sessionInfo()` توی R و `pip freeze` توی پایتون.

به هوش مصنوعی هم از همون اول بگو: «از anndata 0.14 و Seurat 6 استفاده کن. قبل از نوشتن، فهرست تغییرها رو بخون.»

<img src="figures/box-old-fa.svg" style="width:62.0%" alt="خط‌های قدیمی و خط‌هایی که جاشون رو گرفتن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-old-lines)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **توی جعبه پروتئین اسم سلول آخر رو به‌جای c4 بذار c4-1. خیلی از دستگاه‌ها چنین دنباله‌ای اضافه می‌کنن.**

  ``` default
  - protein = box(["c1", "c2", "c4"]
  + protein = box(["c1", "c2", "c4-1"]
  ```

  MuData حالا پنج تا سلول می‌شمره و انگار فقط c1 و c2 هر دو رو دارن. خطایی هم نیست.

  هوش مصنوعی جعبه‌ها رو وصل می‌کنه و می‌ره جلو. نشونه‌اش کوچیکه: سلول بیشتر از قبل. قبل از هر وصل کردن، تعداد اسم‌های مشترک رو بخواه.

- **چهار تا سن رو بدون اسم سلول‌ها بده.**

  ``` default
  - pd.Series([20, 61, 34, 50], index=["c4", "c3", "c2", "c1"])
  + pd.Series([20, 61, 34, 50])
  ```

  همه سن‌ها می‌شن NaN. اسم‌های ۰ و ۱ و ۲ و ۳ به هیچ سلولی نمی‌خورن و هیچ‌کس هم شکایت نمی‌کنه.

  ستون پر از NaN خیلی وقت‌ها از همین‌جا میاد. اسم‌ها رو بده، یا اگه از ترتیب مطمئنی یه فهرست ساده.

- **گوشه رو پهن‌تر کن: x تا ۱۶ به‌جای ۱۰.**

  ``` default
  - max_coordinate=[10, 10]
  + max_coordinate=[16, 10]
  ```

  حالا دو تا سطر می‌مونه، c1 و c2. تو نقشه رو بریدی و جدول دنبالش اومد.

  اگه هوش مصنوعی جدول و عکس رو جدا ببره، ممکنه با هم نخونن. بخواه که کل جعبه یه‌جا بریده بشه.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`8-data-structures/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/8-data-structures/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4، pandas 2.3، anndata 0.14، mudata 0.4، SpatialData 0.9، R 4.5، SeuratObject 5.4، anndataR 1.4.

## کدوم جعبه رو لازم دارم؟

| چی داری                       | جعبه          | تازه‌ترین |
|-------------------------------|---------------|----------|
| یه اندازه‌گیری، پایتون         | `AnnData`     | 0.14.0   |
| چند اندازه‌گیری از همون سلول‌ها | `MuData`      | 0.4.2    |
| عکس و جا                      | `SpatialData` | 0.9.1    |
| شجره‌نامه سلول‌ها               | `TreeData`    | 0.4.0    |
| هرکدوم از این‌ها، توی R        | `Seurat`      | 6.0.1    |
| ابزارهای بایوکانداکتور        | `SCE`         | 1.36.0   |

SCE کوتاه شده SingleCellExperiment هست. این عددها رو ۶ دی ۱۴۰۵ از [PyPI](https://pypi.org/project/anndata/) و [CRAN](https://cran.r-project.org/package=Seurat) و [بایوکانداکتور](https://bioconductor.org/packages/SingleCellExperiment) خوندیم. جعبه Seurat خودش یه بسته جداست: SeuratObject 5.4.0. پس ممکنه یه اسکریپت Seurat 6 رو بار کنه و جعبه بگه نسخه ۵. این‌جوری هیچ چیزی خراب نیست.

## چی عوض شد، جعبه به جعبه

**anndata.** نسخه 0.12 دستور `ad.read` رو برداشت. 0.13 هم `.concatenate` رو برداشت و `X` رو به شکل اولین لایه نشون می‌ده: `None (.X)`. 0.14 هم `isview` رو برداشت و پایتون 3.13 می‌خواد.

**mudata.** از 0.4 به بعد `update()` دیگه ستون‌ها رو بالا نمیاره. خودت با `pull_obs()` میاریشون بالا و با `push_obs()` می‌فرستی پایین.

**Seurat 5** (سال ۲۰۲۳) slot ها رو کرد layer: `slot =` شد `layer =`. **Seurat 6** (نوامبر ۲۰۲۶) جعبه رو نگه داشت و موتور رو عوض کرد: قدم‌های سریع‌تر روی چند هسته، و ابزارهای تازه‌ای که نمونه‌های کامل رو با هم مقایسه می‌کنن.

## منبع رو بخون

- [anndata: Access and store annotated data matrices](https://doi.org/10.21105/joss.04371)

  Virshup, Rybakov, Theis, Angerer and Wolf. Journal of Open Source Software, 2024

  چرا جعبه این شکلیه.

- [MUON: multimodal omics analysis framework](https://doi.org/10.1186/s13059-021-02577-8)

  Bredikhin, Kats and Stegle. Genome Biology, 2022

  جایی که MuData به دنیا اومد.

- [SpatialData: an open and universal data framework for spatial omics](https://doi.org/10.1038/s41592-024-02212-x)

  Marconato et al. Nature Methods, 2025

  شکل اول رو ببین: عکس، نقطه‌ها، دورها، جدول.

- [Dictionary learning for integrative, multimodal and scalable single-cell analysis](https://doi.org/10.1038/s41587-023-01767-y)

  Hao et al. Nature Biotechnology, 2024

  مقاله Seurat 5، با لایه‌هاش.
