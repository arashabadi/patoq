---
title: "مدل‌ها"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/modeling-simulation.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/modeling-simulation.html>

# می‌شه با ساختن یه نمونه کوچیک، چیزی رو فهمید؟

اغلب بله. به شرطی که یادت بمونه چی رو کنار گذاشتی.

## آب میاد، آب می‌ره.

توی باغ کوروش توی پاسارگاد، جوی‌های باریک سنگی آب رو می‌بردن و تقریبا هر ۱۴ متر یه حوض کوچیک چهارگوش بود. قانون اول هر حوض: آب میاد و آب می‌ره.

> **میرزا: مغازه‌ای که هر ساعت ده تا مشتری میاد توش و ده تا می‌ره، انگار هیچ خبری توش نیست.**
>
> تعداد آدم‌های داخل ثابته، ولی همه‌شون تازه‌ان. پایدار بودن یعنی ثابت موندن عدد، نه بی‌حرکتی.

خروجی رو بازتر کن. سطح آب پایین میاد و توی ارتفاع تازه‌ای وایمیسته، جایی که ورود و خروج دوباره برابرن. به این می‌گن حالت پایا.

توی یه خط بنویسش: تغییر = ورودی منهای k ضربدر سطح، که k می‌گه خروجی چقدر بازه. وقتی چیزی عوض نمی‌شه، سطح می‌شه ورودی تقسیم بر k. با ورودی ۱۰ و k برابر ۰٫۱ آب روی ۱۰۰ وایمیسته. k رو دو برابر کن، می‌رسه به ۵۰. سرعت رسیدن فقط به k بستگی داره: خروجی گشادتر حوض رو زودتر به سطح تازه می‌رسونه، ورودی هر چی باشه.

آران‌ای (RNA) توی سلول هم همین‌طوره. مدام ساخته و حذف می‌شه. اگه سطحش بالا رفت، یا بیشتر ساخته شده یا کمتر حذف شده. یه اندازه‌گیری نمی‌تونه بگه کدوم.

دو آزمایش می‌تونن این دو علت رو از هم جدا کنن. با دارویی که رونویسی رو می‌بنده ورودی رو قطع کن و ببین سطح با چه سرعتی پایین میاد: این سرعت از بین رفتن رو می‌ده. یا برای مدت کوتاهی یه حرف نشون‌دار به سلول بده و بشمر چقدر آران‌ای تازه نشونه داره: این سرعت ساخت رو می‌ده. توی تک‌سلول، مقایسه آران‌ای خام و آماده یه سرنخ تقریبی از جهت تغییر می‌ده. ایده سرعت آران‌ای (RNA velocity) همینه.

<img src="figures/basin-fa.svg" style="width:62.0%" alt="آبی که وارد حوض باغ می‌شه و بیرون می‌ره" />

**سطح آب با چه سرعتی عوض می‌شه**

``` math
\frac{\Delta L}{\Delta t} = F - k L
```

تغییر یعنی چیزی که میاد، منهای چیزی که می‌ره. حساب بانکیت هم همینه.

- $`F`$: ورودی: هر ساعت چقدر میاد، سطح هر چی که باشه.
- $`L`$: سطح الان: آب توی حوض، یا نسخه‌های توی سلول.
- $`k`$: راه خروج چقدر بازه. ۰٫۱ یعنی هر ساعت یه دهم چیزی که هست می‌ره.
- $`k L`$: خروجی. حوض پرتر بیشتر از دست می‌ده. برای همین خودش تعادلش رو پیدا می‌کنه.
- $`\frac{\Delta L}{\Delta t}`$: دلتا یعنی «تغییر». پس: سطح توی یه قدم زمان چقدر عوض می‌شه.

``` python
def basin(inflow, k, level=0.0, hours=200, dt=0.1):
    """change = inflow - k * level"""
    path = [level]
    for _ in range(int(hours / dt)):
        level += (inflow - k * level) * dt
        path.append(level)
    return path

print("k = 0.1 settles at", round(basin(10, 0.1)[-1], 1))
print("k = 0.2 settles at", round(basin(10, 0.2)[-1], 1))

# How long until half of the way? Only k decides
for inflow, k in [(10, 0.1), (50, 0.1), (10, 0.2)]:
    path = basin(inflow, k)
    half = next(i for i, x in enumerate(path) if x >= path[-1] / 2) * 0.1
    print(f"inflow {inflow}, k {k}: half way after {half:.1f} hours")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
k = 0.1 settles at 100.0
k = 0.2 settles at 50.0
inflow 10, k 0.1: half way after 6.9 hours
inflow 50, k 0.1: half way after 6.9 hours
inflow 10, k 0.2: half way after 3.5 hours
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-steady-state)

## اگه خبر دیر برسه چی؟

بعضی ژن‌ها سرعت خودشون رو کم می‌کنن: وقتی محصول کافی باشه، کمتر می‌سازن. اگه خبر زود برسه، سطح آروم می‌شه.

به این می‌گن بازخورد منفی و همه‌جا هست: دمای بدن، قند خون، تعداد ریبوزوم‌ها. جز نگه داشتن سطح، جواب رو هم سریع‌تر می‌کنه. ژنی که خودش رو کند می‌کنه می‌تونه با تموم قدرت شروع کنه و نزدیک هدف ترمز بگیره، ولی ژن بدون بازخورد باید آروم‌آروم خودش رو به همون سطح برسونه.

> **میرزا: دوش سرده، می‌چرخونی. خبری نیست. بیشتر می‌چرخونی. یهو جوش میاد! برمی‌گردونی، باز زیادی.**
>
> تقصیر تو نیست، لوله درازه. جواب دیر، موج می‌سازه؛ توی حموم و توی سلول.

حالا خبر رو عقب بنداز. سلول زیادی می‌سازه، بعد کم، بعد باز زیاد. مثل دوشی که آب گرمش دیر می‌رسه.

اصلا چرا تاخیر داریم؟ ژن باید رونویسی بشه، آران‌ای آماده بشه و بیرون بره، پروتئین ساخته بشه، تا بخوره و برگرده سر ژن. توی سلول‌های ما این کار از چند ده دقیقه تا چند ساعت طول می‌کشه. موج دو چیز لازم داره: تاخیری که به اندازه کافی بلند باشه و واکنشی که به اندازه کافی تند باشه. توی شکل هر کدوم رو ضعیف کنی، موج‌ها خاموش می‌شن.

> **میرزا: آب گرم دیر می‌رسه، پس شیر رو زیادی باز می‌کنی. بعد می‌سوزی و زیادی می‌بندی.**
>
> هیچ‌کس اون موج‌ها رو نمی‌خواد. میان چون داری به خبر کهنه جواب می‌دی. سلولی که بازخوردش دیر می‌رسه هم همینه.

هیچ‌کس ساعتی اون داخل نگذاشته. ریتم از خود حلقه میاد. در سال ۲۰۰۰ دو دانشمند همچین حلقه‌ای توی باکتری ساختن و سلول‌ها شروع به چشمک‌زدن کردن.

اسم اون مدار رپرسیلاتوره (repressilator): سه ژن توی یه حلقه که هر کدوم بعدی رو ساکت می‌کنه. موج‌هاش چند ساعت طول می‌کشید، بیشتر از عمر یه باکتری، پس ریتم از مادر به دختر می‌رسید. نامنظم هم بود، چون وقتی تعداد مولکول‌ها کمه، شانس هم وارد بازی می‌شه. ساعتی که شب‌ها خوابت رو میاره با همین اصل کار می‌کنه، یه حلقه با تاخیر، فقط با قطعه‌های خیلی بیشتر.

<img src="figures/feedback-fa.svg" style="width:62.0%" alt="تاخیری که سطح ثابت رو موج‌دار می‌کنه" />

``` python
# The cell makes less when it sees much product. But it sees the level of some time ago
def loop(delay, steepness=6, hours=120, dt=0.05):
    level = [0.2]
    for i in range(int(hours / dt)):
        old = level[max(0, i - int(delay / dt))]
        made = 2 / (1 + old**steepness)
        level.append(level[-1] + (made - level[-1]) * dt)
    return level

for delay, steepness in [(0, 6), (3, 6), (3, 1)]:
    end = loop(delay, steepness)[-800:]           # the last 40 hours
    wave = max(end) - min(end)
    print(f"delay {delay} h, steepness {steepness}: level {min(end):.2f} to {max(end):.2f}",
          "-> waves" if wave > 0.05 else "-> steady")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
delay 0 h, steepness 6: level 1.00 to 1.00 -> steady
delay 3 h, steepness 6: level 0.13 to 1.93 -> waves
delay 3 h, steepness 1: level 1.00 to 1.00 -> steady
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-systems-biology)

## چرا زنجیر تا می‌خوره؟

پروتئین اول یه زنجیره. بعضی قطعه‌هاش آب رو دوست دارن و بعضی مثل روغن از اون فرار می‌کنن. نارنجی‌ها از آب فرار می‌کنن.

چربی واقعا از آب بدش نمیاد. مولکول‌های آب همدیگه رو نگه می‌دارن و دور یه قطعه چرب باید مرتب بشینن، که یعنی آزادیشون کم می‌شه. وقتی قطعه‌های چرب کنار هم میان، آب کمتری توی این نظم گیر می‌کنه. پس بخش بزرگی از هل تا خوردن از طرف آبه، نه خود زنجیر. بعد پیوندهای هیدروژنی و بارها جزئیات رو محکم می‌کنن.

> **میرزا: توی بازار بارون می‌گیره و همه بی‌چترها زیر یه سقف جمع می‌شن.**
>
> عاشق هم نیستن، همه از آب فرار می‌کنن. قطعه‌های نارنجی هم همین‌طور.

بکش تا زنجیر تا بخوره. نارنجی‌ها توی وسط، دور از آب، به هم می‌رسن. شکل پروتئین تعیین می‌کنه چه کاری از اون برمیاد.

زنجیر چطور این‌قدر زود شکلش رو پیدا می‌کنه؟ اگه ۱۰۰ قطعه هر کدوم فقط ۳ حالت داشته باشن، تعداد شکل‌های ممکن می‌شه ۳ که صد بار در خودش ضرب شده؛ بیشتر از چیزی که توی عمر جهان بشه امتحان کرد. با این حال خیلی از پروتئین‌ها توی کمتر از یه ثانیه تا می‌خورن. کورکورانه نمی‌گردن. هر قدم کوچیک رو به پایین انرژی، قدم بعدی رو آسون‌تر می‌کنه، مثل آبی که دره رو پیدا می‌کنه.

این طرح تخت و ساده‌ست. امروز [آلفافولد](https://doi.org/10.1038/s41586-021-03819-2) شکل خیلی از پروتئین‌های واقعی رو فقط از روی توالی پیش‌بینی می‌کنه. نتیجه‌ش یه عکس ثابته، ولی پروتئین واقعی مدام حرکت می‌کنه.

آلفافولد بیشتر از تکامل یاد گرفته. اگه دو قطعه به هم چسبیده باشن، تغییر یکی خیلی وقت‌ها با تغییر اون یکی جواب داده می‌شه، پس توالی‌های خویشاوند نقشه پنهونی از تماس‌ها دارن. به هر قطعه یه نمره اطمینان از ۰ تا ۱۰۰ می‌ده به اسم pLDDT. زیر حدود ۵۰، شکل رو نامعلوم حساب کن؛ این بخش‌ها خیلی وقت‌ها توی واقعیت هم شل و بی‌شکلن. نمره بالا هم نمی‌گه یه جهش چی کار می‌کنه یا وقتی دارو می‌چسبه کدوم شکل ظاهر می‌شه.

<img src="figures/fold-fa.svg" style="width:62.0%" alt="زنجیری که تا می‌خوره و مهره‌های چرب رو داخل می‌بره" />

``` python
# A chain on a grid. O avoids water, w likes it. Two O side by side win one point
from itertools import product

chain = "OwOwwOwO"
moves = {"R": (1, 0), "L": (-1, 0), "U": (0, 1), "D": (0, -1)}

def walk(path):
    spots = [(0, 0)]
    for m in path:
        x, y = spots[-1]
        spot = (x + moves[m][0], y + moves[m][1])
        if spot in spots:                      # two blocks cannot share a place
            return None
        spots.append(spot)
    return spots

def points(spots):
    return sum(chain[i] == chain[j] == "O" and
               abs(spots[i][0] - spots[j][0]) + abs(spots[i][1] - spots[j][1]) == 1
               for i in range(len(spots)) for j in range(i + 2, len(spots)))

shapes = [s for p in product("RLUD", repeat=len(chain) - 2) if (s := walk("R" + "".join(p)))]
best = max(shapes, key=points)
print(len(shapes), "possible shapes, straight chain:", points(walk("R" * 7)), "best:", points(best))

for y in range(max(q[1] for q in best), min(q[1] for q in best) - 1, -1):
    print(" ".join(chain[best.index((x, y))] if (x, y) in best else "."
                   for x in range(min(q[0] for q in best), max(q[0] for q in best) + 1)))
print("shapes of 100 blocks with 3 positions each:", f"{3**100:.0e}")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
543 possible shapes, straight chain: 0 best: 3
w O w
O O w
O w .
shapes of 100 blocks with 3 positions each: 5e+47
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-molecular-modeling-and-dynamics)

## نزدیک، ولی نه زیادی نزدیک.

خیلی از داروها با نشستن توی یه جای خالی پروتئین کار می‌کنن. از دور، این دو تقریبا همدیگه رو حس نمی‌کنن. مولکول نارنجی رو نزدیک کن.

> **میرزا: یه مبل خوب: فرو می‌ری و نمی‌خوای بلند شی. بیشتر فشار بدی، می‌خوری به چوبش.**
>
> دارو همون‌جای نرم و گود می‌مونه. ولی مبل رو فقط از روی نقاشی نمی‌خرن.

توی فاصله مناسب، انرژی کمترین مقداره و مولکول می‌خواد بمونه. اگه بیشتر فشار بدی، دو تا همدیگه رو پس می‌زنن.

این منحنی دو بخش داره. کشش از بارهای کوچیک و متغیر میاد و با نزدیک شدن بیشتر می‌شه. هل دادن وقتی شروع می‌شه که ابرهای الکترونی روی هم می‌افتن و مثل دیوار بالا می‌ره. بارها، پیوندهای هیدروژنی و آب هم بهش اضافه می‌شن. محکم نشستن دارو رو با Kd می‌نویسن: غلظتی که نصف فرورفتگی‌ها پر می‌شن. هر چی کوچیک‌تر، محکم‌تر: ۱ نانومولار هزار برابر محکم‌تر از ۱ میکرومولاره.

کامپیوتر میلیون‌ها مولکول رو این‌جوری امتحان می‌کنه. جای‌گرفتن خوب روی صفحه فقط یه نامزد می‌سازه. هنوز باید توی سلول کار کنه و برای انسان بی‌خطر باشه.

این امتیازها تقریبی‌ان. خیلی وقت‌ها پروتئین رو سفت و آب رو یه میانگین فرض می‌کنن، پس برای کنار گذاشتن مولکول‌های بد بهترن تا مرتب کردن خوب‌ها. چسبیدن هم فقط دروازه اوله. مولکول باید حل بشه، وارد سلول بشه، از کبد جون سالم به در ببره و کاری به پروتئین‌های دیگه نداشته باشه. از داروهایی که وارد آزمایش انسانی می‌شن، آخرش فقط حدود یکی از هر ده تا تایید می‌شه.

<img src="figures/dock-fa.svg" style="width:62.0%" alt="مولکول کوچیکی که به جایگاهش نزدیک می‌شه" />

**چند تا جای خالی پر می‌شه**

``` math
\theta = \frac{C}{C + K_d}
```

صندلی و مهمون رو تصور کن. مهمون بیشتر، صندلی خالی کمتر، ولی از صفر کمتر که نمی‌شه.

- $`C`$: غلظت داروی آزاد: چند تا مهمون دارن می‌چرخن.
- $`K_d`$: مهمون چقدر راحت بلند می‌شه. Kd کوچیک یعنی مهمونی که نشست، می‌مونه.
- $`C + K_d`$: وقتی C با Kd برابره، این می‌شه دو برابر C. پس دقیقا نصف جاها پره.
- $`\theta`$: تتا: سهم جاهایی که دارو توشونه، از ۰ تا ۱.

``` python
import numpy as np

# Lennard-Jones: a wall when too close, a pull when near, nothing when far
def energy(distance, size=3.4, depth=1.0):
    q = (size / distance) ** 6
    return 4 * depth * (q * q - q)

for r in (3.2, 3.4, 3.8, 5.0, 8.0):
    print(f"{r} Å: {energy(r):6.2f}")

r = np.linspace(3, 10, 7001)
print("best distance:", round(r[energy(r).argmin()], 2), "Å")

# Kd is the concentration at which half of the pockets are full
kd = 10
for drug in (1, 10, 100, 1000):
    print(f"{drug:4} nM: {drug / (drug + kd):.0%} of the pockets are full")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
3.2 Å:   2.52
3.4 Å:   0.00
3.8 Å:  -1.00
5.0 Å:  -0.36
8.0 Å:  -0.02
best distance: 3.82 Å
   1 nM: 9% of the pockets are full
  10 nM: 50% of the pockets are full
 100 nM: 91% of the pockets are full
1000 nM: 99% of the pockets are full
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-computational-pharmacology-and-drug-design)

## نسخه‌ها آروم از هم دور می‌شن.

یه واژه بارها رونویسی می‌شه. بکش تا زمان بگذره.

> **میرزا: یه دستور پخت دست به دست بین خاله‌ها می‌چرخه. توی یه شاخه فامیل، شکر شده نمک!**
>
> هر کی شورش رو می‌پزه از همون یه خاله یاد گرفته. درخت رو همین‌جوری از روی اشتباه‌ها می‌کشن.

هر شاخه اشتباه‌های کوچیک خودش رو داره و نگهشان می‌داره. شاخه‌هایی که تازه جدا شدن هنوز شبیه همن.

شمردن تفاوت‌ها آسون به نظر میاد: ۳ تغییر توی ۱۰۰ حرف، یا ۶ تا. ولی یه جا می‌تونه دو بار عوض بشه، حتی به حالت اول برگرده، پس فامیل‌های دور نزدیک‌تر از واقعیت دیده می‌شن. یه مدل تغییر این رو اصلاح می‌کنه. اگه یه تاریخ هم بدونی، مثلا از یه فسیل یا روز گرفتن نمونه ویروس، می‌تونی تفاوت رو به زمان تبدیل کنی. به این می‌گن ساعت مولکولی و توی همه شاخه‌ها با یه سرعت کار نمی‌کنه.

> **میرزا: دستور پخت مادربزرگ توی هر شاخه فامیل با دست کپی شده. غلط‌های مشترک نشون می‌دن کی از روی کی نوشته.**
>
> دو تا دخترخاله هر دو به‌جای «شکر» نوشتن «نمک». حتما نسخه یه مادربزرگ رو داشتن. درخت گونه‌ها هم همین‌جوری ساخته می‌شه.

در واقعیت فقط واژه‌های آخر رو می‌بینیم. از روی اون‌ها به عقب برمی‌گردیم و [محتمل‌ترین درخت](https://doi.org/10.1038/nrg3186) رو می‌کشیم. این کار رو برای گونه‌ها، ویروس‌ها و سلول‌های یه تومور انجام می‌دیم.

تعداد درخت‌های ممکن منفجر می‌شه: ۳ تا برای چهار گونه و ۲٬۰۲۷٬۰۲۵ تا برای ده گونه. برای داده بزرگ هیچ برنامه‌ای همه رو امتحان نمی‌کنه. قدم به قدم به سمت درخت بهتر بالا می‌ره و ممکنه روی تپه‌ای وایسه که بلندترین نیست. برای همین کار رو روی داده قاطی‌شده تکرار می‌کنیم و روی هر شاخه می‌نویسیم چند بار دوباره دیده شده. شاخه‌ای با ۹۵ از ۱۰۰ محکمه. با ۴۰ یه حدسه، نقاشیش هر چقدر هم قشنگ باشه.

<img src="figures/tree-fa.svg" style="width:62.0%" alt="نسخه‌های یه واژه که از هم دور می‌شن" />

**تغییرهایی که تغییرهای دیگه رو پنهون می‌کنن**

``` math
d = -\frac{3}{4} \ln(1 - \frac{4}{3} p)
```

دیواری که دو بار رنگ خورده، یه رنگ نشون می‌ده. این فرمول حدس می‌زنه چند دست رنگ خورده.

- $`p`$: سهم جاهایی که دو تا توالی فرق دارن. این همون چیزیه که می‌بینی.
- $`\frac{4}{3} p`$: دو تا توالی کاملا تصادفی هم از هر چهار جا یکیش جوره. پس بیشترین p می‌شه ۳/۴، نه ۱.
- $`\ln(1 - \frac{4}{3} p)`$: لگاریتم پنهون‌کاری رو برعکس می‌کنه. نزدیک ۳/۴ بی‌نهایت پایین می‌ره: یعنی گذشته گم شده.
- $`-\frac{3}{4}`$: علامت رو برعکس می‌کنه و مقیاس رو برمی‌گردونه به «تغییر برای هر جا».
- $`d`$: تغییرهایی که واقعا اتفاق افتاده، برای هر جا. این مدل (جوکس–کانتور) همه تغییرها رو هم‌احتمال می‌گیره.

``` python
import math

words = {"mirza": "GATTACAGATTACAGATTACA",
         "sara":  "GATTACAGATCACAGATTACA",
         "omid":  "GATTGCAGATTACACATTGCA",
         "roya":  "GATTGCAGATTACACATCGCA"}

def distance(a, b):
    share = sum(x != y for x, y in zip(a, b)) / len(a)
    return -0.75 * math.log(1 - 4 / 3 * share)      # Jukes-Cantor: some places changed twice

# UPGMA: join the two closest groups, again and again
groups = {name: [name] for name in words}
def gap(p, q):
    pairs = [(a, b) for a in groups[p] for b in groups[q]]
    return sum(distance(words[a], words[b]) for a, b in pairs) / len(pairs)

while len(groups) > 1:
    names = list(groups)
    d, p, q = min((gap(p, q), p, q) for i, p in enumerate(names) for q in names[i + 1:])
    print(f"join {p} and {q} at {d:.3f}")
    groups[f"({p},{q})"] = groups.pop(p) + groups.pop(q)
print("tree:", next(iter(groups)))

# The number of possible unrooted trees for n species
for n in (4, 10):
    print(n, "species:", math.prod(range(1, 2 * n - 4, 2)), "trees")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
join mirza and sara at 0.049
join omid and roya at 0.049
join (mirza,sara) and (omid,roya) at 0.221
tree: ((mirza,sara),(omid,roya))
4 species: 3 trees
10 species: 2027025 trees
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-computational-ecology-evolution-and-phylogenetics)

## یه عدد تعیین می‌کنه.

اگه هر بیمار به‌طور میانگین کمتر از یه نفر رو مبتلا کنه، بیماری خودش خاموش می‌شه.

ساده‌ترین مدل سه تا جعبه داره: کسایی که ممکنه بگیرن، کسایی که مریضن و کسایی که خوب شدن. دو سرعت آدم‌ها رو بین جعبه‌ها جابه‌جا می‌کنه: سرعت پخش و سرعت خوب شدن. نسبتشون R0 هست، یعنی وقتی هیچ‌کس ایمن نیست هر بیمار چند نفر دیگه رو مریض می‌کنه. با ۰٫۸، صد بیمار می‌شن ۸۰، بعد ۶۴، بعد ۵۱ و همه‌گیری خاموش می‌شه.

> **میرزا: یه جوک رو به دو نفر می‌گی، هر کدوم به دو نفر دیگه. تا شب کل شهر می‌خنده.**
>
> اگه هر نفر به کمتر از یه نفر بگه، همون‌جا روی مبل می‌میره. مثل بیشتر جوک‌های من!

بالاتر از یه، رشد می‌کنه. تغییر کوچیکی توی تماس‌ها، ارتفاع موج رو خیلی عوض می‌کنه.

با ۲، صد نفر می‌شن ۲۰۰، ۴۰۰، ۸۰۰. موج وقتی برمی‌گرده که به اندازه کافی آدم ایمن داشته باشیم و این سهم می‌شه ۱ منهای ۱ تقسیم بر R0. برای ۲ نصف مردمه، برای ۴ سه‌چهارم، و برای سرخک که عددش رو معمولا ۱۲ تا ۱۸ می‌گن، خیلی بالاتر از ۹۰ درصد. برای همین یه بیماری با واکسن زدن متوسط از بین می‌ره و یکی دیگه تا چند نفر واکسن نزنن برمی‌گرده.

> **میرزا: شایعه تا وقتی زنده‌ست که هر کی به بیشتر از یه نفر بگه.**
>
> هر کی به دو نفر بگه: ۱، ۲، ۴، ۸، و زود کل شهر می‌دونن. وقتی بیشتر مردم شنیده باشنش، آدم تازه‌ای پیدا نمی‌کنه و می‌میره.

این مدل سن، مکان و عادت‌ها رو کنار گذاشته. فردا رو پیش‌بینی نمی‌کنه. نشون می‌ده کدوم فشار اثر داره.

از همچین مدلی برای مقایسه استفاده کن، نه پیشگویی. دو بار اجراش کن، یه بار با ۲۰ درصد تماس کمتر، و فرق دو موج رو ببین. بعد عددهایی رو عوض کن که کمتر از بقیه ازشون مطمئنی و ببین نتیجه‌ات می‌مونه یا نه. اگه برعکس شد، فهمیدی بعد از این چی رو باید اندازه بگیری. خیلی وقت‌ها این بهترین جوابیه که یه مدل می‌تونه بده.

<img src="figures/epidemic-fa.svg" style="width:62.0%" alt="همه‌گیری با تماس کمتر یا بیشتر" />

**یه عدد برای یه همه‌گیری**

``` math
R_0 = \frac{\beta}{\gamma}
```

یه مریض تا خوب بشه چند نفر رو مریض می‌کنه، وقتی هنوز هیچ‌کس ایمن نیست.

- $`\beta`$: بتا: یه مریض روزی چند نفر رو مریض می‌کنه. ماسک و فاصله کمش می‌کنن.
- $`\gamma`$: گاما: هر روز چه سهمی از مریض‌ها خوب می‌شن. ۰٫۲ یعنی حدود پنج روز مریضی.
- $`\frac{\beta}{\gamma}`$: مریض تازه توی هر روز، ضرب در روزها: روزی ۰٫۴ برای پنج روز می‌شه ۲.
- $`R_0`$: می‌خونیم «آر صفر». بالای ۱ زیاد می‌شه، زیر ۱ خاموش می‌شه. مرزشون خیلی باریکه.

``` python
def wave(r0, days_ill=5, people=10_000, days=400, dt=0.1):
    can_catch, ill, total_ill, peak = people - 10, 10.0, 10.0, 10.0
    for _ in range(int(days / dt)):
        new = r0 / days_ill * can_catch * ill / people * dt
        can_catch -= new
        ill += new - ill / days_ill * dt
        total_ill += new
        peak = max(peak, ill)
    return round(peak), round(total_ill)

for r0 in (0.8, 1.5, 2.0, 4.0):
    peak, total = wave(r0)
    immune = f"{1 - 1 / r0:.0%}" if r0 > 1 else "none"
    print(f"R0 {r0}: at most {peak:5} ill at once, {total:5} in all, immune share needed: {immune}")

# The question the model is good for: what do 20% fewer contacts change?
print("R0 2.0 with 20% fewer contacts:", wave(2.0 * 0.8))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
R0 0.8: at most    10 ill at once,    49 in all, immune share needed: none
R0 1.5: at most   639 ill at once,  5845 in all, immune share needed: 33%
R0 2.0: at most  1547 ill at once,  7983 in all, immune share needed: 50%
R0 4.0: at most  4077 ill at once,  9811 in all, immune share needed: 75%
R0 2.0 with 20% fewer contacts: (821, 6436)
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-mathematical-modeling-of-biological-systems)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **تاخیر رو از ۳ ساعت به ۱ ساعت کم کن.**

  ``` default
  - (3, 6), (3, 1)]
  + (1, 6), (3, 1)]
  ```

  موج‌ها هنوز هستن ولی کوچیک‌تر: از ۰٫۵۹ تا ۱٫۴۷ به‌جای ۰٫۱۳ تا ۱٫۹۳.

  قبل از عوض کردن یه عدد بگو منتظر چی هستی. مدل وقتی بیشتر یادت می‌ده که با حدست جور درنیاد.

- **۲۰٪ تماس کمتر رو روی یه بیماری ضعیف‌تر با R0 برابر ۱٫۲ امتحان کن.**

  ``` default
  - wave(2.0 * 0.8)
  + wave(1.2 * 0.8)
  ```

  موجی در کار نیست: هیچ‌وقت بیشتر از ۱۰ بیمار هم‌زمان نداری و کلا ۱۹۸ نفر. با R0 برابر ۲، همین کار هنوز ۶۴۳۶ بیمار می‌ذاشت.

  یه کار یکسان می‌تونه کافی باشه یا تقریبا بی‌فایده. بستگی داره کدوم طرف عدد یک بیفتی.

- **همه قطعه‌ها رو آب‌دوست کن.**

  ``` default
  - chain = "OwOwwOwO"
  + chain = "wwwwwwww"
  ```

  بهترین شکل ۰ امتیاز می‌گیره، پس زنجیر صاف هم به خوبی بقیه‌ست. چیزی جمعش نمی‌کنه.

  قانون سر جاش بود، ولی این توالیه که تعیین می‌کنه به کار بیاد یا نه. مدل نشونت می‌ده کار رو کی انجام می‌ده.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`6-modeling-simulation/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/6-modeling-simulation/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4.

## خودت امتحان کن

**ساختار.** یه پروتئین رو هم توی [پایگاه آلفافولد](https://alphafold.ebi.ac.uk/) و هم توی [بانک داده پروتئین (PDB)](https://www.rcsb.org/) پیدا کن. یکی رو روی اون یکی بذار و ببین کجا فرق دارن.

**حلقه.** همون حلقه تاخیردار بالا رو توی ده خط کد بنویس. یه عدد رو عوض کن و ببین موج‌ها از کجا شروع می‌شن.

**درخت.** با چند توالی یه درخت کوچیک بساز. یکی رو کنار بذار و ببین کدوم شاخه‌ها جابه‌جا می‌شن.

## منبع رو بخون

- [A synthetic oscillatory network of transcriptional regulators](https://doi.org/10.1038/35002125)

  Elowitz, Leibler. Nature, 2000

  همون باکتری‌های چشمک‌زن.

- [Network motifs: theory and experimental approaches](https://doi.org/10.1038/nrg2102)

  Alon. Nature Reviews Genetics, 2007

  حلقه‌های کوچیکی که توی سلول‌های زنده بارها تکرار می‌شن.

- [The Protein-Folding Problem, 50 Years On](https://doi.org/10.1126/science.1219021)

  Dill, MacCallum. Science, 2012

  چرا تاخوردن پروتئین سوال سختی بود.

- [Highly accurate protein structure prediction with AlphaFold](https://doi.org/10.1038/s41586-021-03819-2)

  Jumper and others. Nature, 2021

  مدلی که زیست‌شناسی ساختاری رو عوض کرد.

- [Molecular Dynamics Simulation for All](https://doi.org/10.1016/j.neuron.2018.08.011)

  Hollingsworth, Dror. Neuron, 2018

  کامپیوتر چطور پروتئین‌ها رو به حرکت درمیاره، برای کسی که فیزیک نخونده.

- [Molecular phylogenetics: principles and practice](https://doi.org/10.1038/nrg3186)

  Yang, Rannala. Nature Reviews Genetics, 2012

  درخت‌ها چطور ساخته می‌شن و کجا اشتباه می‌کنن.

- [A contribution to the mathematical theory of epidemics](https://doi.org/10.1098/rspa.1927.0118)

  Kermack, McKendrick. Proceedings of the Royal Society A, 1927

  مقاله اصلی پشت منحنی همه‌گیری بالا.

### ابزارها، دوره‌ها و کتاب‌ها

این فهرست به انگلیسیه.

### Molecular Modeling and Dynamics

#### Key Concepts

- Protein Structure Prediction
- Molecular Docking
- Molecular Dynamics Simulations
- Free Energy Calculations
- Protein-Ligand Interactions

#### Recommended Resources

- **Tools and Software**:
  - [GROMACS](https://www.gromacs.org/) - Molecular Dynamics
  - [AutoDock](http://autodock.scripps.edu/) - Molecular Docking
  - [PyMOL](https://pymol.org/) - Molecular Visualization
  - [AMBER](https://ambermd.org/) - Molecular Dynamics
- **Learning Resources**:
  - [GROMACS Tutorials](https://tutorials.gromacs.org/)

### Systems Biology

#### Key Concepts

- Mathematical Modeling of Biological Systems
- Network Analysis
- Dynamic Systems
- Metabolic Network Modeling
- Cell Signaling Networks

#### Recommended Resources

- **Tools and Software**:
  - [COPASI](https://copasi.org/) - Biochemical Network Simulator
  - [CellDesigner](https://www.celldesigner.org/) - Network Modeling
  - [SBML](http://sbml.org/) - Systems Biology Markup Language
  - [BioNetGen](https://bionetgen.org/) - Rule-based Modeling
- **Learning Resources**:

### Computational Ecology, Evolution and Phylogenetics

#### Key Concepts

- Phylogenetic Tree Construction
- Population Genetics
- Evolutionary Analysis
- Ecological Modeling
- Species Distribution Modeling

#### Recommended Resources

- **Tools and Software**:
  - [BEAST2](https://www.beast2.org/) - Bayesian Evolutionary Analysis
  - [RAxML](https://cme.h-its.org/exelixis/web/software/raxml/) - Phylogenetic Analysis
  - [BEAST](https://beast.community/) - Bayesian Evolutionary Analysis
  - [PhyloBayes](http://www.phylobayes.org/) - Bayesian Phylogenetic Inference
- **Learning Resources**:

### Computational Pharmacology and Drug Design

#### Key Concepts

- Structure-Based Drug Design
- Virtual Screening
- ADME/Tox Prediction
- Pharmacophore Modeling
- Drug-Target Interactions

#### Recommended Resources

- **Tools and Software**:
  - [OpenEye](https://www.eyesopen.com/) - Drug Design Software
  - [Schrödinger](https://www.schrodinger.com/) - Drug Discovery Platform
  - [MOE](https://www.chemcomp.com/) - Molecular Operating Environment
  - [RDKit](https://www.rdkit.org/) - Cheminformatics Toolkit
- **Learning Resources**:

### Mathematical Modeling of Biological Systems

#### Key Concepts

- Differential Equations
- Stochastic Modeling
- Agent-Based Modeling
- Spatial Modeling
- Multi-Scale Modeling

#### Recommended Resources

- **Tools and Software**:
  - [MATLAB](https://www.mathworks.com/products/matlab.html) - Numerical Computing
  - [Python SciPy](https://scipy.org/) - Scientific Computing
  - [R](https://www.r-project.org/) - Statistical Computing
  - [NetLogo](https://ccl.northwestern.edu/netlogo/) - Agent-Based Modeling
- **Learning Resources**:
