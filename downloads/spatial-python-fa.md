---
title: "توی بافت"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/spatial-python.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/spatial-python.html>

# دو تا سلول کنار هم وایسادن. دارن با هم حرف می‌زنن؟

شاید. نزدیک بودن شروع سواله، نه پایانش.

## نزدیک یعنی با هم؟ نه همیشه.

این ردیف رو با الهام از [نقش‌های پلکان آپادانا](https://www.livius.org/articles/place/persepolis/persepolis-photos/persepolis-apadana-east-stairs) توی تخت‌جمشید کشیدم. فرض کن این آدم‌ها توی صف نونوایی وایسادن. کدوماشون با هم اومدن؟ نور رو بکش تا یه سرنخ پیدا کنی.

> **میرزا: هر روز صبح توی ایستگاه کنار یه نفر وایمیسی. تا حالا یه کلمه هم حرف نزدین.**
>
> نزدیکی فقط فرصت حرف زدنه. دنبال دست باش، نه متر.

توی شکل من فقط دو نفر دست هم رو گرفتن. اگه فقط فاصله رو بسنجی، این سرنخ رو از دست می‌دی. روی پلکان هم می‌تونی ببینی که یه درباری دست یکی از مهمون‌ها رو گرفته.

> **میرزا: دو نفر توی آسانسور نزدیک هم ایستادن. این به معنی رفاقتشون نیست.**
>
> یه نشونه لازم داری: یه حرف، یه لبخند، یه دست دادن. برای سلول‌ها یعنی پیام از یه طرف و گیرنده از طرف دیگه.

سلول‌ها هم همین‌جورن. نقشه بافت نشون می‌ده کی نزدیک کیه. برای گفتن اینکه دو سلول حرف می‌زنن، چیز بیشتری لازمه: یه پیام، یه گیرنده و یه آزمایش.

پیام‌ها فاصله‌های متفاوتی می‌رن. بعضی‌هاشون باید غشای دو سلول به هم بچسبه، مثل وقتی سلول T یه سلول دیگه رو می‌خونه. بعضی دیگه پروتئین‌های کوچیکی‌ان که چند سلول اون‌طرف‌تر می‌رن. پس «نزدیک» باید با پیامی که توی ذهنته جور باشه. پیدا کردن ژن پیام توی یکی و گیرنده توی اون یکی هم هنوز فقط یه احتماله: آران‌ای پروتئین نیست و شاید پروتئین هیچ‌وقت بیرون فرستاده نشه.

<img src="figures/relief-fa.svg" style="width:62.0%" alt="دو نفر دست در دست، کنار کسانی که فقط نزدیک ایستادن" />

``` python
# Seven people in a row. Near is a distance; together is something you must see
place = {"a": 0.0, "b": 1.1, "c": 2.0, "d": 3.1, "e": 3.9, "f": 5.0, "g": 5.9}
holding_hands = {("d", "e")}

names = list(place)
near = [(p, q) for p, q in zip(names, names[1:]) if place[q] - place[p] < 1.0]
print("near:    ", near)
print("together:", [pair for pair in near if pair in holding_hands])

# For cells: near, one sends the signal, and the other one can hear it
cells = {1: {"x": 0, "sends": True, "hears": False}, 2: {"x": 12, "sends": False, "hears": True},
         3: {"x": 15, "sends": False, "hears": False}, 4: {"x": 90, "sends": False, "hears": True}}
print("could talk:", [(i, j) for i, p in cells.items() for j, q in cells.items()
                      if i != j and abs(p["x"] - q["x"]) <= 30 and p["sends"] and q["hears"]])
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
near:     [('b', 'c'), ('d', 'e'), ('f', 'g')]
together: [('d', 'e')]
could talk: [(1, 2)]
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-near-is-not-contact)

## همسایه تا کجا همسایه‌ست؟

تو تعیین می‌کنی. با دایره کوچیک، دور سلول وسط پر از هم‌نوع‌های خودشه.

> **میرزا: خانواده ما شلوغه؟ یه بار از اتاق بغل بپرس، یه بار از سه تا خونه اون‌ورتر.**
>
> خانواده همونه، فقط دایره‌ات بزرگ شد. اول دایره رو انتخاب کن، بعد بپرس.

لبه دایره رو به بیرون بکش. همون بافت حالا یه جواب دیگه می‌ده.

> **میرزا: توی شهری که از هر ده نفر شش نفر کلاه دارن، از ده همسایه‌ات هم شش تا کلاه دارن. این چیزی درباره تو نمی‌گه.**
>
> پس کلاه‌ها رو شانسی بین همه پخش کن و دوباره بشمار، خیلی بار. فقط اگه از این بازی بهتر بودی، حرفی برای گفتن هست.

پس فاصله رو قبل از نگاه کردن و با یه دلیل زیستی انتخاب کن. بعد چند فاصله دیگه رو هم امتحان کن و صادقانه بگو جواب می‌مونه یا نه.

تعداد همسایه بدون مقایسه معنی نداره. اگه ۶۰ درصد همه سلول‌ها B باشن، ۶۰ درصد همسایه‌های هر کسی هم از روی شانس B هستن. پس برچسب‌ها رو قاطی کن، جاها رو نگه دار و دوباره بشمر، هزار بار. اگه عدد واقعی از تقریبا همه قاطی‌ها بیشتر بود، این دو نوع بیشتر از شانس به هم می‌رسن. قاطی کردن رو داخل هر ناحیه بافت انجام بده، وگرنه فقط دوباره کشف می‌کنی که بافت ناحیه داره!

<img src="figures/radius-fa.svg" style="width:62.0%" alt="انتخاب اینکه همسایه تا کجاست" />

``` python
import numpy as np

rng = np.random.default_rng(7)

# A ball of T cells inside a tissue of B cells
where = rng.uniform(0, 300, (600, 2))
kind = np.where(np.linalg.norm(where - 150, axis=1) < 60, "T", "B")
gap = np.linalg.norm(where[:, None] - where[None, :], axis=2)

def b_share(kind, reach):
    """Among the neighbours of T cells, how many are B cells?"""
    close = (gap <= reach) & (gap > 0)
    around_t = close[kind == "T"]
    return around_t[:, kind == "B"].sum() / around_t.sum()

for reach in (15, 30, 60, 100):
    real = b_share(kind, reach)
    luck = [b_share(rng.permutation(kind), reach) for _ in range(200)]
    lower = np.mean([q <= real for q in luck])
    print(f"{reach:3} µm: {real:.0%} B cells, by luck {np.mean(luck):.0%}, "
          f"shuffles as low as this: {lower:.1%}")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
 15 µm: 7% B cells, by luck 89%, shuffles as low as this: 0.0%
 30 µm: 23% B cells, by luck 89%, shuffles as low as this: 0.0%
 60 µm: 48% B cells, by luck 89%, shuffles as low as this: 0.0%
100 µm: 68% B cells, by luck 89%, shuffles as low as this: 0.0%
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-lab)

## یه سلول کجا تموم می‌شه؟

هر نقطه یه [مولکول آران‌ای (RNA)](https://www.genome.gov/genetics-glossary/RNA-Ribonucleic-Acid) هست. کامپیوتر بین سلول‌ها دیوار می‌کشه و می‌گه هر نقطه مال کدوم سلوله.

> **میرزا: پرچین باغچه رو نیم متر جابه‌جا کن، یهو درخت گیلاس همسایه مال تو می‌شه!**
>
> تو که چیزی نکاشتی. اگه سلول T یهو میوه سلول B داره، پرچین رو نگاه کن.

دیوار رو یه‌کم جابه‌جا کن. حالا انگار سلول چپ از ژنی استفاده می‌کنه که هیچ‌وقت نکرده بود. توی بافت هیچ‌چیز عوض نشده.

کشیدن این دیوارها تفکیک سلول‌ها اسم داره. وقتی سلولی دو هویت رو با هم نشون می‌ده، قبل از اعلام یه نوع سلول تازه، دیوار رو بررسی کن.

یه آزمایش که روی هر داده‌ای می‌شه انجام داد: جفت ژن‌هایی رو بنویس که نباید توی یه سلول باشن، مثلا CD3E مال سلول T و MS4A1 مال سلول B. بشمر چند سلول هر دو رو دارن. توی داده تک‌سلولی خوب این سهم کمه. اگه توی داده فضاییت خیلی بیشتر بود، دیوارها نشتی دارن. می‌تونی مرزها رو یه کم کوچیک‌تر کنی و ببینی سلول‌های عجیب ناپدید می‌شن یا نه.

<img src="figures/border-fa.svg" style="width:62.0%" alt="جابه‌جا کردن دیوار میان دو سلول" />

``` python
# Each dot is one RNA molecule: its place on a line and its gene
dots = [(2, "CD3E"), (5, "CD3E"), (8, "CD3E"), (11, "CD3E"),
        (13, "MS4A1"), (16, "MS4A1"), (19, "MS4A1"), (22, "MS4A1")]

def count(wall):
    cells = {"left": {}, "right": {}}
    for x, gene in dots:
        cell = cells["left" if x < wall else "right"]
        cell[gene] = cell.get(gene, 0) + 1
    return cells

for wall in (12, 17):
    cells = count(wall)
    double = [name for name, genes in cells.items() if {"CD3E", "MS4A1"} <= set(genes)]
    print(f"wall at {wall}: {cells}  two identities at once: {double or 'nobody'}")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
wall at 12: {'left': {'CD3E': 4}, 'right': {'MS4A1': 4}}  two identities at once: nobody
wall at 17: {'left': {'CD3E': 4, 'MS4A1': 2}, 'right': {'MS4A1': 2}}  two identities at once: ['left']
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-spatial-foundation-labs)

## برش بافت، بالا و پایین داره.

از بالا که نگاه کنی، این دو سلول به هم چسبیدن.

> **میرزا: توی عکس سفر، برج رو بین دو تا انگشتت گرفتی.**
>
> عکس صافه، برج خیلی عقب‌تر بود. برش بافت هم همین کلک رو می‌زنه.

بکش تا از پهلو ببینی. یکی بالای برشه و اون یکی پایین. عکس تخت، عمق رو پنهان می‌کنه.

ضخامت یه برش معمولا ۵ تا ۱۰ میکرومتره، تقریبا به اندازه پهنای یه سلول کوچیک. پس بیشتر سلول‌هایی که می‌بینی بریده شدن و بخشی از مولکول‌هاشون رفته توی برش بعدی. دو سلول هم می‌تونن توی عکس روی هم بیفتن و به هم نچسبیده باشن. برش ضخیم‌تر و میکروسکوپی که توی چند عمق فوکوس می‌کنه کمک می‌کنن. برای برش نازک بگو «توی تصویر نزدیک»، نگو «در تماس».

<img src="figures/depth-fa.svg" style="width:62.0%" alt="دو سلول از بالا و از پهلو" />

``` python
import math

# Two cells in a slice: x, y and depth of the centre, and the radius, all in micrometres
a = (10, 10, 2, 4)
b = (15, 10, 12, 4)

flat = math.dist(a[:2], b[:2])
real = math.dist(a[:3], b[:3])
touch = a[3] + b[3]

print(f"from above: {flat:.1f} µm apart ->", "they touch" if flat <= touch else "apart")
print(f"in depth:  {real:.1f} µm apart ->", "they touch" if real <= touch else "apart")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
from above: 5.0 µm apart -> they touch
in depth:  11.2 µm apart -> apart
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-flat-pictures)

## یه نقطه، چند سلول.

بعضی روش‌ها تک‌سلول رو اندازه نمی‌گیرن. نقطه‌ای رو اندازه می‌گیرن که روی چند سلوله و برای همه یه جواب می‌دن. نقطه رو بکش.

> **میرزا: یه سوپ رو بچش و بگو توش چیه. اگه اسم زعفرون به گوشت نخورده باشه می‌گی زردچوبه.**
>
> حدست مطمئن به نظر میاد و غلطه، چون جواب درست توی فهرستت نبود. جدا کردن رنگ لکه‌ها هم همین‌جوره.

رنگ پایین همون مخلوطیه که دستگاه گزارش می‌کنه. دو محله کاملا متفاوت می‌تونن تقریبا یه رنگ بدن.

می‌شه این مخلوط رو دوباره جدا کرد؟ تا حدی. اگه از داده تک‌سلولی بدونی هر نوع خالص چه شکلیه، برنامه دنبال سهم‌هایی می‌گرده که با هم همون نقطه رو بسازن. به این می‌گن واپیچش (deconvolution). وقتی یه نوع سلول توی مرجعت نباشه بی‌سروصدا خراب می‌شه، چون سهمش رو می‌ده به شبیه‌ترین نوع. پس همیشه یکی از سهم‌ها رو با نشونگری مقایسه کن که توی عکس می‌بینی.

<img src="figures/spot-fa.svg" style="width:62.0%" alt="یه نقطه اندازه‌گیری روی چند سلول" />

``` python
import numpy as np

# What each pure kind looks like (columns), for five genes (rows)
pure = np.array([[9, 1, 0],
                 [8, 0, 1],
                 [1, 9, 1],
                 [0, 8, 2],
                 [1, 1, 9]], float)
share = np.array([0.6, 0.3, 0.1])
spot = pure @ share                                  # the machine sees only this mix

def unmix(pure, spot, rounds=5000):
    """Shares that are never negative and rebuild the spot (multiplicative updates)."""
    w = np.ones(pure.shape[1])
    for _ in range(rounds):
        w *= (pure.T @ spot) / (pure.T @ (pure @ w) + 1e-12)
    return w / w.sum(), np.abs(pure @ w - spot).max()

shares, miss = unmix(pure, spot)
print("all kinds known:   ", shares.round(2), "largest miss", round(miss, 2))
shares, miss = unmix(pure[:, :2], spot)
print("third kind missing:", shares.round(2), "largest miss", round(miss, 2))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
all kinds known:    [0.6 0.3 0.1] largest miss 0.0
third kind missing: [0.65 0.35] largest miss 0.87
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-mixed-spots)

## یه برش رو روی اون یکی بذار.

خیلی وقت‌ها یه برش آران‌ای رو نشون می‌ده و برش بعدی پروتئین رو. برای مقایسه باید دقیقا روی هم قرار بگیرن.

> **میرزا: برچسب محافظ رو می‌چسبونی روی گوشی. یه ذره جابه‌جا، و سوراخش دیگه روی دوربین نیست.**
>
> ده میکرومتر یعنی یه سلول. همین‌قدر کافیه که پیام یکی رو به همسایه‌اش بدی.

بکش تا حلقه‌ها روی نقطه‌ها بیفتن. ده میکرون خطا تقریبا به اندازه یه سلوله و کافیه تا یه سیگنال به همسایه اشتباه برسه.

به روی هم انداختن برش‌ها هم‌ترازی (registration) می‌گن. اول کل برش رو بچرخون و جابه‌جا کن، بعد اگه لازم بود آروم بکشش، چون بافت جمع می‌شه و چین می‌خوره. آزادی بیشتر همیشه جفت قشنگ‌تری می‌ده، پس با همون نقطه‌هایی که برای تنظیم استفاده کردی قضاوت نکن. چند نشونه رو کنار بذار، مثلا گوشه یه رگ، و بگو بعد از تنظیم چند میکرومتر از هم دورن.

<img src="figures/align-fa.svg" style="width:62.0%" alt="روی هم گذاشتن دو برش بافت" />

``` python
import numpy as np

rng = np.random.default_rng(0)
first = rng.uniform(0, 100, (12, 2))                 # landmarks in the first slice
angle = np.radians(20)
turn = np.array([[np.cos(angle), -np.sin(angle)], [np.sin(angle), np.cos(angle)]])
second = first @ turn.T + [30, -10] + rng.normal(0, 0.5, first.shape)

def fit(a, b):
    """The best turn and shift from a to b (Kabsch)."""
    ca, cb = a.mean(axis=0), b.mean(axis=0)
    u, _, vt = np.linalg.svd((a - ca).T @ (b - cb))
    flip = np.diag([1, np.sign(np.linalg.det(vt.T @ u.T))])
    r = vt.T @ flip @ u.T
    return r, cb - r @ ca

use, keep = slice(0, 8), slice(8, 12)                # four landmarks stay aside for the check
r, shift = fit(first[use], second[use])
miss = np.linalg.norm(first @ r.T + shift - second, axis=1)
print("before:", np.linalg.norm(first - second, axis=1).mean().round(1), "µm")
print("turn:", np.degrees(np.arctan2(r[1, 0], r[0, 0])).round(1), "degrees")
print("after, landmarks used:      ", miss[use].mean().round(2), "µm")
print("after, landmarks kept aside:", miss[keep].mean().round(2), "µm")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
before: 19.5 µm
turn: 20.2 degrees
after, landmarks used:       0.38 µm
after, landmarks kept aside: 0.75 µm
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-line-up-two-slices)

## سلول بیشتر، یا حیوون بیشتر؟

ردیف بالا سه موش داره و ردیف پایین دوازده تا. نوار نشون می‌ده هنوز چقدر تردید داریم. کوتاه‌تر بهتره.

> **میرزا: از یه نفر هزار بار بپرس کدوم چایی بهتره. حالا یه نظر داری، خیلی دقیق!**
>
> برای اینکه بفهمی شهر چی می‌خوره، از آدم بیشتری بپرس، نه دفعه بیشتر.

از هر موش ده هزار سلول اندازه بگیر. از جایی به بعد نوار کوتاه‌تر نمی‌شه، چون [سه موش هنوز فقط سه موشه](https://doi.org/10.1038/s41467-021-25960-2).

سلول‌های یه موش شبیه همن چون موششون یکیه. پراکندگی دو بخش داره: بین موش‌ها و داخل هر موش. سلول بیشتر فقط بخش دوم رو کم می‌کنه. با ۳ موش، پراکندگی ۲ بین موش‌ها و ۸ داخلشون، تردید می‌شه جذر ۲² ÷ ۳ + ۸² ÷ (تعداد همه سلول‌ها). با ۱۰۰ سلول از هر موش ۱٫۲۴، با ۱۰ هزار تا ۱٫۱۶. ولی با ۱۲ موش و فقط ۱۰۰ سلول از هر کدوم، ۰٫۶۲.

> **میرزا: از یه خانواده صد تا سوال بپرس. اون خانواده رو خیلی خوب می‌شناسی و هنوز از شهر هیچی نمی‌دونی.**
>
> برای شناختن شهر باید زنگ خونه‌های بیشتری رو بزنی. برای ما خونه‌ها موش‌ها و آدم‌هان، نه سلول‌ها.

<img src="figures/animals-fa.svg" style="width:62.0%" alt="سلول بیشتر یا حیوون بیشتر" />

**سلول بیشتر، یا حیوون بیشتر؟**

``` math
SE = \sqrt{\frac{B^2}{m} + \frac{W^2}{m \times c}}
```

دو جور شانس زیر یه جذر: کدوم موش‌ها گیرت اومدن، و کدوم سلول‌هاشون.

- $`B`$: موش‌ها چقدر با هم فرق دارن. B یعنی بین موش‌ها.
- $`m`$: تعداد موش‌ها.
- $`\frac{B^2}{m}`$: شانس موش‌ها. فقط موش بیشتر کمش می‌کنه. اینجا اصلا خبری از سلول نیست!
- $`W`$: سلول‌های یه موش چقدر با هم فرق دارن. W یعنی داخل موش.
- $`c`$: سلول‌هایی که از هر موش اندازه گرفتی.
- $`\frac{W^2}{m \times c}`$: شانس سلول‌ها، تقسیم بر همه سلول‌ها. با چند هزار سلول تقریبا صفر می‌شه.
- $`SE`$: میانگین گروهت چقدر ممکنه جابه‌جا باشه.

``` python
import math

def unsure(mice, cells_per_mouse, between=2, inside=8):
    return math.sqrt(between**2 / mice + inside**2 / (mice * cells_per_mouse))

for mice in (3, 12):
    for cells in (10, 100, 10_000):
        print(f"{mice:2} mice, {cells:6,} cells from each: ± {unsure(mice, cells):.2f}")
# Ten thousand cells from three mice are worse than ten cells from twelve
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
 3 mice,     10 cells from each: ± 1.86
 3 mice,    100 cells from each: ± 1.24
 3 mice, 10,000 cells from each: ± 1.16
12 mice,     10 cells from each: ± 0.93
12 mice,    100 cells from each: ± 0.62
12 mice, 10,000 cells from each: ± 0.58
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-cells-or-animals)

## میانگین خوب بود.

مدلی از روی عکس بافت، ژن‌ها رو پیش‌بینی می‌کنه. نمره میانگینش ۰٫۸۵ هست. کافیه؟

> **میرزا: سرم توی فره و پام توی یخچال. میانگین بگیری حالم خوبه!**
>
> میانگین رو باز کن و دنبال سردترین پا بگرد. شاید ژن تو باشه.

میانگین رو باز کن و ژن‌ها رو یکی‌یکی ببین. یکی کاملا خرابه. اگه همون ژن رو لازم داری، این مدل به دردت نمی‌خوره.

با حدس تنبل هم مقایسه کن. خیلی از ژن‌ها فقط دنبال تعداد سلول‌های اون جا می‌رن و جای شلوغ توی عکس تیره‌تره. مدل می‌تونه فقط با شمردن هسته‌ها، بدون هیچ زیست‌شناسی، امتیاز خوبی بگیره. پس امتیاز تک‌تک ژن‌ها رو بگو، اسم رقیب ساده رو بیار و روی بیمارها و بیمارستان‌هایی امتحان کن که مدل ندیده، چون رنگ‌آمیزی از آزمایشگاهی به آزمایشگاه دیگه فرق داره.

<img src="figures/average-fa.svg" style="width:62.0%" alt="میانگین خوبی که یه شکست رو پنهان می‌کنه" />

``` python
import numpy as np

rng = np.random.default_rng(1)
places = 400
crowd = rng.gamma(5, 1, places)                      # how many cells are in each place
genes = {f"gene_{i}": crowd + rng.normal(0, 0.8, places) for i in range(1, 8)}
genes["the_one_you_need"] = rng.normal(5, 1, places)      # does not follow the crowd

truth = np.array(list(genes.values()))
model = np.array([crowd + rng.normal(0, 0.5, places) for _ in genes])  # it only learned the crowd

scores = [np.corrcoef(m, t)[0, 1] for m, t in zip(model, truth)]
lazy = [np.corrcoef(crowd, t)[0, 1] for t in truth]       # counting nuclei, nothing else
print(f"average score {np.mean(scores):.2f}, lazy guess {np.mean(lazy):.2f}")
for name, s in zip(genes, scores):
    print(f"  {name:17} {s:5.2f}", "<- failed" if s < 0.3 else "")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
average score 0.78, lazy guess 0.80
  gene_1             0.90
  gene_2             0.90
  gene_3             0.91
  gene_4             0.91
  gene_5             0.92
  gene_6             0.90
  gene_7             0.91
  the_one_you_need  -0.11 < failed
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-a-good-average)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **بذار موش‌ها تقریبا عین هم باشن: پراکندگی ۰٫۲ بینشون.**

  ``` default
  - between=2, inside=8
  + between=0.2, inside=8
  ```

  حالا سلول بیشتر واقعا کمک می‌کنه: از ۱٫۴۷ با ۱۰ سلول تا ۰٫۱۲ با ۱۰ هزار تا. قبلا سه موش روی ۱٫۱۶ گیر می‌کردن.

  چیزی که محدودت کرده تعیین می‌کنه پول رو کجا خرج کنی. اول بزرگ‌ترین پراکندگی رو پیدا کن.

- **دیوار رو به‌جای راست، ببر سمت چپ.**

  ``` default
  - (12, 17)
  + (12, 9)
  ```

  حالا سلول راست دو تا هویت داره. یه مولکول توی سلول اشتباه کافی بود.

  یه نوع سلول عجیب و تازه شاید فقط دیواری باشه که جاش غلطه. قبل از اسم گذاشتن، عکس رو نگاه کن.

- **ژن‌های آسون بیشتری به آزمون اضافه کن.**

  ``` default
  - for i in range(1, 8)}
  + for i in range(1, 40)}
  ```

  میانگین از ۰٫۷۸ می‌ره به ۰٫۸۹. ژنی که لازم داری درست مثل قبل خراب می‌شه و حدس تنبل هنوز یه کم بهتره.

  می‌شه میانگین رو بهتر کرد بدون اینکه چیزی بهتر شده باشه. نمره همون چیزی رو بخواه که برات مهمه.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`4-spatial-python/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/4-spatial-python/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4.

## خودت امتحان کن

یه داده فضایی کوچیک و عمومی بردار. سلول‌ها رو بکش. یه فاصله انتخاب کن، همسایه‌های یه نوع سلول رو بشمار و عدد رو بنویس.

بعد فاصله رو دو برابر کن و دوباره بشمار. هر دو عدد رو به دوستت بگو، نه فقط عدد قشنگ‌تر رو.

## منبع رو بخون

- [Visualization and analysis of gene expression in tissue sections by spatial transcriptomics](https://doi.org/10.1126/science.aaf2403)

  Ståhl and others. Science, 2016

  مقاله‌ای که شمارش ژن‌ها رو به جای خودشون روی بافت برگردونه.

- [Exploring tissue architecture using spatial transcriptomics](https://doi.org/10.1038/s41586-021-03634-9)

  Rao and others. Nature, 2021

  مروری روان بر روش‌ها و محدودیت‌هاشون.

- [Museum of spatial transcriptomics](https://doi.org/10.1038/s41592-022-01409-2)

  Moses, Pachter. Nature Methods, 2022

  تاریخ این حوزه، با مجموعه بزرگی از نمونه‌ها.

- [Squidpy: a scalable framework for spatial omics analysis](https://doi.org/10.1038/s41592-021-01358-2)

  Palla and others. Nature Methods, 2022

  ابزار پایتون برای همسایه‌ها، فاصله‌ها و تصویرها.

- [SpatialData: an open and universal data framework for spatial omics](https://doi.org/10.1038/s41592-024-02212-x)

  Marconato and others. Nature Methods, 2024

  چطور تصویر، سلول و مختصات رو کنار هم نگه داریم.

- [High resolution mapping of the tumor microenvironment using integrated single-cell, spatial and in situ analysis](https://doi.org/10.1038/s41467-023-43458-x)

  Janesick and others. Nature Communications, 2023

  چند روش روی یه تومور پستان. داده خوبی برای تمرین.

- [Confronting false discoveries in single-cell differential expression](https://doi.org/10.1038/s41467-021-25960-2)

  Squair and others. Nature Communications, 2021

  چرا سلول نمی‌تونه جای حیوون یا بیمار رو بگیره.

### Multimodal Spatial Biology از DigitalSreeni

سه جور عکس از همون برش‌های بافت: رنگ‌آمیزی معمولی (H&E)، پروتئین با کامت (COMET) و آران‌ای با زنیوم (Xenium). ویدیوها قدم‌به‌قدم نشون می‌دن چطور عکس‌ها رو روی هم بندازی، سلول‌ها رو جدا کنی و سیگنال‌ها رو با هم مقایسه کنی.

Three kinds of pictures of the same tissue slices: ordinary H&E staining, proteins with COMET, and RNA with Xenium. Step by step, the videos line the pictures up, separate the cells and compare the signals.

- [پلی‌لیست یوتیوب](https://www.youtube.com/playlist?list=PLH_6wD9oP3kc)
- [کد و نوت‌بوک‌های مجموعه](https://github.com/bnsreenu/Multimodal-Spatial-Biology)

### بیشتر درباره همسایه‌ها، برای بعد

**بگو چی رو می‌شمری.** جفت سلول‌ها، ترکیب دور یه سلول، نزدیک‌ترین سلول یا فاصله تا راه هوایی؟ این‌ها سوال‌های متفاوتین. فاصله تا وسط راه هوایی با فاصله تا دیواره‌اش فرق داره.

**فاصله ثابت یا تعداد ثابت؟** با فاصله ثابت، جاهای شلوغ همسایه بیشتری دارن. اگه همیشه شش تا نزدیک‌ترین رو بگیری، سلول تنها همسایه‌هایی پیدا می‌کنه که خیلی دورن. قبل از انتخاب، هر دو رو روی خود بافت ببین.

**قاطی کردن هم دلیل می‌خواد.** یه آزمون رایج اسم سلول‌ها رو قاطی می‌کنه و می‌پرسه الگو شانسی بوده یا نه. ولی اگه بعضی سلول‌ها فقط توی یه بخش بافت زندگی می‌کنن، پخش کردنشون همه‌جا مقایسه منصفانه‌ای نیست. از روی زیست‌شناسی تصمیم بگیر کجا جابه‌جا بشن، نه از روی مقدار p.

**نمونه‌ها رو مقایسه کن، نه سلول‌ها رو.** اول برای هر حیوون یا آدم یه عدد به دست بیار، بعد همون عددها رو مقایسه کن.
