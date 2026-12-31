---
title: "پایتون برای اومیکس"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/python-omics.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/python-omics.html>

# اسکریپت اجرا شد. از کجا می‌دونی درسته؟

این درس کدهایی رو می‌خونه که هوش مصنوعی برای جدول‌های اومیکس می‌نویسه: آرایه، وصل کردن جدول‌ها، AnnData و قدم‌های همیشگی اسکن‌پای. هر بخش یه اشتباه رو نشون می‌ده که هیچ خطایی نمی‌ده. اگه پایتون برات تازه‌ست، اول نیم ساعت [پایتون رو بخون](https://arashabadi.github.io/patoq/fa/python.html).

## جمع از کدوم طرف می‌ره؟

داده اومیکس یه جدول بزرگ عدده. توی پایتون رسم اینه: سلول‌ها توی سطر، ژن‌ها توی ستون. `axis=1` در طول سطر جمع می‌زنه و برای هر سلول یه عدد می‌ده. `axis=0` از بالا به پایین جمع می‌زنه و برای هر ژن یه عدد.

`shape` می‌گه کدوم کدومه. اگه ۳۰۰۰ سلول و ۲۰ هزار ژن داری، باید `(3000, 20000)` ببینی. همیشه اول همین رو چاپ کن.

> **میرزا: سالن سینما: در طول ردیف بشمری، می‌فهمی ردیف پنج چند نفرن. رو به پایین بشمری، می‌فهمی کنار راهرو چند نفرن.**
>
> همون صندلی‌ها، دو تا جواب. axis=1 در طول ردیف می‌ره. ببین کدوم رو می‌خواستی.

برای تقسیم هر سلول بر کل خودش، کل‌ها باید مثل یه ستون بایستن: `keepdims=True` همین کار رو می‌کنه. بدون اون نامپای هر ژن رو بر کل یه سلول دیگه تقسیم می‌کنه. معمولا اندازه‌ها نمی‌خونن و خطا می‌گیری. توی جدول مربعی کوچیک ما می‌خونن، پس جواب فقط غلطه: سهم‌ها می‌شن ۰٫۹، ۰٫۸ و ۱٫۸.

بررسیش یه خطه: بعد از نرمال‌سازی، جمع همه سلول‌ها باید یکی باشه.

> **میرزا: صورتحساب رستوران رو برای هر میز حساب کن، نه برای هر غذا.**
>
> اگه قیمت هر غذا رو بر کل یه میز دیگه تقسیم کنی، عددها شبیه پولن ولی بی‌معنی. آخرش جمع هر میز باید بشه صورتحساب خودش.

<img src="figures/om-axis-fa.svg" style="width:62.0%" alt="جمع از کدوم طرف می‌ره؟" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
shape: (3, 3)
total of each cell: [ 5  5 10]
total of each gene: [12  3  5]
shares of a cell add up to: [1. 1. 1.] and, wrong: [0.9 0.8 1.8]
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-rows-and-columns)

## با اسم وصل کن و دوباره بشمار.

سلول‌ها توی یه جدولن و سن بیمارها توی یکی دیگه. `merge(on="sample")` جفت رو با اسم پیدا می‌کنه. این خوبه: هیچ‌وقت دو تا جدول رو فقط چون سطرهاشون اتفاقی به یه ترتیبن به هم نچسبون.

> **میرزا: پالتوها رو با اسم پخش می‌کنی. دو تا مهمون اسمشون ساراست، پس یه پالتو یهو می‌شه دو تا!**
>
> قبل و بعدش پالتوها رو بشمر. دربون خوب، یعنی validate، سر سارای دوم می‌ایسته.

ولی اینجا بیمار s2 توی جدول دوم دو بار اومده. پس سلول c2 کپی می‌شه: سه تا سلول شدن چهار تا. s3 هم نیست، پس c3 سن نداره. هر دو بدون اینکه پایتون چیزی بگه.

دو تا عادت نجاتت می‌ده. تعداد سطرها رو قبل و بعد چاپ کن. و بنویس `validate="many_to_one"`: چند سلول، یه بیمار. اون‌وقت خود پانداس سر اسم تکراری می‌ایسته.

> **میرزا: توی فهرست مهمون‌ها دو تا علی هست و دم در یه علی. هدیه مال کیه؟**
>
> ماشین به هر علی یکی می‌ده و مهمون رو کپی می‌کنه. پس قبل و بعد مهمون‌ها رو بشمار، و کاری کن هر اسم فقط یه بار توی فهرست باشه.

<img src="figures/om-join-fa.svg" style="width:62.0%" alt="با اسم وصل کن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-join-by-name)

## جعبه‌ای به اسم AnnData.

[AnnData](https://anndata.readthedocs.io/en/stable/) چیزهایی رو که مال همن کنار هم نگه می‌داره. `X` جدول عددهاست. `obs` درباره هر سلول می‌گه و `var` درباره هر ژن. جعبه رو که ببری، همه‌شون یه‌جور بریده می‌شن و هیچ برچسبی جابه‌جا نمی‌شه.

با `adata[cells, genes]` می‌بری: اول کدوم سلول‌ها، بعد کدوم ژن‌ها.

> **میرزا: یه ظرف غذای چندخونه. نصفش رو برداری، اسم‌های روی درش هم نصف می‌شه.**
>
> ولی یه پرس دست‌نخورده توی یخچال نگه دار. فلفل رو که زدی، دیگه کسی نمی‌تونه درش بیاره.

تکه‌ای که می‌گیری یه view هست، یعنی پنجره‌ای رو به همون جعبه. اگه می‌خوای عوضش کنی، با `.copy()` یکی واقعی بردار. و قبل از اینکه چیزی `X` رو عوض کنه، عددهای خام رو نگه دار: `adata.layers["counts"] = adata.X.copy()`. خیلی از قدم‌های بعدی لازمشون دارن. اگه این خط توی یه اسکریپت نیست، اولین چیزیه که باید درست کنی.

<img src="figures/om-anndata-fa.svg" style="width:62.0%" alt="جعبه‌ای به اسم AnnData" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-the-box-called-anndata)

## اسکریپت همیشگی، خط به خط.

تقریبا هر تحلیل تک‌سلولی توی پایتون همین اسکلت رو داره که از [آموزش اسکن‌پای](https://scanpy.readthedocs.io/en/stable/tutorials/basics/clustering.html) میاد. سلول‌های ضعیف رو کنار بذار. شمارش خام رو نگه دار. به همه سلول‌ها یه کل یکسان بده. لگاریتم بگیر. ژن‌هایی رو که بیشتر فرق دارن انتخاب کن. با PCA توی چند جهت فشرده‌شون کن. همسایه‌ها رو پیدا کن. گروه بساز.

۳۰۰ سلول ساختگی ما سه نوعن و اسکریپت دقیقا سه گروه پیدا می‌کنه. توی بافت واقعی هیچ‌وقت این‌قدر تمیز نیست.

> **میرزا: هشت قدم تا پیتزا رو همه بلدن. ولی «چقدر داغ؟» و «چند دقیقه؟» شبت رو می‌سازه.**
>
> resolution همون پیتزابره. هشت تا برش یعنی هشت تا پیتزا نبوده!

ترتیب مهمه. نرمال‌سازی بعد از صافی، لگاریتم بعد از نرمال‌سازی. و به عددهای توی پرانتز نگاه کن: `min_genes`، `n_top_genes`، `n_neighbors`، `resolution`. این‌ها تصمیمن و هوش مصنوعی خیلی وقت‌ها از یه آموزش درباره خون برشون می‌داره. فقط `resolution` تعیین می‌کنه پنج گروه بگیری یا پونزده تا. پس گروه، پیشنهاد الگوریتمه و هنوز یه نوع سلول نیست.

> **میرزا: دستور پخت می‌گه ۱۸۰ درجه، ۴۰ دقیقه. برای یه فر دیگه نوشته شده.**
>
> قدم‌ها خوبن. عددها فقط یه شروعن. قبل از اینکه سر میز ببری، در فر رو باز کن و نگاه کن.

<img src="figures/om-script-fa.svg" style="width:62.0%" alt="اسکریپت همیشگی" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
cells left: 300 of 315
leiden    0    1    2
kind
B         0  100    0
T       100    0    0
mono      0    0  100
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-the-usual-script)

## خام، لگاریتمی، یا دو بار لگاریتمی؟

ابزارها عددهای متفاوتی می‌خوان. آزمونی که با شمارش کار می‌کنه، مثل DESeq2، عدد صحیح خام می‌خواد. UMAP عدد نرمال و لگاریتمی می‌خواد. نوع اشتباه رو بهش بدی، معمولا بدون غر زدن حساب می‌کنه.

> **میرزا: توی چایی قبلا شکر ریختن؟ قبل از دو تا قاشق بعدی بچش!**
>
> جدول لگاریتم‌گرفته شبیه بقیه جدول‌هاست. سه تا سوال کوچیک، قاشق چای‌خوری توئه.

سه تا سوال از هم جداشون می‌کنه. عدد منفی داره؟ پس مقیاس‌بندی (scale) شده. همه عددها صحیحن؟ پس خامه. اگه لگاریتم رو برگردونی، جمع همه سلول‌ها یکی می‌شه؟ پس یه بار لگاریتم گرفته شده.

هوش مصنوعی خیلی وقت‌ها دوباره لگاریتم می‌گیره، چون نمی‌بینه فایل از قبل لگاریتمی بوده. نمودارها هنوز خوب به نظر میان. این تابع کوچیک پیداش می‌کنه.

<img src="figures/om-raw-fa.svg" style="width:62.0%" alt="خام یا نه؟" />

**تغییر لگاریتمی، log2 fold change**

``` math
L = \log_{2} \frac{a}{b}
```

چند بار دو برابر شده؟ کل سوال log2 همینه.

- $`a`$: بیان ژن توی گروهی که نگاهش می‌کنی، بعد از تقسیم بر اندازه هر سلول.
- $`b`$: همون ژن توی گروه شاهد.
- $`\frac{a}{b}`$: نسبت. ۴۰ به ۱۰ یعنی چهار برابر. ولی ۱۰ به ۴۰ می‌شه ۰٫۲۵ که کوچیک به نظر میاد و همون‌قدر دوره.
- $`\log_{2} \frac{a}{b}`$: لگاریتم دو طرف رو برابر می‌کنه: چهار برابر بیشتر ۲، چهار برابر کمتر ۲−، بدون تغییر ۰.
- $`L`$: عدد روی محور افقی نمودار آتشفشان. بپرس کدوم گروه بالای کسره.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
raw     raw counts: only whole numbers
once    normalized and logged once: every cell adds up to 10,000
twice   changed, but not in the usual way. Ask before you use it
scaled  scaled: it has negative numbers
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-raw-or-not)

## هزار تا سلول، هزار تا بیمار نیست.

بگو ژن‌های متفاوت بین سالم و بیمار رو پیدا کن، خیلی از اسکریپت‌ها همه سلول‌ها رو با همه سلول‌ها مقایسه می‌کنن. عددها بزرگ می‌شن و p خیلی ریز. ولی سلول‌های یه آدم شبیه همن، پس شاهدهای مستقلی نیستن.

ما ۵۰۰ تا مطالعه ساختیم که بیماری توشون هیچ کاری نمی‌کنه. شمردن سلول‌ها به‌جای نمونه، توی ۸۵٪ اون‌ها یه «کشف» داد. یه میانگین برای هر آدم ۵٪ داد، همون‌طور که باید.

> **میرزا: یه سوپ رو هزار بار بچش. هنوز فقط یه آشپز رو می‌شناسی.**
>
> برای اینکه بگی آشپزهای یه شهر نمک بیشتری می‌ریزن، آشپز بیشتری لازم داری، نه قاشق بیشتر.

اسم تعمیرش pseudobulk هست: شمارش خام هر نوع سلول رو برای هر آدم جمع بزن و آدم‌ها رو مقایسه کن. [اسکوایر و همکارانش](https://doi.org/10.1038/s41467-021-25960-2) روی داده واقعی نشون دادن این کار جلوی کشف‌های دروغی رو می‌گیره. وقتی توی یه اسکریپت به آزمون رسیدی، فقط یه چیز بپرس: چند تا آدم رفت توش؟

<img src="figures/om-people-fa.svg" style="width:62.0%" alt="سلول‌ها بیمار نیستن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
cells as samples:  85% false alarms
people as samples: 5% false alarms
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-cells-are-not-patients)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **resolution رو از ۰٫۵ ببر روی ۲.**

  ``` default
  - resolution=0.5
  + resolution=2
  ```

  حالا به‌جای ۳ گروه، ۱۲ تا داری.

  سلول‌ها همونن و هنوز سه نوع بیشتر نیستن. تعداد گروه‌ها از تو اومده، پس هیچ‌وقت به عنوان کشف گزارشش نکن.

- **هر شش نفر رو دقیقا عین هم کن: پراکندگی صفر بینشون.**

  ``` default
  - rng.normal(5, 1, 6)
  + rng.normal(5, 0, 6)
  ```

  حالا هر دو راه نزدیک ۵٪ هستن: ۷٪ و ۵٪.

  اشتباه شمردن سلول‌ها از فرق آدم‌ها میاد. توی زندگی واقعی این فرق هیچ‌وقت صفر نمی‌شه، پس هوش مصنوعی نمی‌تونه نادیده‌اش بگیره.

- **جدول آدم‌ها رو درست کن: s1، s2، s3.**

  ``` default
  - ["s1", "s2", "s2"]
  + ["s1", "s2", "s3"]
  ```

  سه تا سلول همون سه تا می‌مونن، کسی بی‌سن نیست و validate حرفی نداره.

  وصل کردن سالم این شکلیه. بشناسش تا اگه خراب بود، زود بفهمی.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`5-python-omics/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/5-python-omics/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4، SciPy 1.16، pandas 2.3، anndata 0.14، Scanpy 1.13.

## از هوش مصنوعی این رو بخواه

لازم نیست اسکریپت رو خودت بنویسی. باید خط‌هایی رو بخوای که بشه باهاشون بررسیش کرد. این رو توی درخواست بعدیت کپی کن:

«بعد از هر قدم shape رو چاپ کن و بگو چند سلول و ژن کم شد. شمارش خام رو توی یه layer نگه دار. جدول‌ها رو با validate وصل کن. برای هر چیز تصادفی seed بذار. هر عددی رو که انتخاب کردی فهرست کن، بگو از کجا اومده و اگه دو برابرش کنم چی عوض می‌شه. آدم‌ها رو مقایسه کن، نه سلول‌ها رو.»

## منبع رو بخون

- [Single-cell best practices](https://www.sc-best-practices.org/)

  Heumos, Schaar and colleagues

  کتاب رایگانی که پشت بیشتر اسکریپت‌های خوب تک‌سلولیه.

- [Scanpy tutorials](https://scanpy.readthedocs.io/en/stable/tutorials/)

  Scanpy documentation

  منبع اسکلت همین صفحه.

- [Confronting false discoveries in single-cell differential expression](https://doi.org/10.1038/s41467-021-25960-2)

  Squair et al. Nature Communications, 2021

  چرا نمونه، آدم‌ها هستن نه سلول‌ها.

- [NumPy: broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html)

  NumPy documentation

  قانونی که پشت تقسیم غلط بخش اوله.
