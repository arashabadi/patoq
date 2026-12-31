---
title: "هر لایه سر جاش"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/spatial-omics.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/spatial-omics.html>

# یه بافت نقشه‌های زیادی داره. کدومش رو لازم داری؟

RNA، پروتئین، قند و چربی، DNA باز: امروز همشون رو می‌شه سر جاشون اندازه گرفت. این صفحه راه رو از عکس تا جواب می‌ره و ترتیبش رو از کتاب رایگان [OSTA](https://bioconductor.org/books/release/OSTA/) گرفته. اگه موضوع برات تازه‌ست، از [کی کجا نشسته](https://arashabadi.github.io/patoq/fa/spatial-intro.html) شروع کن.

## کدوم نقشه، جواب کدوم سوال؟

یه شهر نقشه خیابون داره، نقشه مترو، و نقشه قیمت اجاره‌ها. هیچ‌کدوم «نقشه واقعی» نیست. اونی رو برمی‌داری که به سوالت می‌خوره. بافت هم همینه.

| لایه و روش | به چه درد می‌خوره | هزینه‌اش |
|----|----|----|
| RNA با توالی‌یاب `Visium`, `Visium HD`, `Slide-seq`, `Stereo-seq` | تقریبا همه ژن‌ها، وقتی نمی‌دونی دنبال چی بگردی | نقطه یا خونه، سلول نیست |
| RNA با میکروسکوپ `Xenium`, `CosMx`, `MERSCOPE` | تک‌تک مولکول‌ها توی سلول | فقط ژن‌های فهرستت |
| پروتئین با نور `COMET`, `PhenoCycler` (CODEX), `CyCIF` | سلول کیه و چی کار می‌کنه | هر آنتی‌بادی باید امتحان بشه |
| پروتئین با فلز `IMC`, `MIBI` | حدود ۴۰ تا با هم، بدون درخشش اضافی | ناحیه کوچیک، و کند |
| پروتئین با وزن کردن [`Deep Visual Proteomics`](https://doi.org/10.1038/s41587-022-01302-5), [`openDVP`](https://doi.org/10.1038/s41592-026-03262-z) | هزارها پروتئین بدون آنتی‌بادی | سلول‌ها رو باید یکی‌یکی برید |
| متابولیت و چربی `MALDI`, `DESI` | بافت چی می‌سوزونه و چی می‌سازه | وزن، هنوز اسم نیست |
| DNA باز [`spatial-ATAC-seq`](https://doi.org/10.1038/s41586-022-05094-1) | کدوم کلیدها بازن، و کجا | توی هر خونه تکه‌های خیلی کم |
| دو لایه روی یه برش [`spatial CITE-seq`](https://doi.org/10.1038/s41587-023-01676-0), `DBiT-seq` | RNA و پروتئین چقدر با هم می‌خونن | هر لایه یه کم ضعیف‌تره |

سه تا کلمه تصمیم می‌گیرن: چند تا چیز (plex)، چقدر ریز (resolution)، و چند تا از مولکول‌های واقعی پیدا می‌شن (sensitivity). هیچ دستگاهی توی هر سه برنده نیست، و بروشورها از همونی حرف می‌زنن که توش برنده‌ان. [یه مقایسه روی همون تومورها](https://doi.org/10.1038/s41467-025-63414-1) از سه تا بروشور بیشتر می‌ارزه.

## کلمه‌ای از نور.

میکروسکوپی که فقط چند تا رنگ بلده، چطور هزار تا ژن رو از هم جدا می‌کنه؟ مثل فانوس دریایی: نه با رنگ، با ریتم. از لام بارها عکس می‌گیرن و توی هر دور، هر مولکول یا روشنه یا خاموش.

> **میرزا: پشت تلفن خش‌دار می‌گی «ب مثل بابا». یه خش هم بیفته، طرف می‌فهمه.**
>
> کلمه ژن‌ها هم به همین دلیل بلنده. و blank اسمیه که هیچ‌کس نداره.

کلمه‌ها رو دور از هم انتخاب می‌کنن، تا با یه نور اشتباه هم به ژن درست برسیم. توی کتاب کوچیک ما هر دو تا کلمه توی چهار دور فرق دارن. یه اشتباه تعمیر می‌شه. دو تا اشتباه، دیگه هیچ‌کس نمی‌دونه، پس اون نقطه می‌ره کنار.

بعضی کلمه‌ها مال هیچ ژنی نیستن. اگه «پیدا» بشن، داری اشتباه‌های خودت رو می‌شمری، و این عالیه: حالا می‌دونی چند تان. [پروب‌های منفی](https://bioconductor.org/books/release/OSTA/pages/img-introduction.html) همین کار رو برای چسبیدن الکی می‌کنن. ژنی که واضح بالاتر از این کنترل‌ها نباشه اندازه گرفته نشده، هر چی هم جدول بگه.

<img src="figures/tissue-code-fa.svg" style="width:62.0%" alt="پنج نقطه توی هشت دور روشنایی" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
11110000 -> CD3E
11010000 -> CD3E
10101011 -> LYZ
11000000 -> thrown away
00111100 -> blank
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-a-code-of-light)

## چهل پروتئین، یه برش.

پروتئین رو آنتی‌بادی‌ای پیدا می‌کنه که یه رنگ با خودش داره. ولی دوربین هر بار فقط چند تا رنگ رو از هم جدا می‌کنه. پس دستگاه‌هایی مثل [COMET](https://doi.org/10.1038/s41598-023-43435-w) نوبتی کار می‌کنن: دو تا پروتئین رو رنگ کن، عکس بگیر، آنتی‌بادی‌ها رو بشور، دو تای بعدی. بیست نوبت می‌شه چهل تا پروتئین، همه روی همون سلول‌ها.

خود بافت هم می‌درخشه، از همه بیشتر گلبول قرمز و کلاژن و سلول‌های پیر و چرب. توی عکس خام، گلبول قرمز انگار CD3 داره.

> **میرزا: پیرهن سفید زیر چراغ آبی مهمونی، آبی دیده می‌شه. اول توی اتاق خالی نگاهش کن.**
>
> عکس قبل از آنتی‌بادی همون اتاق خالیه. نور چراغ رو کم کن، نه پیرهن رو.

واسه همین اولین عکس بدون هیچ آنتی‌بادی گرفته می‌شه. با زمان نوردهی هم‌اندازه‌اش کن و کمش کن. بیشتر بکشی، زیادی برداشتی: چاله‌های سیاه درست می‌شن، و چاله هم به اندازه درخشش غلطه.

بعد با چشم خودت نگاه کن، پروتئین به پروتئین. رنگ همون‌جاییه که زیست‌شناسی می‌گه؟ CD3 روی پوست سلول و FOXP3 توی هسته؟ عکس نوبت قبل واقعا خاموش شده بود؟ بافت جابه‌جا یا تا شده؟ رنگی که خراب بشه خطا نمی‌ده، عکس می‌ده! آماده کردن بافت به اندازه خود دستگاه مهمه: [امتحان ۲۴ دستور با ۲۷ تا نشونه](https://doi.org/10.1038/s41592-026-03317-1) برنده‌های روشنی داشت، پس برای همه نمونه‌های یه مطالعه یه دستور رو به کار ببر. [این راهنمای تحلیل](https://doi.org/10.1038/s41596-023-00881-0) و [MCMICRO](https://doi.org/10.1038/s41592-021-01308-y) همه قدم‌ها رو نشون می‌دن.

<img src="figures/tissue-glow-fa.svg" style="width:62.0%" alt="کم کردن درخشش خود بافت" />

**کم کردن درخشش بافت**

``` math
S = R - \frac{t_2}{t_1} \times A
```

عکس با آنتی‌بادی، منهای عکس قبلش که به همون زمان کشیده شده.

- $`R`$: چیزی که دوربین با آنتی‌بادی دید. R یعنی خام (raw).
- $`A`$: همون پیکسل توی عکس قبلی. بافت تنهایی می‌درخشید!
- $`t_1`$: عکس اول چقدر طول کشید.
- $`t_2`$: عکس دوم چقدر طول کشید. بیشتر باشه، نور بیشتری جمع می‌کنه.
- $`\frac{t_2}{t_1}`$: چند برابر بیشتر؟ درخشش رو همین‌قدر بکش.
- $`S`$: سیگنالی که مال آنتی‌بادیه.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
without the first photo: ['T cell', 'red blood cell', 'T cell']
with it: ['T cell', 'T cell']
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-forty-proteins)

## دو تا سلول توی بغل هم.

همه چیزهای بعدی به یه نقاشی بستگی داره: هر سلول کجا تموم می‌شه؟ به این می‌گن [سگمنتیشن (segmentation)](https://arashabadi.github.io/patoq/fa/spatial-intro.html#picture-to-cells). وقتی سلول‌ها جدا وایسادن راحته: هر چی به هم وصله، یه سلوله.

> **میرزا: دو نفر زیر یه پتو: از دم در یه آدم گنده به نظر میاد. دماغ‌ها رو بشمار!**
>
> نوک تپه‌ها همون دماغ‌هان. جایی که دماغی دیده نشه، هیچ برنامه‌ای خوب نمی‌شمره.

ولی توی غده لنفی گونه به گونه‌ان. اون‌وقت یه کلک قدیمی کمک می‌کنه: از هر پیکسل بپرس چقدر از تاریکی دوره. سلول‌ها می‌شن تپه، و دو تا نوک یعنی دو تا سلول.

نزدیک‌ترشون کن، تپه‌ها هم یکی می‌شن. اینجا مدل‌هایی که یه میلیون سلول دیدن بهترن: [Cellpose](https://doi.org/10.1038/s41592-020-01018-x) و شکل تازه‌اش [Cellpose-SAM](https://doi.org/10.1101/2025.04.28.651001)، [CellSAM](https://doi.org/10.1038/s41592-025-02879-w)، یا [Mesmer](https://doi.org/10.1038/s41587-021-01094-0) که با بافت آموزش دیده. اگه فقط هسته داری، دستگاه دورش یه حلقه پهن‌تر می‌کشه. توی یه سیستم رایج این حلقه ۱۵ میکرومتر بود و [حالا ۵ تاست](https://bioconductor.org/books/release/OSTA/pages/img-segmentation.html). همون لام، دو تا نسخه، دو تا نتیجه!

با RNA یه شاهد دیگه هم داری: خود مولکول‌ها. [Baysor](https://doi.org/10.1038/s41587-021-01044-w) و [Proseg](https://doi.org/10.1038/s41592-025-02697-0) دیوار رو این‌قدر جابه‌جا می‌کنن تا مولکول‌ها رو بهتر توضیح بده. هر چی استفاده می‌کنی، پنجاه تا سلول رو با دست بکش و مقایسه کن. هم‌پوشانی (IoU) می‌گه دو تا نقاشی چقدر با هم می‌خونن.

<img src="figures/tissue-hills-fa.svg" style="width:62.0%" alt="دو سلول چسبیده و تپه‌های توشون" />

**دو تا نقاشی از یه سلول چقدر با هم می‌خونن**

``` math
J = \frac{c}{a + b - c}
```

چیزی که هر دو نقاشی مشترک دارن، تقسیم بر همه چیزی که با هم پوشوندن.

- $`a`$: پیکسل‌های نقاشی برنامه.
- $`b`$: پیکسل‌های نقاشی دستی تو.
- $`c`$: پیکسل‌هایی که توی هر دو هستن.
- $`a + b - c`$: همه پیکسل‌ها با هم. مشترک‌ها دو بار شمرده شدن، پس یه بار کمشون کن.
- $`J`$: ۱ یعنی یه نقاشی، صفر یعنی اصلا هم رو ندیدن. بهش می‌گن IoU.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
connected pixels: 1 cell
hills: 2 cells
overlap with the truth: [0.98, 0.98]
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-draw-the-cell)

## وقتی دیوار نشت می‌کنه.

هیچ نقاشی‌ای کامل نیست، و توی یه برش سلول‌ها روی هم هم هستن. پس بعضی مولکول‌های یه سلول B به حساب سلول T همسایه نوشته می‌شن.

> **میرزا: همسایه شیپور می‌زنه. یکی پشت در خونه تو گوش وایمیسه و می‌نویسه: «شیپور داره».**
>
> قبل از اینکه یه صدای عجیب از خونه ساکت رو باور کنی، بپرس بغل‌دستیش کیه.

مگه چقدر بد می‌شه؟ بذار فقط ۵ درصد مولکول‌ها توی سلول اشتباه باشن. با ده تا مولکول از یه ژن توی هر سلول، حالا از هر ده تا سلول T چهار تاش ژن سلول B رو نشون می‌ده. هیچ نوع تازه‌ای به دنیا نیومده!

بدتر هم می‌شه: سلول‌های T کنار تومور حالا ژن‌های تومور رو «روشن» می‌کنن. سلول‌های T نزدیک و دور از تومور رو مقایسه کن، صد تا ژن پیدا می‌کنی که فقط مال همسایه‌هان. [میچل و همکارانش](https://doi.org/10.1038/s41588-025-02497-4) این رو روی داده واقعی نشون می‌دن.

اول نشت رو اندازه بگیر: چند تا سلول دو تا ژن دارن که هیچ‌وقت با هم زندگی نمی‌کنن؟ بعد فقط با هسته‌ها امتحان کن، که دیوار کمتر مهمه. برنامه‌هایی مثل [SPLIT](https://doi.org/10.1038/s41592-026-03089-8) و cellAdmix و [ResolVI](https://doi.org/10.1038/s41592-026-03212-9) قسمت غریبه رو برمی‌دارن، بیشتر با کمک داده تک‌سلولی. نتیجه‌ای که از هر دو راه جون سالم به در ببره، نتیجه‌ست.

<img src="figures/tissue-leak-fa.svg" style="width:62.0%" alt="سلول‌های T کنار سلول‌های B نشت‌کننده" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
1% of the molecules in the wrong cell: 9% of the T cells look like B cells too
5% of the molecules in the wrong cell: 41% of the T cells look like B cells too
20% of the molecules in the wrong cell: 86% of the T cells look like B cells too
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-when-walls-leak)

## عجیبه، یا فقط مال یه کوچه دیگه؟

توی [درس تک‌سلول](https://arashabadi.github.io/patoq/fa/single-cell.html#who-stays) اون‌هایی رو که مولکول خیلی کمی داشتن بیرون کردیم. توی بافت این کار خطرناکه، چون جاهای ساکت ممکنه سالم باشن. توی مغز، ماده سفید بدنه سلول کم داره و مولکول کم. یه حد برای کل لام پاکش می‌کنه و یه سوراخ تر و تمیز توی نقشه‌ات می‌ذاره.

> **میرزا: توی کتابخونه پچ‌پچ عادیه، توی استادیوم نشونه مریضیه!**
>
> هر نقطه رو با کوچه خودش بسنج. نقطه ساکت توی کوچه شلوغ، یه سر زدن لازم داره.

پس هر نقطه رو با همسایه‌هاش مقایسه کن. عجیب یعنی: با کوچه خودش فرق داره. [SpotSweeper](https://doi.org/10.1038/s41592-025-02713-3) این کار رو توی R و پایتون می‌کنه. چیزی رو که برمی‌داری روی بافت بکش. نقطه‌های حذف‌شده‌ای که یه شکل می‌سازن یا آناتومی‌ان، یا خراش، حباب و تاخوردگی. چشمت می‌فهمه کدومه.

عکس‌ها سوال‌های خودشون رو دارن: هر سلول چقدر بزرگه، نسبت به اندازه‌اش چند تا مولکول داره، چقدر به لبه عکس نزدیکه؟ [OSTA یه فصل درباره‌اش داره](https://bioconductor.org/books/release/OSTA/pages/img-quality-control.html)، و [یه مطالعه روی کلی داده زنیوم](https://doi.org/10.1038/s41592-025-02617-2) می‌گه کدوم قدم‌ها مهمن.

<img src="figures/tissue-limit-fa.svg" style="width:62.0%" alt="یه حد برای کل لام، یا همسایه‌ها" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
one limit for all: 41 spots thrown away
compared with the neighbours: 1 spot thrown away
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-quality-on-the-map)

## الگو هست، یا من خیال می‌کنم؟

ما توی ابر هم صورت می‌بینیم. پس الگو یه عدد لازم داره. قدیمی‌ترینش مال مورانه: یه نقطه با همسایه‌هاش یه طرف میانگینن؟ اگه تقریبا همیشه آره، عدد نزدیک ۱ می‌شه.

> **میرزا: توی کوچه‌ای که همه درها سبزن، رنگ در بعدی رو حدس می‌زنی. الگو یعنی همین.**
>
> اگه همسایه هیچی بهت نگه، الگویی نیست. اگه همیشه برعکس بگه، اون هم الگوئه!

حالا همون عددها، ولی قاطی. میانگین همونه و هر آزمونی که نقشه نداره همون جواب قبلی رو می‌ده. فقط عدد موران می‌افته نزدیک صفر. واسه همین دو تا فهرست از ژن‌های جالب داریم: اون‌هایی که اصلا تغییر می‌کنن، و اون‌هایی که با جا تغییر می‌کنن (spatially variable genes).

و صفحه شطرنج می‌شه منفی یک: هر همسایه برعکسه. این عدد به این هم بستگی داره که به کی می‌گی همسایه، پس بنویسش. خیلی از ژن‌هایی که پیدا می‌کنی فقط تکرار می‌کنن هر نوع سلول کجاست. برای بیشتر دونستن، داخل یه نوع سلول یا یه ناحیه بپرس. `nnSVG` و `Voyager` توی R این کار رو می‌کنن، `Squidpy` توی پایتون.

<img src="figures/tissue-moran-fa.svg" style="width:62.0%" alt="همون عددها: مرتب، قاطی، و شطرنجی" />

**سوال موران از همسایه‌ها**

``` math
I = \frac{n}{p} \times \frac{C}{V}
```

همسایه‌ها یه طرف میانگینن؟ و چقدر محکم، نسبت به اینکه عددها اصلا چقدر تغییر می‌کنن؟

- $`C`$: برای هر جفت همسایه: فاصله یکی از میانگین ضربدر فاصله اون یکی. همه رو جمع کن. هم‌طرف باشن مثبت می‌شه.
- $`p`$: چند تا جفت همسایه هست، هرکدوم از دو طرف شمرده شده.
- $`V`$: عددها چقدر تغییر می‌کنن: همه فاصله‌ها از میانگین، به توان دو و جمع‌زده.
- $`n`$: چند تا نقطه.
- $`I`$: نزدیک ۱: شبیه. نزدیک صفر: بی‌الگو. زیر صفر: برعکس.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
gradient: Moran's I = +0.89, mean 4.5
shuffled: Moran's I = +0.09, mean 4.5
chessboard: Moran's I = -1.00, mean 0.5
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-near-things-are-alike)

## از سلول تا کوچه.

اینجا دو تا ناحیه هست. هر دو از هر دو نوع سلول دارن، فقط با ترکیب متفاوت. هر سلول رو با نوع خودش رنگ کنی، مرز سخت دیده می‌شه.

> **میرزا: یه نفر با مایو چیزی رو ثابت نمی‌کنه. ده نفر پشت سر هم؟ نزدیک ساحلی!**
>
> اگه از خیلی‌ها بپرسی، تا شهر بعدی، ساحل دوباره گم می‌شه.

حالا از ده تا همسایه هم بپرس. مرز پیدا می‌شه، چون یه سلول فقط نوع خودش رو می‌دونه، ولی کوچه شهر رو می‌شناسه. همین یه ایده پشت بیشتر روش‌های پیدا کردن ناحیه (domain) و محله (niche) هست: [BANKSY](https://doi.org/10.1038/s41588-024-01664-3)، BayesSpace، [CellCharter](https://doi.org/10.1038/s41588-023-01588-4)، و [UTAG](https://doi.org/10.1038/s41592-022-01657-2) برای عکس پروتئین‌ها.

همسایه بیشتر نقشه رو صاف‌تر می‌کنه، و چیزهای کوچیک رو قورت می‌ده. یه لایه نازک یا یه گروه تنهای ده‌تایی توی اطرافش گم می‌شه. نه بهترین عدد داریم، نه بهترین روش برای همه بافت‌ها. دو تا اندازه رو امتحان کن، ببین کدوم ناحیه‌ها می‌مونن، و فقط وقتی اسم بذار که روی عکس H&E هم دیدیشون.

<img src="figures/tissue-street-fa.svg" style="width:62.0%" alt="دو ناحیه که با پرسیدن از همسایه‌ها پیدا می‌شن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
 0 neighbours: 75% of the cells in the right region
10 neighbours: 95% of the cells in the right region
30 neighbours: 98% of the cells in the right region
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-streets-and-cities)

## قند و چربی بارکد ندارن.

متابولیت رو نمی‌شه توالی‌یابی کرد و آنتی‌بادی هم تقریبا نداره. پس وزنش می‌کنن. توی تصویربرداری MALDI یه لایه نازک کریستال کمکی روی برش می‌کشن. لیزر نقطه به نقطه راه می‌ره، مولکول‌ها رو بلند می‌کنه و یه ترازوی خیلی دقیق وزنشون می‌کنه. هر پیکسل می‌شه یه فهرست از وزن‌ها.

> **میرزا: چمدونت ۲۳ کیلوئه. کتابه یا پنیر؟ ترازو نظری نداره!**
>
> ترازوی دقیق‌تر بعضی حدس‌ها رو رد می‌کنه. برای دوقلوهای هم‌وزن باید در چمدون رو باز کنی.

وزن هنوز اسم نیست. با یه ترازوی زمخت، قند و داروی آسم یکی‌ان. با یه دقیق، دارو می‌افته بیرون. اینکه چقدر خطا قبوله رو با قسمت در میلیون می‌گن، ppm.

و گلوکز و فروکتوز تا ابد با هم می‌مونن، چون از همون اتم‌ها ساخته شدن. پس مقاله باید بنویسه «یه هگزوز»، نه «گلوکز»، مگر اینکه یه آزمایش دوم مولکول رو تکه‌تکه کرده باشه. [METASPACE](https://doi.org/10.1038/nmeth.4072) وزن‌ها رو پیدا می‌کنه و با مولکول‌های غیرممکن امتحان می‌کنه چند وقت یه بار اشتباه می‌گه.

سه تا عادت دیگه این لایه. متابولیت‌ها توی چند ثانیه عوض می‌شن، پس بافت رو فوری یخ بزن. نقطه ضعیف شاید فقط یعنی یکی دیگه بار الکتریکی رو برداشته. و پیکسل خیلی وقت‌ها از سلول بزرگ‌تره. برای پروتئین‌ها یه ترفند بامزه هست: [بذار خود بافت باد کنه](https://doi.org/10.1038/s41586-025-09734-0)، بعد لیزر بیاد. همون پیکسل حالا ۱ تا ۵ میکرومتر رو می‌پوشونه. توی R، [Cardinal](https://doi.org/10.1038/s41592-023-02070-z) این داده‌ها رو می‌خونه. قدم‌های بعدی رو، از نرمال‌سازی تا ناحیه، خودت بلدی.

<img src="figures/tissue-mass-fa.svg" style="width:62.0%" alt="ترازویی که دقیق‌تر می‌شه" />

**ترازو چقدر خطا داره؟**

``` math
E = \frac{m - t}{t} \times 10^{6}
```

خطا نسبت به خود وزن، با شمارش میلیونیم.

- $`m`$: وزنی که دستگاه اندازه گرفت.
- $`t`$: وزنی که مولکول باید داشته باشه. t یعنی درست (true).
- $`m - t`$: چقدر فاصله داریم.
- $`10^{6}`$: یه میلیون. وگرنه عدد این‌قدر ریز می‌شد که خونده نمی‌شد.
- $`E`$: خطا به ppm. نزدیک صفر خوبه.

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
within 10 ppm: ['glucose', 'fructose', 'theophylline']
within 3 ppm: ['glucose', 'fructose']
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-weigh-the-molecules)

## سفارش، شام نیست.

حالا دو تا لایه رو بذار روی یه نقشه، RNA و پروتئین یه ژن. سلول به سلول تقریبا با هم نمی‌خونن، و خیلی‌ها نتیجه می‌گیرن RNA به درد نمی‌خوره. صبر کن! از هر سلول فقط یکی دو تا مولکول گرفتیم. عددهای کوچیک بالا و پایین می‌پرن.

> **میرزا: یه رسید رو بخون و یه بشقاب رو ببین: به هم نمی‌خورن. مال یه هفته رو بخون، می‌خورن.**
>
> اول به اندازه کافی جمع کن. بعد بپرس چی هنوز نمی‌خوره. قصه همون‌جاست.

بذار پنجاه تا سلول یه ناحیه با هم حرف بزنن، دو تا لایه خوب با هم می‌خونن. چیزی که هنوز نمی‌خونه حالا جالبه: پروتئینی که بعد از رفتن RNA اش هفته‌ها زنده می‌مونه، یا یکی که جای دیگه ساخته شده و شنا کرده تا اینجا.

بهترینش اینه که هر دو لایه از یه برش باشن. بعد از خوندن RNA، خیلی وقت‌ها می‌شه همون لام رو یه بار دیگه زیر میکروسکوپ گذاشت، و [عکس تازه مرز سلول‌ها رو هم بهتر نشون می‌ده](https://doi.org/10.1186/s13059-025-03624-4). برای دو تا برش همسایه اول باید [یکی رو روی اون یکی بذاری](https://arashabadi.github.io/patoq/fa/spatial-python.html#line-up-two-slices)، بعد ناحیه‌ها رو مقایسه کنی نه سلول‌ها رو، چون برش بعدی سلول‌های دیگه‌ای رو بریده. فقط با عکس H&E هم مدل‌ها می‌تونن ژن‌ها رو حدس بزنن. [یه آزمون از کلی مدل](https://arxiv.org/abs/2609.05956) جای خوبیه که ببینی این کار تا کجا جواب می‌ده، ژن به ژن.

<img src="figures/tissue-layers-fa.svg" style="width:62.0%" alt="RNA و پروتئین، سلول به سلول و ناحیه به ناحیه" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
cell by cell: 0.28
region by region: 0.94
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-rna-is-not-protein)

## توی عکس همسایه، توی ساختمون غریبه.

برش ضخامت داره، عکس نداره. دو تا سلول می‌تونن روی هم باشن و مثل یه زوج به نظر بیان. این رو [توی درس قبلی](https://arashabadi.github.io/patoq/fa/spatial-python.html#flat-pictures) دیدی. حالا یه عدد براش.

> **میرزا: از بالا، آقای طبقه سوم کنار خانم زیرزمین وایساده. هیچ‌وقت هم رو ندیدن!**
>
> قبل از اینکه بنویسی «در تماس»، بپرس برش چقدر کلفت بوده.

توی یه برش معمولی ۵ میکرومتری، تقریبا همه همسایه‌های توی عکس واقعی‌ان. توی ۳۰ میکرومتر بیشتر از نصفشون نیستن. پس برش کلفت عمق می‌خواد: عکس از ارتفاع‌های مختلف، وگرنه برات قصه می‌گه.

سه تا راه به بافت کامل می‌رسه. صد تا برش نازک ببر و توی کامپیوتر دوباره روی هم بچین، مثل [CODA](https://doi.org/10.1038/s41592-022-01650-9). از برش‌های کلفت توی ارتفاع‌های مختلف عکس بگیر: [پروتئین‌های تومور، توی برش‌های هشت تا ده برابر کلفت‌تر](https://doi.org/10.1038/s41592-025-02824-x)، یا [RNA توی یه بلوک بافت](https://doi.org/10.1038/s41592-025-02867-0). یا اندام رو مثل شیشه شفاف کن و با یه ورقه نور از پهلو روشنش کن: یه ریه کامل، ولی فقط با چند تا رنگ. و همیشه بنویس اندام رو توی کدوم جهت بریدی.

<img src="figures/depth-fa.svg" style="width:62.0%" alt="دو سلول از بالا و از پهلو" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
5 µm thick: 96% of the neighbours in the photo really are
10 µm thick: 89% of the neighbours in the photo really are
30 µm thick: 44% of the neighbours in the photo really are
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-flat-or-deep)

## راه و ابزارهاش.

این‌ها ایستگاه‌های OSTA هستن، با ابزار هر دو طرف. [فصل R و پایتون با هم](https://bioconductor.org/books/release/OSTA/pages/bkg-python-interoperability.html) نشون می‌ده چطور با یه پا توی هرکدوم راه بری.

| ایستگاه | R | Python |
|----|----|----|
| جعبه | [`SpatialExperiment`](https://bioconductor.org/packages/SpatialExperiment), `Giotto`, `Seurat` | [`SpatialData`](https://spatialdata.scverse.org/), `AnnData` |
| دیدن عکس | `cytomapper`, `ggspavis` | [`napari`](https://napari.org/), [`QuPath`](https://qupath.github.io/) |
| کشیدن سلول‌ها | [see OSTA](https://bioconductor.org/books/release/OSTA/pages/img-segmentation.html) | [`Cellpose`](https://www.cellpose.org/), `CellSAM`, `Mesmer`, `Baysor`, `Proseg` |
| از عکس تا جدول | `SpatialExperimentIO` | [`Sopa`](https://doi.org/10.1038/s41467-024-48981-z), `MCMICRO` |
| کیفیت | `SpotSweeper`, `SpaceTrooper` | `Squidpy`, `SpotSweeper-py` |
| نشت | `SPLIT`, `cellAdmix` | `ResolVI`, `segger` |
| توی هر نقطه چیه | `spacexr` (RCTD), `SPOTlight` | [`cell2location`](https://doi.org/10.1038/s41587-021-01139-4), `Tangram` |
| ژن‌های الگودار | `nnSVG`, `DESpace`, [`Voyager`](https://pachterlab.github.io/voyager/) | `Squidpy`, `SpatialDE` |
| ناحیه و محله | `BANKSY`, `BayesSpace`, `imcRtools` | `CellCharter`, `NicheCompass`, `UTAG` |
| کی با کی حرف می‌زنه | `CellChat` | `COMMOT`, `LIANA+` |
| مقایسه آدم‌ها | `spicyR`, `smoothclust` | `Squidpy`, `statsmodels` |
| متابولیت‌ها | `Cardinal` | [`METASPACE`](https://metaspace2020.org/) |

نقطه‌هایی که چند تا سلول دارن بخش خودشون رو دارن: [یه نقطه، چند سلول](https://arashabadi.github.io/patoq/fa/spatial-python.html#mixed-spots). برای همه روش‌ها [یه مقایسه بزرگ](https://doi.org/10.1038/s41467-023-37168-7) هست. و ایستگاه آخر همیشه یکیه: به هر آدم یا حیوون یه عدد بده و اون‌ها رو مقایسه کن، چون [سلول بیشتر، حیوون بیشتر نیست](https://arashabadi.github.io/patoq/fa/spatial-python.html#cells-or-animals).

عکس‌ها سنگینن. یه لام می‌تونه از کل لپ‌تاپت بزرگ‌تر باشه. روی یه تکه کوچیک یاد بگیر، عکس خام رو دست نزن، و نسخه همه برنامه‌ها رو بنویس، حتی اونی که توی خود دستگاهه.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **یه ژن پرکارتر بردار: توی هر سلول ۱۰۰ تا مولکول به‌جای ۱۰ تا.**

  ``` default
  - cells, molecules = 2000, 10
  + cells, molecules = 2000, 100
  ```

  با همون نشت ۵ درصد، حالا ۹۹ درصد سلول‌های T ژن B رو دارن.

  هر چی ژن همسایه قوی‌تر، سلول‌های بیشتری رو کثیف می‌کنه. اگه هوش مصنوعی یه ژن قوی تومور رو توی سلول ایمنی گزارش کرد، عددش توی هسته رو بخواه.

- **دست‌ودل‌باز باش: نقطه‌ای با دو تا اشتباه رو هم قبول کن.**

  ``` default
  - differences(dot, book[best]) <= 1
  + differences(dot, book[best]) <= 2
  ```

  نقطه چهارم حالا اسم CD3E می‌گیره. ولی به MS4A1 هم همون‌قدر نزدیکه. برنامه اولی توی فهرست رو برداشت.

  نقطه بیشتر شبیه آزمایش بهتره. وقتی هوش مصنوعی برای نگه داشتن داده یه حد رو شل می‌کنه، بپرس چند تا از اسم‌های تازه فقط شیر یا خطه.

- **یادت بره که عکس دوم دو برابر طول کشیده.**

  ``` default
  - time_before, time_after = 100, 200
  + time_before, time_after = 100, 100
  ```

  گلبول قرمز دوباره بین سلول‌های T نشسته، با اینکه درخشش رو کم کردیم.

  اصلاح با مقیاس غلط، شبیه اصلاحه. بپرس زمان نوردهی کجا نوشته شده، و خودت یه گلبول قرمز رو نگاه کن.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`5-spatial-omics/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/5-spatial-omics/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4، SciPy 1.16.

## خودت امتحان کن

یه مقاله با عکس پروتئین توی بافت بردار. توی روش‌ها دنبال چهار چیز بگرد: سلول‌ها رو کی کشیده، درخشش بافت رو چطور برداشتن، برش چقدر کلفت بوده و چند نفر پشت عکسن. بعد یه جمله پیدا کن که توش نوشته «برهم‌کنش دارن». کدوم یکی از این چهار تا می‌تونه خرابش کنه؟

## منبع رو بخون

- [Orchestrating Spatial Transcriptomics Analysis with Bioconductor](https://bioconductor.org/books/release/OSTA/)

  Crowell, Robinson, Hicks, Weber and others. Bioconductor, 2026

  کتاب رایگانی که ترتیب این صفحه از اونه. کدهاش اجرا می‌شن.

- [A practical guide to spatial transcriptomics: lessons from over 1000 samples](https://doi.org/10.1016/j.tibtech.2025.08.020)

  Grases and Porta-Pardo. Trends in Biotechnology, 2026

  چی خراب می‌شه، قبل از اینکه کامپیوتر اصلا روشن بشه.

- [Method of the Year 2024: spatial proteomics](https://doi.org/10.1038/s41592-024-02565-3)

  Nature Methods, 2024

  دو صفحه که می‌گه چرا پروتئین سر جای خودش مهمه.

- [Fully automated sequential immunofluorescence (seqIF) for hyperplex spatial proteomics](https://doi.org/10.1038/s41598-023-43435-w)

  Rivest and others. Scientific Reports, 2023

  COMET چطور کار می‌کنه، به قلم سازنده‌هاش. با همین نگاه بخونش.

- [Impact and correction of segmentation errors in spatial transcriptomics](https://doi.org/10.1038/s41588-025-02497-4)

  Mitchel and others. Nature Genetics, 2026

  یه دیوار غلط تا کجای نتیجه‌ها می‌ره.

- [FDR-controlled metabolite annotation for high-resolution imaging mass spectrometry](https://doi.org/10.1038/nmeth.4072)

  Palmer and others. Nature Methods, 2017

  مولکول‌های غیرممکن چطور راستگو نگهمون می‌دارن.

## این درس از کجا اومده

ترتیب ایستگاه‌ها از [OSTA](https://bioconductor.org/books/release/OSTA/) اومده و هر جا حقیقتی ازش برداشتیم اسمش رو نوشتیم. متن، شکل‌ها، داده‌های ساختگی و کد کار خودمونه. نویسنده‌های OSTA این صفحه رو بررسی یا تایید نکردن. OSTA با R کار می‌کنه. راه پایتونی همین ایستگاه‌ها توی فصل‌های فضایی [Single-cell best practices](https://www.sc-best-practices.org/spatial/introduction) هست.
