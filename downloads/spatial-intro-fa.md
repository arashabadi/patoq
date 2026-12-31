---
title: "زیست‌شناسی فضایی"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/spatial-intro.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/spatial-intro.html>

# می‌دونی کی توی اتاقه. می‌دونی کی کجا نشسته؟

زیست‌شناسی فضایی هر دو سوال رو با هم می‌پرسه. این صفحه در ورودیه و تا بخش آخرش خبری از کد نیست.

## نقشه‌ای که قبلا دور می‌ریختیم.

این تکه بافت رو ببین. نارنجی‌ها دور هم جمع شدن و طلایی‌ها دورشون حلقه زدن. همون اول دیدیش، نه؟

> **میرزا: سالاد رو بریزی توی مخلوط‌کن، هنوز می‌دونی چند تا گوجه داشت.**
>
> ولی کی کنار خیار بود؟ دیگه هیچ‌کس نمی‌دونه. قبل از زدن دکمه، بشقاب رو نگاه کن.

برای [توالی‌یابی تک‌سلولی](https://arashabadi.github.io/patoq/fa/single-cell.html) اول بافت رو از هم باز می‌کنیم. هنوز می‌دونم از هر نوع چند تا سلول داشتیم. ولی کی کنار کی بود؟ اون دیگه رفت.

روش‌های فضایی ژن‌ها رو وقتی اندازه می‌گیرن که سلول‌ها هنوز سر جاشونن.

جدا کردن بافت فقط نقشه رو از بین نمی‌بره. آنزیم و گرما توی چند دقیقه ژن‌های استرس رو روشن می‌کنن و سلول‌های حساس، مثل نورون و سلول چربی، خیلی وقت‌ها زنده نمی‌مونن. پس فهرست سلول‌هات هم بی‌آدرسه، هم یه کم کجه. خیلی از مطالعه‌ها حالا هر دو رو انجام می‌دن: تک‌سلول برای عمق، و یه برش از همون بافت برای جا.

> **میرزا: فهرست مهمون‌ها می‌گه کی اومده عروسی. فقط نقشه میزها می‌گه کی کنار کی نشسته.**
>
> بافت رو که از هم جدا کنی، فهرست می‌مونه و نقشه از دست می‌ره. روش‌های فضایی هر دو رو نگه می‌دارن.

<img src="figures/dissolve-fa.svg" style="width:62.0%" alt="بافتی که به سلول‌های جدا تبدیل می‌شه" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
together  orange cells: 9  orange neighbours of orange: 67%
mixed     orange cells: 9  orange neighbours of orange: 39%
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-why-space)

## هر اندازه‌گیری چقدر کوچیکه؟

یه کف کاشی‌کاری رو تصور کن. از دور فقط رنگ کلیش رو می‌بینی. اینجا هر خونه برای همه چیزهای توش فقط یه جواب می‌ده. هر نقطه توی [ویزیوم (Visium)](https://www.10xgenomics.com/platforms/visium)، یکی از روش‌های معروف، حدود ۵۵ میکرون عرض داره. پس چند سلول توش شریکن.

حسابش کن. یه نقطه گرد با قطر ۵۵ میکرومتر حدود ۲۴۰۰ میکرومتر مربعه. سلولی با قطر ۱۰ میکرومتر حدود ۸۰ تاست. توی یه بافت خیلی فشرده تا سی سلول زیر یه نقطه جا می‌شه؛ توی عمل معمولا بین یک تا ده تاست، چون بافت فاصله داره و برش از وسط خیلی از سلول‌ها رد می‌شه. مرکز نقطه‌ها هم ۱۰۰ میکرومتر از هم دورن، پس فضای بینشون اصلا اندازه گرفته نمی‌شه.

> **میرزا: از هواپیما یه زمین سبز می‌بینی. از لب پرچین می‌بینی نصفش نعناست.**
>
> بیا پایین‌تر، ولی نه زیادی: دماغت که به یه برگ بچسبه، زمین رو گم می‌کنی.

خونه‌ها رو تا حدود ۱۰ میکرون کوچیک کردم. حالا توی بیشترشون یه سلول یا تکه‌ای از یه سلوله. گروه پنهون پیدا شد.

> **میرزا: از هواپیما جنگل رو می‌بینی، از روی زمین برگ‌ها رو. یه جایی این وسط درخت‌ها رو.**
>
> خیلی دور باشی همه‌چیز قاطی می‌شه. خیلی نزدیک باشی باید تکه‌ها رو دوباره به هم بچسبونی. ارتفاعی رو انتخاب کن که به سوالت بخوره.

باز هم کوچیک‌تر. حالا یه سلول چند خونه رو می‌گیره. جزئیات بیشتر شد، ولی یه کار تازه هم اضافه شد: کدوم خونه‌ها مال یه سلولن؟

خونه کوچیک یه هزینه داره: هر کدوم مولکول کمی می‌گیره و بیشترش صفره. مولکول‌ها هم قبل از گیر افتادن یه کم جابه‌جا می‌شن و بعضی‌هاشون توی خونه همسایه می‌افتن. برای همین خونه‌ها رو دوباره با هم جمع می‌کنن، یا توی بلوک‌های هم‌اندازه یا روی مرزی که برای سلول کشیده شده. دقتی که روی جعبه دستگاه نوشته با دقت جواب تو یکی نیست.

<img src="figures/zoom-fa.svg" style="width:62.0%" alt="یه بافت، از پشت خونه‌های بزرگ‌تر و کوچیک‌تر" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
spot 2376 µm², cell 79 µm², at most about 30 cells under a spot
squares of 100 µm:  75.0 cells in each, the rare kind fills at most 2% of one
squares of  50 µm:  18.8 cells in each, the rare kind fills at most 8% of one
squares of  10 µm:   1.4 cells in each, the rare kind fills at most 100% of one
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-resolution)

## دو خانواده از روش‌ها

**آدرس رو بخون.** روی لام پر از آدرس‌های خیلی کوچیکه. آران‌ای (RNA) به نزدیک‌ترین آدرس می‌چسبه و دستگاه توالی‌یاب هر دو رو می‌خونه. تقریبا همه ژن‌ها رو می‌بینی، ولی توی هر خونه ممکنه هیچ سلولی نباشه، یکی باشه یا چند تا. [ویزیوم](https://www.10xgenomics.com/platforms/visium) و اسلاید سک (Slide-seq) این‌جورین.

**عکس بگیر.** یه فهرست ژن انتخاب می‌کنی و میکروسکوپ مولکول‌هاشون رو یکی‌یکی پیدا می‌کنه. داخل سلول رو هم می‌بینی، ولی فقط چیزهایی رو که توی فهرستت بودن. [زنیوم (Xenium)](https://www.10xgenomics.com/platforms/xenium) و مرفیش (MERFISH) این‌جورین.

هیچ‌کدوم بهتر از اون یکی نیست. اگه هنوز نمی‌دونی کدوم ژن‌ها مهمن، از دید باز شروع کن. اگه می‌دونی و جای دقیق برات مهم‌تره، نزدیک شو. از پروتئین‌ها هم می‌شه عکس گرفت، مثلا با [کامت (COMET)](https://lunaphore.com/products/comet/).

عکس چطور اسم ژن رو می‌فهمه؟ هر مولکول چند دور روشن و شسته می‌شه و هر ژن الگوی روشن و خاموش خودش رو توی این دورها داره، یه بارکد در زمان. با ۱۶ دور و کدهایی که با دقت از هم فاصله دارن، می‌شه چند صد تا چند هزار ژن رو از هم جدا کرد و حتی یه چشمک اشتباه رو هم شناخت. محدودیتش شلوغیه: وقتی مولکول‌های زیادی یه جا روشن بشن، نقطه‌هاشون توی هم می‌ره.

## یه سلول، سه پرونده.

داده فضایی سه چیز رو کنار هم نگه می‌داره: عکس، جدول شمارش و مختصات. شماره سلول این‌ها رو به هم وصل می‌کنه، مثل شماره دانشجویی روی برگه امتحان، عکس و نقشه صندلی‌ها.

بیشتر دردسرها از دو دستگاه مختصات میاد. عکس با پیکسل می‌شمره، معمولا از گوشه بالا چپ و y رو به پایین. زیست‌شناسی با میکرومتره و خیلی وقت‌ها y رو به بالا. عددی به اسم اندازه پیکسل این دو رو به هم وصل می‌کنه، مثلا ۰٫۵ میکرومتر برای هر پیکسل. واحد رو توی اسم ستون بنویس، `x_um` یا `x_px`، نصف اشتباه‌های معروف از بین می‌ره.

> **میرزا: یه عکس از بالای صفحه می‌شمره و یه نقشه از پایین. بذاریشون روی هم، همه سر و ته می‌ایستن.**
>
> قبل از تحلیل بزرگ، سه نفر آشنا رو توی عکس، توی فهرست و روی نقشه پیدا کن. اگه جور دراومدن، برو جلو.

پس قبل از هر تحلیل باکلاسی، چند تا سلول برمی‌دارم و دستی توی هر سه دنبالشون می‌کنم. اگه شماره‌ها جابه‌جا شده باشن، هیچ خطایی نمی‌بینی. فقط یه نقشه قشنگ و اشتباه تحویل می‌گیری.

توی پایتون، [AnnData](https://anndata.readthedocs.io/) جدول رو نگه می‌داره و [SpatialData](https://spatialdata.scverse.org/) همه رو کنار هم.

<img src="figures/linked-fa.svg" style="width:62.0%" alt="یه سلول توی عکس، جدول و نقشه" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
cell 1: {'CD3E': 7, 'MS4A1': 0}  picture (4.75, 4.0)  table (4.75, 4.0)  miss 0.00 µm
cell 2: {'CD3E': 0, 'MS4A1': 9}  picture (10.75, 12.25)  table (10.75, 12.25)  miss 0.00 µm
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-three-records)

## از عکس تا سلول

قبل از شمردن یه سلول، باید یکی مرزش رو بکشه. به این کار می‌گن تفکیک سلول‌ها (Segmentation). مدلی مثل [سل‌پوز (Cellpose)](https://www.cellpose.org/) مرزها رو می‌کشه، ولی قبل و بعدش آدم‌ها تصمیم می‌گیرن. دو تا از این تصمیم‌ها رو ببین که بی‌سروصدا جواب رو عوض می‌کنن.

## به چی می‌گیم تاریک؟

گوشیت هم این کار رو می‌کنه: کل عکس رو می‌بینه و تصمیم می‌گیره چی سیاه باشه و چی سفید. ما هم قبل از اینکه مدل بافت رو ببینه همین کار رو می‌کنیم.

> **میرزا: گوشیت از گربه سفید توی برف عکس می‌گیره و گربه خاکستری می‌شه.**
>
> گربه عوض نشده. گوشی اون همه برف رو دیده. شیشه خالی همون برفه.

حالا شیشه خالی بیشتری توی عکس بیار. سلول‌ها همونن، ولی یه ردیفشون فرق کرد. و مدل همون ردیف رو می‌بینه.

پس بنویس مقیاس رو از روی کدوم پیکسل‌ها گرفتی. تازه اون‌وقت می‌شه دو تا لام رو مقایسه کرد.

یه انتخاب رایج اینه که صدک اول پیکسل‌ها سیاه و صدک نودونهم سفید بشه. اگه نصف عکس شیشه خالی باشه، این صدک‌ها دارن شیشه رو توصیف می‌کنن، نه بافت رو. فقط روی بافت حسابشون کن، یا برای همه لام‌های مطالعه یه مقیاس ثابت بذار. عکس خام رو هم نگه دار. عکس کشیده‌شده برای چشم و مدله، نه برای اندازه گرفتن مقدار پروتئین.

<img src="figures/scale-fa.svg" style="width:62.0%" alt="شیشه خالی، روشنی سلول‌ها رو عوض می‌کنه" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
tissue only:        0.51
with a lot of glass: 0.7
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-intensity-scale)

## سلولی که لب مرزه.

یه لام کامل برای یه بار زیادی بزرگه، پس کاشی‌کاشیش می‌کنیم. هر کاشی یه‌کم اون‌طرف مرزش رو هم می‌بینه، وگرنه سلول رو نصفه می‌دید. ولی حالا دو تا کاشی یه سلول رو می‌بینن.

هر کاشی چقدر باید اون طرف لبه‌اش رو ببینه؟ دست‌کم به اندازه پهنای بزرگ‌ترین سلول، و بهتره یه کم بیشتر، چون مدل از اطراف سلول هم استفاده می‌کنه. برای سلول ۲۰ میکرومتری و پیکسل ۰٫۵، می‌شه حداقل ۴۰ پیکسل؛ معمولا ۶۰ تا ۱۰۰ می‌گیرن. بعدش یه بررسی سریع: تراکم سلول‌ها رو در طول لام بکش. اگه نواری دیدی که به اندازه کاشی تکرار می‌شه، درزه، نه زیست‌شناسی.

> **میرزا: توی دو تا عکس گوسفند می‌شمری و یکی درست لب عکس وایساده.**
>
> یا دو بار شمرده می‌شه یا هیچ‌بار. قانون من: گوسفند مال عکسیه که وسطش اون‌توئه.

یه قانون لازم داریم. مال من ساده‌ست: مرکز سلول توی هر کاشی بود، سلول مال همونه. بعضی ابزارها هم دو تا مرز رو یکی می‌کنن. هر دو خوبه، به شرطی که بدونی از کدوم استفاده کردی و لب مرزها رو نگاه کنی.

<img src="figures/seam-fa.svg" style="width:62.0%" alt="سلولی روی مرز دو کاشی" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
real cells: 11
seen by all tiles together: 17
after the rule: 11
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-tile-borders)

## قبل از اینکه دستگاه رو رزرو کنی

چهار تا سوال که جوابشون روی کاغذ خیلی ارزون‌تره تا روی لام:

1.  **چند تا حیوون یا آدم؟** ده هزار سلول از یه موش هنوز [یه موشه](https://arashabadi.github.io/patoq/fa/spatial-python.html#cells-or-animals). دو تا برش از یه بلوک هم دو تا حیوون نیست.
2.  **کدوم لام کی اجرا می‌شه؟** اگه همه بیمارها دوشنبه باشن و همه سالم‌ها جمعه، فرق روزها رو اندازه گرفتی.
3.  **برش از کجا گرفته شده؟** بالا و وسط یه اندام می‌تونن شبیه دو تا بیماری مختلف باشن.
4.  **چی نظرت رو عوض می‌کنه؟** قبل از دیدن عکس، مقایسه و فاصله رو بنویس. عکس قشنگ زود آدم رو قانع می‌کنه.

## اولین سوال فضاییت با پایتون

نزدیک هر سلول تی (T) چند تا سلول بی (B) هست؟ برای فهمیدن کل ایده پنج تا سلول کافیه. اول کد رو بخون و حدس بزن چه دو خطی چاپ می‌شه.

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

### ببین چی چاپ می‌کنه

``` text
10 µm: [1 1]
30 µm: [2 1]
```

سلول‌ها همون، فاصله یکی دیگه، جواب هم یکی دیگه. برای همین صفحه بعد با [انتخاب فاصله](https://arashabadi.github.io/patoq/fa/spatial-python.html#lab) شروع می‌شه.

با داده واقعی لازم نیست این رو دستی بنویسی. [اسکوییدپای (Squidpy)](https://squidpy.scverse.org/) همسایه‌های یه میلیون سلول رو هم پیدا می‌کنه. ولی حالا می‌دونی ازش چی بخوای.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
10 µm: [1 1]
30 µm: [2 1]
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-first-python)

## این راه به کجا می‌ره

داریم اینجا یه دوره کامل با پایتون برای زیست‌شناس‌ها می‌سازیم. سه صفحه‌اش آماده‌ست و بقیه یکی‌یکی میان:

- **آماده.** نقشه (همین صفحه) و [توی بافت](https://arashabadi.github.io/patoq/fa/spatial-python.html): فاصله، مرزها، برش‌ها و تکرار. بعد [هر لایه سر جاش](https://arashabadi.github.io/patoq/fa/spatial-omics.html): پروتئین‌ها، قندها، کیفیت، الگوها، ناحیه‌ها و ابزارها.
- **بعدی.** یه داده واقعی و عمومی، از فایل تا شکل.
- **بعدتر.** جدا کردن سلول‌های یه نقطه، بافت کامل سه‌بعدی، و مقایسه چند نمونه.

لازم نیست منتظر ما بمونی. [اوستا (OSTA)](https://lmweber.org/OSTA/) کل موضوع رو با آر (R) یاد می‌ده و [Single-cell best practices](https://www.sc-best-practices.org/spatial/introduction) فصل‌های فضایی با پایتون داره. هر دو رایگانن.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **دور هر سلول T به‌جای ۳۰، ۶۰ میکرومتر رو نگاه کن.**

  ``` default
  - (10, 30)
  + (10, 60)
  ```

  سلول T دوم هم حالا دو همسایه B داره، مثل اولی. فرقشون از بین رفت.

  فاصله رو تو انتخاب کردی، پس جواب رو هم تو انتخاب کردی. بگو چند گذاشتی و چرا.

- **فقط ۱۰۰ پیکسل شیشه توی عکس بذار.**

  ``` default
  - 40_000)
  + 100)
  ```

  میانگین بافت می‌شه ۰٫۶۱ به‌جای ۰٫۷۰. به یه سلول هم دست نزدیم.

  اسلایدی که شیشه خالی بیشتری داره، سلول‌هاش روشن‌تر دیده می‌شن. قبل از مقایسه دو اسلاید ببین مقیاس رو چی تعیین کرده.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`3-spatial-intro/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/3-spatial-intro/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4.

## خودت امتحان کن

یه شکل فضایی از مقاله‌ای که دوست داری بردار. سه چیز رو پیدا کن: عرض هر اندازه‌گیری چقدره، چند تا حیوون یا آدم پشتشه و مرز سلول‌ها رو کی کشیده. کدوم سخت‌تر پیدا شد؟

## منبع رو بخون

- [Orchestrating Spatial Transcriptomics Analysis with Bioconductor](https://doi.org/10.1101/2025.11.20.688607)

  Crowell and others. bioRxiv, 2025 (preprint)

  کتاب OSTA در قالب مقاله. ترتیبش توی چیدن این بخش کمکمون کرد.

- [Best practices for single-cell analysis across modalities](https://doi.org/10.1038/s41576-023-00586-w)

  Heumos and others. Nature Reviews Genetics, 2023

  آدم‌های باتجربه توی هر قدم چی کار می‌کنن و چرا.

- [Visualization and analysis of gene expression in tissue sections by spatial transcriptomics](https://doi.org/10.1126/science.aaf2403)

  Ståhl and others. Science, 2016

  مقاله‌ای که شمارش ژن‌ها رو برگردوند سر جاشون روی بافت.

## این درس از کجا اومده

نگاه کردیم دو تا کتاب آزاد موضوع رو به چه ترتیبی می‌گن: [OSTA](https://lmweber.org/OSTA/) با مجوز CC BY 4.0 و [Single-cell best practices](https://www.sc-best-practices.org/) با مجوز Apache 2.0. متن، شکل‌ها، داده‌های ساختگی و کد این صفحه کار خودمونه. نویسنده‌های اون کتاب‌ها این صفحه رو بررسی یا تایید نکردن.
