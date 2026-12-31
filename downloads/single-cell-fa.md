---
title: "سلول به سلول"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/single-cell.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/single-cell.html>

# ده هزار سلول رفتن تو. کدوم عددها رو می‌شه باور کرد؟

این کل راه یه مطالعه تک‌سلولیه، از قطره تا آخرین شکل. توی هر ایستگاه یه چیز می‌پرسیم: اینجا چی ممکنه شبیه زیست‌شناسی باشه، ولی نباشه؟ یه کم [پایتون](https://arashabadi.github.io/patoq/fa/python.html) کمکت می‌کنه. جعبه‌هایی که داده توشون می‌ره [درس خودشون](https://arashabadi.github.io/patoq/fa/data-structures.html) رو دارن.

## یه سلول، یه قطره.

یه اداره پست شلوغ رو تصور کن. هزار تا بسته روی یه نوار. این فقط وقتی کار می‌کنه که هر بسته برچسب داشته باشه.

توی [روش قطره‌ای](https://doi.org/10.1016/j.cell.2015.05.002) یه دستگاه کوچیک هر سلول رو توی قطره آب خودش، وسط روغن، با یه دونه (bead) زندانی می‌کنه. روی دونه هزارها برچسب کوتاه DNA هست. همشون یه کلمه مشترک دارن، بارکد همین قطره. پس هر چیزی که اینجا گیر بیفته می‌گه: من مال قطره AAC هستم.

> **میرزا: ده نفر توی مهمونی یه ماجرا رو تعریف می‌کنن، ولی فقط یه بار اتفاق افتاده.**
>
> UMI اسم ماجراست. اگه از یه سلول سه بار «u1» بشنوی، باز هم یه مولکوله.

بعد همه قطره‌ها رو می‌شکنن و یه‌جا می‌خونن. بارکد دوباره سلول به سلول جداشون می‌کنه.

برای اینکه چیزی برای خوندن باشه، دستگاه هر مولکول رو بارها کپی می‌کنه. بعضی‌ها فقط از روی شانس بیشتر کپی می‌شن. برچسب دوم، یعنی UMI، قبل از کپی چسبیده. همون سلول، همون ژن، همون UMI: یعنی یه مولکول که دوباره دیدیش. یه بار بشمارش.

راه‌های دیگه هم هست. توی پلیت هر سلول چاهک خودش رو داره: سلول کمتر، ولی کل طول هر RNA. توی روش [تقسیم و مخلوط](https://doi.org/10.1126/science.aam8940) سلول‌ها چند بار قاطی می‌شن و برچسب می‌خورن، بدون قطره. و وقتی بافت یخ زده‌ست یا سخت از هم باز می‌شه، فقط هسته‌ها رو می‌خونن. قدم‌های بعدی تقریبا همونه، ولی هسته RNA نیمه‌کاره بیشتری داره، پس بگو کدوم رو استفاده کردی.

<img src="figures/cell-umi-fa.svg" style="width:62.0%" alt="هشت خوانش که پنج مولکول می‌شن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
AAC CD3E: reads 4, molecules 2
AAC LYZ: reads 1, molecules 1
GGT LYZ: reads 3, molecules 2
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-one-cell-one-drop)

## وقتی دو تا سلول توی یه قطره‌ان.

هیچ‌کس نمی‌تونه دقیقا یه سلول بندازه توی هر قطره. شانسی می‌افتن، مثل کشمش توی کیک. اگه می‌خوای تقریبا هیچ تکه‌ای دو تا کشمش نداشته باشه، باید بیشتر تکه‌ها بی‌کشمش باشن.

> **میرزا: کیک کشمشی: هیچ تکه‌ای دو تا کشمش نداشته باشه؟ پس بیشترش بی‌کشمشه و مهمون‌ها غر می‌زنن.**
>
> قطره پر یا قطره پاک: هر دو با هم نمی‌شه. قبل از پر کردن دستگاه تصمیم بگیر.

پس باید انتخاب کنی. سلول بیشتر بریزی، با همون پول سلول بیشتری داری و قطره شریکی بیشتری هم. به این‌ها می‌گن دابلت (doublet). توی یه [مقایسه از سازنده یه دستگاه رایج](https://cdn.10xgenomics.com/image/upload/v1660261286/support-documents/CG000422_ChroumiumNextGEM_SingleCell3-_HT_v3.1_Reagent__Workflow___Data_Overview_Rev_A_.pdf)، کیت معمولی برای هر هزار سلول حدود ۰٫۸ درصد دابلت داشت. با ده هزار سلول می‌شه حدود ۸ درصد.

دابلت یه سلول T و یه سلول B شبیه یه سلول تازه و شگفت‌انگیزه که هر دوئه. برنامه‌هایی مثل [Scrublet](https://doi.org/10.1016/j.cels.2018.11.005) با یه کلک پیداشون می‌کنن: سلول‌های واقعی رو دو تا دو تا با هم جمع می‌زنن و نگاه می‌کنن کدوم سلول‌ها نزدیک این جفت‌های ساختگی‌ان. روی هر نمونه جدا اجراشون کن، چون دو تا سلول از دو تا لوله جدا نمی‌تونن توی یه قطره به هم برسن. و سلول T با سلول T رو نمی‌بینن. هیچ‌کس نمی‌تونه.

<img src="figures/cell-load-fa.svg" style="width:62.0%" alt="قطره‌های خالی، تک‌سلولی و شریکی" />

**چند تا از قطره‌های پر شریکی‌ان**

``` math
S = 1 - \frac{m \times \exp(-m)}{1 - \exp(-m)}
```

از قطره‌هایی که خالی نیستن، اون‌هایی رو که دقیقا یه سلول دارن بردار. چیزی که می‌مونه شریکیه.

- $`m`$: میانگین سلول توی هر قطره. وقتی دستگاه رو پر می‌کنی خودت انتخابش می‌کنی.
- $`\exp(-m)`$: سهم قطره‌های خالی. هر چی بیشتر بریزی، کمتر خالی می‌مونن.
- $`m \times \exp(-m)`$: سهم قطره‌هایی که دقیقا یه سلول دارن. ما همین‌ها رو می‌خوایم!
- $`1 - \exp(-m)`$: همه قطره‌هایی که یه چیزی توشونه. دستگاه فقط این‌ها رو می‌بینه.
- $`S`$: سهم دابلت بین قطره‌های پر.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
0.05 cells per drop: 95% of the drops empty, 2.5% of the full ones shared
0.1 cells per drop: 90% of the drops empty, 4.9% of the full ones shared
0.3 cells per drop: 74% of the drops empty, 14.3% of the full ones shared
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-two-in-one-drop)

## توی هر قطره سوپ هست.

وقتی یه بافت رو از هم باز می‌کنی، بعضی سلول‌ها می‌ترکن. RNA شون توی آب شناور می‌شه و یه کمش می‌ره توی همه قطره‌ها، حتی خالی‌ها. بهش می‌گن RNA محیطی (ambient). من می‌گم سوپ.

واسه همینه که یه سلول T توی خون ممکنه ژن هموگلوبین نشون بده. راز پنهونی نداره.

> **میرزا: پیاز سرخ کنی، همه پالتوهای راهرو بوی پیاز می‌گیرن. پالتوها آشپزی نکردن که!**
>
> بوی راهروی خالی می‌گه چی رو باید کم کنی. قطره‌های خالی هم همین کار رو می‌کنن.

قطره‌های خالی دستور پخت سوپ رو لو می‌دن، چون چیز دیگه‌ای توشون نیست. بعد ژنی رو بردار که این سلول حتما نمی‌سازه. همه‌اش باید سوپ باشه. از همین می‌فهمی چقدر سوپ هست و می‌تونی از همه ژن‌ها کمش کنی. [SoupX](https://doi.org/10.1093/gigascience/giaa151) همین کار رو می‌کنه و CellBender از خود داده یادش می‌گیره.

همین قطره‌های خالی به یه سوال دیگه هم کمک می‌کنن: اصلا کدوم بارکدها سلولن؟ یه سلول کوچیک و یه سوپ غلیظ ممکنه همون‌قدر مولکول داشته باشن. پس [EmptyDrops](https://doi.org/10.1186/s13059-019-1662-y) می‌پرسه ترکیب ژن‌ها با سوپ فرق داره یا نه، نه اینکه فقط چقدر زیاده.

<img src="figures/cell-soup-fa.svg" style="width:62.0%" alt="چیزی که سلول ساخته، و چیزی که شناور اومده" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
the soup: {'HBB': 0.6, 'CD3E': 0.1, 'LYZ': 0.3}
soup in this drop: 20%
the cell alone: {'HBB': 0, 'CD3E': 80, 'LYZ': 0}
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-soup-in-every-drop)

## کی بمونه؟

حالا بعضی بارکدها باید برن. برای هرکدوم سه تا عدد رو نگاه می‌کنیم: چند تا مولکول، چند تا ژن مختلف، و چه سهمی از میتوکندری اومده. وقتی دیوار سلول پاره می‌شه، RNA اش می‌ریزه بیرون، ولی میتوکندری بزرگه و می‌مونه. پس سهم خیلی بالا معمولا یعنی سلول در حال مرگ.

آموزش‌ها می‌نویسن «زیر ۵ درصد». این عدد برای خون ساخته شده.

> **میرزا: روی در باشگاه بسکتبال نوشتن «بالای ۱٫۴۰ ممنوع». کل تیم بیرون وایساده!**
>
> هر حدی مال یه گروهه. اول بپرس اینجا چی عادیه، بعد بپرس کی عجیبه.

سلول قلب کل روز کار می‌کنه و پر از میتوکندریه. با قانون خون، یه قلب سالم رو می‌ندازی توی سطل. پس حد رو کپی نکن. از خود داده بپرس: اینجا چی معموله، و این سلول چقدر ازش دوره؟ یه انتخاب رایج، پنج برابر فاصله معمول (MAD) از وسطه.

قبل از بریدن، عددها رو بکش، هر نمونه جدا. اولش ملایم باش: بعدا می‌شه یه سلول رو بیرون کرد، ولی برش نمی‌شه گردوند. [فصل کیفیت توی کتاب best practices](https://www.sc-best-practices.org/preprocessing_visualization/quality_control.html) با داده واقعی قدم‌به‌قدم می‌ره.

<img src="figures/cell-limit-fa.svg" style="width:62.0%" alt="یه حد برای خون، قلب و سلول‌های در حال مرگ" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
one limit of 5% for all: 100% of the healthy heart is thrown away
a limit from the heart itself: 0% healthy cells lost, 5 of 5 dying ones found
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-who-stays)

## PCA، قدم به قدم.

هر سلول حالا یه ردیفه با هزارها ژن. خیلی‌هاشون یه حرف رو می‌زنن: هر جا CD3D بالاست، CD3E هم بالاست. چرا برای یه حرف دو تا کلمه نگه داریم؟ PCA همون متن رو با کلمه‌های کمتر می‌نویسه. [خود ایده با شکل](https://arashabadi.github.io/patoq/fa/mathematics_fundamentals.html#pca) توی درس عددهاست. اینجا با دست انجامش می‌دیم.

هر نقطه یه سلوله. سایه‌اش می‌افته روی خط. روی یه خط بد، همه سایه‌ها یه‌جا جمعن.

> **میرزا: کارنامه دوازده تا نمره داره، ولی دو تا جمله بیشترش رو می‌گه: «عاشق عدد، دشمن ورزش».**
>
> PCA خودش این جمله‌ها رو پیدا می‌کنه. وزن‌ها می‌گن توی هر جمله کدوم درس‌ها هستن.

بچرخونش تا سایه‌ها بیشتر از همه پخش بشن. این خط مولفه اوله، PC1. بعدی عمود بر اون وایمیسه و بیشترین چیزی رو که مونده برمی‌داره. و همین‌طور تا آخر.

پس چهار قدم: میانگین هر ژن رو کم کن، جهت‌ها رو پیدا کن، هر سلول رو بنداز روشون، و ببین هر جهت چقدر توضیح می‌ده. دستور هر جهت یه فهرست از وزن‌هاست، برای هر ژن یکی. بخونش! توی جدول کوچیک ما، PC1 به ژن‌های T مثبت داده و به ژن‌های B منفی. هیچ‌کس بهش نگفته بود سلول T چیه.

چند تا مولفه نگه داریم؟ معمولا ۱۰ تا ۵۰. سهم‌ها رو بکش و ببین منحنی از کجا صاف می‌شه، بعد چند تا بیشتر و چند تا کمتر رو هم امتحان کن. اگه جوابت به ۲۰ یا ۲۵ بستگی داره، هنوز جواب نیست. و ژن‌های پشت هرکدوم رو بخون: PC1 خیلی وقت‌ها فقط می‌گه «سلول بزرگ یا کوچیک»، یا روز آزمایشه.

<img src="figures/cell-axis-fa.svg" style="width:62.0%" alt="خطی که وسط ابر سلول‌ها می‌چرخه" />

**یه سلول روی PC1 کجا وایساده**

``` math
z = \sum_{g} w_g \times (x_g - m_g)
```

برای هر ژن: توی این سلول چقدر غیرعادیه، ضربدر اینکه این ژن چقدر مهمه. بعد همه رو جمع بزن.

- $`x_g`$: توی این سلول چقدر از ژن g پیدا کردیم.
- $`m_g`$: میانگین این ژن توی همه سلول‌ها. یعنی معمولی چقدره.
- $`(x_g - m_g)`$: بیشتر از معمول یا کمتر؟ صفر یعنی چیز خاصی نیست.
- $`w_g`$: وزن ژن توی این جهت. مثبت می‌کشه این‌ور، منفی اون‌ور.
- $`\sum_{g}`$: این کار رو برای همه ژن‌ها بکن و جمع بزن.
- $`z`$: یه عدد به‌جای هزارها عدد: جای سلول روی این خط.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
recipe of PC1: {'CD3D': 0.51, 'CD3E': 0.47, 'MS4A1': -0.51, 'CD79A': -0.51}
cells on PC1: [4.1, 4.1, 5.6, -3.9, -4.4, -5.4]
share of the spread: [0.95, 0.04, 0.01, 0.0]
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-pca-step-by-step)

## نقشه، خط‌کش نیست.

با این مولفه‌ها از هر سلول می‌پرسیم نزدیک‌ترین همسایه‌هاش کی‌ان و به هرکدوم یه خط می‌کشیم. هر جا خط‌ها توی هم پیچیدن، یه گروهه. [Leiden](https://doi.org/10.1038/s41598-019-41695-z) خوشه‌ها رو این‌جوری پیدا می‌کنه، روی همین تور، نه روی عکس. اینکه چند تا گروه می‌شه به عددی بستگی داره که خودت انتخاب می‌کنی، resolution. پس خوشه یه پیشنهاده.

بعد می‌رسیم به عکسی که همه می‌شناسن، UMAP. تور رو روی کاغذ تخت می‌کنه. یکی خط‌کش برمی‌داره و می‌گه: این دو تا گروه نزدیکن، پس فامیلن.

> **میرزا: روی نقشه مترو دو تا ایستگاه یه بند انگشت فاصله دارن. پیاده چهل دقیقه‌ست، زیر بارون!**
>
> نقشه درست می‌گه ایستگاه بعدی کدومه. هیچ‌وقت قول متر نداده بود.

حالا همون سلول‌ها رو با یه شروع تصادفی دیگه ببین. توی داده ساختگی ما همه نوع‌ها به یه اندازه از هم دورن. نقشه نمی‌تونه این رو نشون بده، چون کاغذ فقط دو تا جهت داره. پس همسایه‌های نزدیک رو نگه می‌داره و از فاصله‌های بلند و اندازه‌ها و شکل‌ها دست می‌کشه.

ازش مثل یه دفتر رنگ‌آمیزی استفاده کن، نه بیشتر. برای «چقدر دور؟» و «چند تا؟» و «کدوم اول؟» برگرد سراغ مولفه‌ها یا شمارش‌ها. [چاری و پکتر](https://doi.org/10.1371/journal.pcbi.1011288) نشون می‌دن اشتباه چقدر می‌تونه بزرگ باشه.

<img src="figures/cell-ruler-fa.svg" style="width:62.0%" alt="دو نقشه تخت از همون شش نوع سلول" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
real distances, longest to shortest: 1.1
on the flat map: 3.1
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-a-map-is-not-a-ruler)

## سلول‌های دوشنبه، سلول‌های سه‌شنبه.

همون سلول‌ها رو دو روز مختلف اندازه بگیری، با هم نمی‌خونن. یه شیشه دیگه، یه دست دیگه، یه دمای دیگه. روی نقشه دو تا جزیره می‌شن و انگار دو نوع سلولن. به این می‌گن اثر دسته (batch effect).

نرمال‌سازی این رو درست نمی‌کنه. اون فقط سبدها رو هم‌اندازه می‌کنه. اینجا خود ترازو فرق داره.

> **میرزا: دو تا ترازو توی دو تا آشپزخونه: یکیشون همیشه ۳۰۰ گرم بیشتر نشون می‌ده. آرد همون آرده.**
>
> یه لیوان یکسان رو روی هر دو بذار. حالا فرقشون رو می‌دونی و فقط همون رو کم می‌کنی.

فکر سریع اینه که به هر دو روز یه میانگین بدیم. ولی دوشنبه بیشتر سلول T اومده بود و سه‌شنبه بیشتر سلول B. میانگین‌ها رو زوری یکی کنی، سلول‌های T کنار هیچ‌کس نمی‌افتن. یه اشتباه تازه ساختیم که مرتب هم به نظر میاد.

به‌جاش هم‌نوع رو با هم‌نوع مقایسه کن. [Harmony](https://doi.org/10.1038/s41592-019-0619-0) و scVI و لنگرهای Seurat همه همین کار رو می‌کنن، هرکدوم به روش خودش: سلول‌هایی رو پیدا کن که مال همن، جابه‌جایی رو از اون‌ها یاد بگیر و فقط همون رو بردار.

دو تا هشدار. اگه همه بیمارها رو دوشنبه اندازه گرفتی و همه سالم‌ها رو سه‌شنبه، هیچ برنامه‌ای کمکت نمی‌کنه: روز و بیماری حالا یه چیزن. و عددهای اصلاح‌شده رو برای نقشه و گروه‌ها استفاده کن. برای اینکه بپرسی کدوم ژن‌ها فرق دارن، برگرد سراغ شمارش خام و به آزمون بگو چه روزی بوده.

> **میرزا: دو تا مغازه، یکی پر سیب، یکی پر هندونه. نگو ترازوی هندونه‌فروش خرابه!**
>
> میانگین هر روز از مشتری‌های اون روز هم خبر می‌ده. پس T رو با T مقایسه کن و B رو با B.

<img src="figures/cell-days-fa.svg" style="width:62.0%" alt="دو روز اندازه‌گیری که روی هم جابه‌جا می‌شن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
as measured: T cells differ by 3.0
both days forced to one mean: -2.4
like compared with like: 0.0
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-two-days)

## روی گروه‌ها اسم بذار.

حالا گروه‌هایی داریم با شماره. برای اسم گذاشتن، ژن‌های نشونه (marker) رو نگاه می‌کنیم، اون‌هایی که فقط یه نوع سلول ازشون استفاده می‌کنه. CD3D و CD3E با هم یعنی سلول T. یه نشونه تنها ضعیفه، چون خیلی وقت‌ها یه ژن دیده نمی‌شه، و چون سلول‌ها کتاب‌های ما رو نخوندن. CD45 نشونه کلاسیک سلول‌های خون بود، تا اینکه توی [بعضی سلول‌های دیواره روده](https://doi.org/10.64898/2026.07.24.740376) هم پیدا شد (پیش‌چاپ).

> **میرزا: روپوش سفید، گوشی، چشم خسته: دکتره. فقط روپوش سفید؟ شاید نونواست!**
>
> دو سه تا نشونه با هم می‌شن یه اسم. «نمی‌شناسمش» هم جواب خوبیه.

و اگه هیچی نخورد؟ بگو «نمی‌دونم» و ژن‌هایی رو ببین که این گروه واقعا داره. توی مثال ما مال دیواره رگن، که هیچ‌کس توی فهرست نذاشته بود. برنامه‌هایی مثل CellTypist و SingleR و Azimuth سلول‌هات رو با یه مجموعه شناخته‌شده مقایسه می‌کنن. سریع و خوبه، ولی سلولی که توی مجموعه نباشه اسم نزدیک‌ترین فامیلش رو می‌گیره.

دو تا اسم کامل توی یه گروه؟ اول به دابلت فکر کن و آخر از همه به کشف. مدل‌های هوش مصنوعی هم می‌تونن از روی فهرست ژن‌ها اسم پیشنهاد بدن. مثل همکاری باهاشون رفتار کن که زیاد خونده: دلیلش رو بپرس و خودت ژن‌ها رو نگاه کن.

<img src="figures/cell-markers-fa.svg" style="width:62.0%" alt="کدوم ژن‌ها توی کدوم گروه حرف می‌زنن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
group 0: T cell
group 1: B cell
group 2: unknown. Look at its own top genes
group 3: B cell and T cell. Two cells in one drop?
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-name-the-cells)

## این‌ها زیاد شدن، یا بقیه کم؟

با اسم‌ها می‌شه آدم‌ها رو مقایسه کرد. سوال اول: کدوم نوع سلول زیاد شده؟ دستگاه از هر کسی ده هزار سلول می‌ده، چه توی لوله هزار تا بوده باشه چه یه میلیارد. پس تو فقط سهم‌ها رو می‌بینی.

> **میرزا: پنج نفرین و یه پیتزا، بعد پنج نفر دیگه می‌رسن. برش تو کوچیک‌تر شد. لاغر نشدی که!**
>
> وقتی یه سهم بزرگ می‌شه، بقیه مجبورن کوچیک بشن. قبل از نگرانی، عدد کل رو بپرس.

و سهم‌ها به هم وصلن. توی این بیمار فقط مونوسیت‌ها زیاد شدن. ولی سلول‌های T از ۵۰ درصد «افتادن» به ۲۸ درصد، با اینکه حتی یکیشون هم کم نشده. ابزارهایی مثل [scCODA](https://doi.org/10.1038/s41467-021-27150-6) این تله رو می‌شناسن. شمارش واقعی آزمایشگاه، یعنی سلول در هر لیتر خون، حلش می‌کنه.

سوال دوم: داخل یه نوع سلول کدوم ژن‌ها عوض شدن؟ اینجا شاهدها آدم‌ها هستن، نه سلول‌ها. شمارش‌های هر آدم رو جمع بزن و آدم‌ها رو مقایسه کن: [هزار تا سلول، هزار تا بیمار نیست](https://arashabadi.github.io/patoq/fa/python-omics.html#cells-are-not-patients).

<img src="figures/cell-pie-fa.svg" style="width:62.0%" alt="فقط یه نوع زیاد می‌شه و همه سهم‌ها جابه‌جا می‌شن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
T cell: 50% -> 28%, but in truth 500 -> 500
B cell: 30% -> 17%, but in truth 300 -> 300
monocyte: 20% -> 56%, but in truth 200 -> 1000
T cells for each B cell: 1.67 -> 1.67
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-more-or-fewer)

## این سلول داره کجا می‌ره؟

داده تک‌سلولی یه عکسه. ولی سلول‌های یه بافت همه توی یه نقطه زندگیشون نیستن. از شبیه‌ترین به شبیه‌ترین بعدی پشت سر هم بچینشون، یه راه درمیاد، از سلول بنیادی تا سلول خون. به جای هر سلول روی این راه می‌گن شبه‌زمان (pseudotime).

این راهه، نه ساعت. برنامه نمی‌دونه شروع کجاست. تو بهش می‌گی، و اگه سر اشتباهی رو انتخاب کنی همه‌چیز بدون هیچ خطایی برعکس می‌ره. بین سلول‌هایی هم که هیچ‌وقت به هم تبدیل نمی‌شن راه می‌کشه. توی یه [مقایسه بزرگ](https://doi.org/10.1038/s41587-019-0071-9) هیچ روشی همه‌جا بهترین نبود، پس دو تا رو امتحان کن.

> **میرزا: یه عکس از پله‌ها: یکی روی پله پنجمه. داره بالا می‌ره یا پایین؟ پاهاش رو نگاه کن.**
>
> RNA تازه همون پاییه که توی هواست. قدم بعدی رو می‌گه، نه کل سفر رو.

عکس می‌تونه جهت رو بگه؟ یه کم. RNA تازه هنوز اینترون داره. RNA تازه زیاد و RNA کامل کم یعنی: این ژن تازه روشن شده. به این می‌گن [سرعت RNA (RNA velocity)](https://doi.org/10.1038/s41586-018-0414-6). ژن ما توی دو لحظه یه مقدار RNA کامل داره، ولی یه بار فلش بالا رو نشون می‌ده و یه بار پایین رو.

فقط چند ساعت جلوتر رو می‌بینه و سرعت‌هایی رو حدس می‌زنه که کسی اندازه نگرفته. فلش‌های خوشگل روی UMAP تازه صاف‌کاری هم شدن. وقتی یه جهت رو باور کن که یه آزمایش زمانی، یه نشونه ژنتیکی یا یه ترتیب شناخته‌شده از ژن‌ها هم همون رو بگه.

<img src="figures/cell-velocity-fa.svg" style="width:62.0%" alt="RNA جوون و کامل یه ژن توی بیست ساعت" />

**توی ساعت‌های بعد بالا یا پایین**

``` math
v = \beta \times u - \gamma \times s
```

چیزی که میاد منهای چیزی که می‌ره. مثل آب توی وان.

- $`u`$: RNA جوون که هنوز اینترون داره. u از unspliced میاد.
- $`\beta`$: RNA جوون توی هر ساعت با چه سرعتی کامل می‌شه.
- $`\beta \times u`$: چیزی که میاد: RNA کامل تازه.
- $`s`$: RNA کامل. s از spliced میاد.
- $`\gamma`$: RNA کامل با چه سرعتی خراب می‌شه. اینجا کسی اندازه نگرفته، برنامه حدس می‌زنه.
- $`\gamma \times s`$: چیزی که می‌ره.
- $`v`$: فلش. مثبت: بیشتر می‌شه. منفی: کمتر.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
hour 3.3: young 8.7, finished 8.0, velocity +2.8
hour 14.7: young 0.6, finished 8.0, velocity -2.1
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-a-road-not-a-clock)

## کی با کی حرف می‌زنه؟

یه سلول پیام می‌فرسته، یکی دیگه گیرنده‌اش رو داره. پس دنبال جفت می‌گردن: ژن پیام توی مونوسیت بالا، گیرنده‌اش توی سلول T بالا. ضربشون کن، یه امتیاز داری.

> **میرزا: همه توی خیابون گوشی دارن. یعنی نونوا به دندون‌پزشک زنگ می‌زنه؟**
>
> بپرس کی خطی داره که بقیه ندارن. بعد بپرس کسی جواب داد یا نه.

ولی ژنی که همه ازش استفاده می‌کنن امتیاز بالاتری هم می‌گیره و هیچی درباره این دو تا نمی‌گه. پس اسم سلول‌ها رو قاطی کن و دوباره حساب کن. فقط چیزی که شانس بهش نمی‌رسه ارزش نگاه دوباره داره.

تازه این هم فقط یه احتماله. RNA پروتئین نیست، و شاید این دو تا سلول توی دو گوشه مختلف بافت باشن. ابزارهای مختلف با فهرست‌های مختلف جواب‌های مختلف می‌دن ([یه مرور خوب](https://doi.org/10.1038/s41576-023-00685-8)). سه چیز رو بپرس: سلول‌ها نزدیک همن؟ پروتئینش هست؟ و گیرنده ژن‌هاش رو عوض می‌کنه؟

<img src="figures/cell-talk-fa.svg" style="width:62.0%" alt="امتیاز واقعی کنار ۲۶۰ بار قاطی کردن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
a signal of its own: score 13, luck does as well in 0% of the shuffles
genes that all cells use: score 77, luck does as well in 27% of the shuffles
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-who-talks)

## یه سلول، لایه‌های زیاد.

تا اینجا فقط RNA رو خوندیم، یعنی چیزی که سلول همین الان سفارش داده. همون قطره می‌تونه لایه‌های دیگه رو هم بخونه، هرکدوم با سوال خودش.

> **میرزا: برای شناختن یه خونواده می‌تونی کتاب آشپزیشون رو بخونی، لیست خریدشون رو، یا سر سفره رو نگاه کنی.**
>
> DNA کتابه، RNA لیست خرید، پروتئین شام. توی لیست نوشته سوپ، ولی دارن پیتزا می‌خورن!

[CITE-seq](https://doi.org/10.1038/nmeth.4380) یه برچسب کوتاه DNA می‌بنده به آنتی‌بادی، تا پروتئین‌های سطح هم مثل RNA شمرده بشن. همون اول به درد می‌خوره: RNA مربوط به CD4 توی سلول‌های T کمکی خیلی وقت‌ها دیده نمی‌شه، ولی پروتئینش تقریبا همیشه هست.

هر لایه یه جور صفر دیگه داره. از DNA فقط دو تا نسخه هست، پس توی scATAC-seq صفر بیشتر یعنی «ندیدیمش». مثل RNA باهاش رفتار نکن. و وقتی دو تا لایه از همون سلول خونده شدن، با اسم سلول وصلشون کن. وقتی از سلول‌های مختلفن، جفتشون فقط یه حدسه.

<img src="figures/cell-layers-fa.svg" style="width:62.0%" alt="شش چیزی که از یه سلول می‌شه خوند" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
open DNA: CD4 seen in 20% of the cells, at most 2 in one
RNA: CD4 seen in 37% of the cells, at most 3 in one
protein: CD4 seen in 100% of the cells, at most 157 in one
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-every-layer)

## کدوم لایه جواب چی رو می‌ده؟

| لایه و روش | سوالش | حواست باشه |
|----|----|----|
| RNA `scRNA-seq`, `snRNA-seq` | سلول الان چی سفارش داده؟ | سوپ، دابلت، ژن‌های ندیده |
| DNA باز `scATAC-seq` | دست به کدوم کلیدها می‌رسه؟ | تقریبا همش صفره |
| نشونه‌های DNA `snmC-seq`, `scCUT&Tag` | چی ساکته و چی آماده؟ | سلول کم، قیمت بالا |
| پروتئین سطح `CITE-seq` | بیرون چی نشون می‌ده؟ | آنتی‌بادی‌ای که همه‌جا می‌چسبه |
| همه پروتئین‌ها `SCoPE-MS` | اون تو کی کار می‌کنه؟ | وزن می‌شه، کپی نمی‌شه، پس کم دیده می‌شه |
| گیرنده‌ها `scTCR-seq`, `scBCR-seq` | کدوم سلول‌ها یه خانواده‌ان؟ | خیلی وقت‌ها فقط یکی از دو زنجیره |
| متابولیت‌ها `MALDI` | چی می‌سوزونه؟ | توی چند ثانیه عوض می‌شن |
| یه هل `Perturb-seq` | چی نتیجه چیه؟ | هل به این سلول رسید؟ |
| جا روش‌های فضایی | همسایه‌هاش کی‌ان؟ | مرز سلول‌ها |

خیلی از کیت‌ها دو تا لایه رو با هم از یه سلول می‌خونن، بیشتر وقت‌ها RNA با DNA باز، یا RNA با پروتئین. [هائو و همکارانش](https://doi.org/10.1016/j.cell.2021.04.048) نشون می‌دن چطور هر دو با هم تصمیم می‌گیرن کی همسایه کیه. با [Perturb-seq](https://doi.org/10.1016/j.cell.2016.11.038) فقط تماشا نمی‌کنی: توی هر سلول یه ژن رو خاموش می‌کنی و می‌بینی چی می‌شه. جا، [درس خودش](https://arashabadi.github.io/patoq/fa/spatial-omics.html) رو داره.

## لپ‌تاپ من کافیه؟

همه اول همین رو می‌پرسن، پس بیا حسابش کنیم. از هر بیست تا عدد جدول، نوزده تاش صفره. یه قالب خوب فقط بقیه رو می‌نویسه. اون‌وقت صد هزار سلول حدود ۱٫۲ گیگابایت می‌خواد. اگه همه صفرها رو هم بنویسی می‌شه ۲۴ گیگ، و کامپیوتر وایمیسه.

پس ۸ گیگ رم برای یادگیری خوبه و ۱۶ گیگ برای خیلی از مطالعه‌های واقعی. سه تا چهار برابر اندازه جدول جا خالی نگه دار، چون هر قدم کپی می‌سازه. چیزی که رم رو پر می‌کنه یه خط بی‌دقته، مثل مقیاس کردن همه ژن‌ها به‌جای ۲۰۰۰ تا ژن متغیرتر. برای یه اطلس سرور بگیر، یا برای نگاه اول [کولب](https://arashabadi.github.io/patoq/fa/colab.html).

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
   10,000 cells: 0.1 GB, or 2 GB with every zero written out
  100,000 cells: 1.2 GB, or 24 GB with every zero written out
1,000,000 cells: 12.0 GB, or 240 GB with every zero written out
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-will-my-laptop-do)

## هر ایستگاه، کدوم ابزار؟

| ایستگاه | Python | R |
|----|----|----|
| از خوانش تا شمارش | `STARsolo`, `kb-python`, `alevin-fry` | همون‌ها |
| راه معمول | [`Scanpy`](https://scanpy.readthedocs.io/) | [`Seurat`](https://satijalab.org/seurat/), [`scran`](https://bioconductor.org/packages/scran) |
| سوپ | `CellBender` | `SoupX`, `DropletUtils` |
| دابلت | `Scrublet` | [`scDblFinder`](https://bioconductor.org/packages/scDblFinder) |
| چند روز یا چند مطالعه | [`scvi-tools`](https://scvi-tools.org/), `harmonypy` | `harmony`, `Seurat` |
| اسم گذاشتن | [`CellTypist`](https://www.celltypist.org/) | [`SingleR`](https://bioconductor.org/packages/SingleR), `Azimuth` |
| کدوم ژن‌ها عوض شدن | `PyDESeq2`, `decoupler` | `DESeq2`, `edgeR`, `muscat` |
| سلول بیشتر یا کمتر | [`pertpy`](https://pertpy.readthedocs.io/) (`scCODA`) | [`miloR`](https://bioconductor.org/packages/miloR), `sccomp` |
| راه و جهت | `scVelo`, [`CellRank`](https://cellrank.readthedocs.io/) | `slingshot`, `monocle3` |
| کی با کی حرف می‌زنه | [`LIANA+`](https://liana-py.readthedocs.io/), `CellPhoneDB` | `CellChat`, `nichenetr` |
| کی دستور می‌ده | `pySCENIC`, `SCENIC+` | `SCENIC` |
| DNA باز | `SnapATAC2` | `Signac`, `ArchR` |
| چند لایه | [`muon`](https://muon.readthedocs.io/), `MOFA+` | `Seurat`, `MOFA2` |
| گیرنده‌ها | [`scirpy`](https://scirpy.scverse.org/) | `scRepertoire` |
| سلول خیلی زیاد | [`rapids-singlecell`](https://rapids-singlecell.readthedocs.io/) (GPU) | `BPCells` |

ابزار جمع نکن. یه راه رو خوب یاد بگیر، به زبونی که گروهت حرف می‌زنه. سه تا کتاب آزاد همراهت میان: [Single-cell best practices](https://www.sc-best-practices.org/) با پایتون، [OSCA](https://bioconductor.org/books/release/OSCA/) با R و بایوکانداکتور، و [دوره هاروارد](https://hbctraining.github.io/Intro-to-scRNAseq/) با Seurat. برای اولین داده یه چیز کوچیک و معروف بردار، مثل ۳۰۰۰ تا سلول خون که توی آموزش Scanpy و Seurat هست. بعدش یه مقاله با داده باز انتخاب کن، یه شکلش رو تکرار کن و مقایسه کن. داده‌ها توی [GEO](https://www.ncbi.nlm.nih.gov/geo/) و [CELLxGENE](https://cellxgene.cziscience.com/) هستن.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **ده برابر سلول بریز: برای هر قطره ۱٫۰ به‌جای ۰٫۱.**

  ``` default
  - loads = [0.05, 0.1, 0.3]
  + loads = [0.05, 0.1, 1.0]
  ```

  حالا فقط ۳۷ درصد قطره‌ها خالین، ولی ۴۱٫۸ درصد قطره‌های پر دو تا یا بیشتر سلول دارن.

  «سلول بیشتر با همون قیمت» یه پیشنهاده با هزینه پنهون. قبل از قبول کردن، نرخ دابلت رو بپرس.

- **بذار سلول‌های در حال مرگ کمتر عجیب باشن: ۳۸ تا ۴۶ درصد به‌جای ۵۸ تا ۷۰.**

  ``` default
  - dying = np.array([58, 61, 63, 66, 70])
  + dying = np.array([38, 40, 42, 44, 46])
  ```

  حد دیگه هیچ‌کدوم رو پیدا نمی‌کنه. بین سلول‌های سالم قلب قایم شدن.

  هیچ حدی کامل نیست. وقتی هوش مصنوعی یه حد توی اسکریپتت می‌نویسه، بپرس کدوم سلول‌ها رو هیچ‌وقت نمی‌گیره، و نشونه‌های دیگه رو هم ببین، مثل ژن خیلی کم.

- **بذار هر دو روز یه ترکیب بیاد: ۱۶۰ تا T و ۴۰ تا B.**

  ``` default
  - tuesday = np.repeat(["T", "B"], [40, 160])
  + tuesday = np.repeat(["T", "B"], [160, 40])
  ```

  حالا تعمیر سریع هم کار می‌کنه: سلول‌های T دو روز حدود صفر فرق دارن.

  اصلاح ساده وقتی خوبه که ترکیب روزها یکی باشه. پس قبل از اینکه تو یا هوش مصنوعی روشی رو انتخاب کنین، ببین هر روز کی اومده.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`2-single-cell/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/2-single-cell/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4، SciPy 1.16، scikit-learn 1.7.

## خودت امتحان کن

یه مقاله بردار که از UMAP اش خوشت میاد. چهار تا عدد پیدا کن: چند نفر آدم، چند تا سلول دور ریخته شده، حد میتوکندری چی بوده و چند تا دابلت برداشتن. بعد یه جمله از متن رو انتخاب کن که درست بودنش به یه فاصله روی نقشه بستگی داره. بدون نقشه هم سر پا می‌مونه؟

## منبع رو بخون

- [Best practices for single-cell analysis across modalities](https://doi.org/10.1038/s41576-023-00586-w)

  Heumos and others. Nature Reviews Genetics, 2023

  اگه فقط یکی می‌خونی، همین: هر قدم، با دلیل.

- [Highly Parallel Genome-wide Expression Profiling of Individual Cells Using Nanoliter Droplets](https://doi.org/10.1016/j.cell.2015.05.002)

  Macosko and others. Cell, 2015

  Drop-seq. یکی از مقاله‌هایی که سلول رو انداخت توی قطره.

- [Massively parallel digital transcriptional profiling of single cells](https://doi.org/10.1038/ncomms14049)

  Zheng and others. Nature Communications, 2017

  نسخه اول دستگاهی که امروز بیشتر آزمایشگاه‌ها دارن.

- [The specious art of single-cell genomics](https://doi.org/10.1371/journal.pcbi.1011288)

  Chari and Pachter. PLoS Computational Biology, 2023

  چرا نقشه‌های تخت گمراه می‌کنن. همه باهاش موافق نیستن، و همین خوندنیش می‌کنه.

- [RNA velocity of single cells](https://doi.org/10.1038/s41586-018-0414-6)

  La Manno and others. Nature, 2018

  فلش‌ها از کجا اومدن.

- [Over 1000 tools reveal trends in the single-cell RNA-seq analysis landscape](https://doi.org/10.1186/s13059-021-02519-4)

  Zappia and Theis. Genome Biology, 2021

  برای شبی که حس می‌کنی باید همه ابزارها رو بلد باشی.
