---
title: "طراحی زیستی"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/specialized-topics.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/specialized-topics.html>

# می‌شه از قطعه‌های آماده طبیعت چیز تازه‌ای ساخت؟

گاهی بله. بخش سختش اینه که بفهمیم واقعا کار می‌کنه یا نه.

## یه عقاب، یه شیر و یه فکر.

سنگ‌تراش‌های [تخت‌جمشید](https://www.livius.org/articles/place/persepolis/) شیردال می‌ساختن: سر عقاب، بدن شیر. همه قطعه‌ها آشنا بودن. خود جانور تازه بود. قطعه‌ها رو به هم برسون.

> **میرزا: نمک خوب، شکلات خوب، ماهی خوب. با هم؟ باید بچشی!**
>
> چیزهایی که تنهایی خوبن، شاید توی یه قابلمه دعواشون بشه. سلول هم قابلمه خیلی کوچیکیه.

دو تا از این سرها رو پشت به پشت تراشیدن تا بالای ستون بشینه. توی سنگ، هر ترکیبی سر پا می‌مونه.

زیست‌شناسی مصنوعی قطعه‌های ژنی رو به هم وصل می‌کنه: یکی حس می‌کنه، یکی مثل کلیده، یکی چیزی می‌سازه. توی سلول زنده، قطعه‌ها روی هم اثر می‌ذارن. پس هر طرحی رو باید آزمایش کرد.

چرا قطعه‌ها مزاحم هم می‌شن؟ چون یه آشپزخونه مشترک دارن. هر ژن تازه از ریبوزوم و انرژی خود سلول مصرف می‌کنه، پس سلول کندتر رشد می‌کنه و سلول‌هایی که مدارت رو از دست دادن جا رو می‌گیرن. یه کلید هم ممکنه کنار یه همسایه دیگه جور دیگه‌ای رفتار کنه. برای همین مهندس‌ها توی یه چرخه کار می‌کنن: طراحی، ساخت، آزمایش، یادگیری. مدل بهشون می‌گه از هزار حالت، اول کدوم رو بسازن.

<img src="figures/griffin-fa.svg" style="width:62.0%" alt="شیردالی که از عقاب و شیر ساخته می‌شه" />

``` python
# A switch made of two genes that silence each other. Every new gene also costs the cell something
def switch(a, b, push_a=0.0, hours=60, dt=0.01):
    for _ in range(int(hours / dt)):
        da = 4 / (1 + b**2) + push_a - a
        db = 4 / (1 + a**2) - b
        a, b = a + da * dt, b + db * dt
    return a, b

start = switch(0.1, 3.0)
print("start:           A %.1f  B %.1f" % start)
pushed = switch(*start, push_a=4.0)
after = switch(*pushed)
print("after a push:    A %.1f  B %.1f" % after, "(it remembers)")

# Cells that lose the circuit grow 10% faster. After some generations they rule
with_circuit, without = 0.999, 0.001
for generation in range(1, 101):
    without *= 1.1
    if generation % 50 == 0:
        print(f"generation {generation}: {with_circuit / (with_circuit + without):.0%} still carry it")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
start:           A 0.3  B 3.7
after a push:    A 3.7  B 0.3 (it remembers)
generation 50: 89% still carry it
generation 100: 7% still carry it
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb#scrollTo=section-synthetic-biology)

## جست‌وجو و برش.

کریسپر یه راهنمای کوتاه همراه داره. راهنما روی دی‌ان‌ای (DNA) حرکت می‌کنه و دنبال جفتش می‌گرده. اون رو بکش. راهنمای واقعی ۲۰ حرف داره و این یکی ۱۰ حرف.

> **میرزا: پستچی هم اسم درست روی در می‌خواد هم زنگ. زنگ نباشه، نامه نمی‌ده.**
>
> راهنما همون اسمه و GG زنگ. ولی خیابونی با اسم تقریبا همون هم ممکنه نامه‌ات رو بگیره!

همه حرف‌ها جور شدن و حرف‌های GG هم درست کنارش هستن. هر دو لازمه. اون‌وقت پروتئین Cas9 همین‌جا رو می‌بره.

این دو حرف بخشی از PAM هستن که می‌نویسنش NGG: هر حرفی، بعد G و G. کس۹ (Cas9) اول دنبال PAM می‌گرده، بعد دی‌ان‌ای رو باز می‌کنه و مقایسه می‌کنه. سه حرف قبل از اون، هر دو رشته رو می‌بره. بعدش کار خود سلوله. معمولا با عجله دو سر رو می‌چسبونه و چند حرف کم یا زیاد می‌کنه و ژن خراب می‌شه. اگه یه الگو بهش بدی، بعضی سلول‌ها از روش کپی می‌کنن و تغییر دقیق می‌سازن، ولی تعدادشون کمتره.

> **میرزا: کلیدی که برای در خونه تو ساختن شاید در همسایه‌ای رو هم که تقریبا همون شکله باز کنه.**
>
> در دقیق فقط یکیه. خطرناک‌ها فقط یه دندونه فرق دارن. برای همین هم قبل و هم بعدش همه رو نگاه می‌کنن.

ژنوم انسان سه میلیارد حرف داره. ممکنه جای دیگه‌ای هم تقریبا جور باشه و اون هم بریده بشه. پیدا کردن همچین جاهایی کار کامپیوتره.

یه توالی ۲۰ حرفی به اندازه کافی کمیابه: ۴ که بیست بار در خودش ضرب بشه حدود یک تریلیونه، خیلی بیشتر از ژنوم. خطر از کپی کامل نیست، از شبیه‌هاست. کس۹ خیلی وقت‌ها یکی دو حرف اشتباه یا بیشتر رو هم قبول می‌کنه، بیشتر از همه توی سری که از PAM دورتره. برنامه فهرست این جاها رو می‌ده، ولی این فهرست پیش‌بینیه. بعدش آزمایشگاه باید دی‌ان‌ای سلول‌های ویرایش‌شده رو بخونه و ببینه.

<img src="figures/guide-fa.svg" style="width:62.0%" alt="راهنمایی که توی DNA دنبال جفتش می‌گرده" />

``` python
guide = "GACGTTACCA"                       # a real guide has 20 letters
dna = "TTGACGTTACCATGGCATTAGACGTAACCAAGGTTCGACGTTACCATCAGG"

def matches(dna, guide, allowed=2):
    n = len(guide)
    for i in range(len(dna) - n - 2):
        place, pam = dna[i:i + n], dna[i + n:i + n + 3]
        wrong = sum(a != b for a, b in zip(place, guide))
        if wrong <= allowed:
            yield i, place, pam, wrong

for i, place, pam, wrong in matches(dna, guide):
    if pam[1:] == "GG":                    # the PAM is NGG
        print(f"{i:2} {place} {pam}  wrong letters: {wrong}  cut after letter {i + len(guide) - 3}")
    else:
        print(f"{i:2} {place} {pam}  wrong letters: {wrong}  no PAM, no cut")

print(f"different words of 20 letters: {4**20:,}")
# Search the other strand too before you use a guide
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
 2 GACGTTACCA TGG  wrong letters: 0  cut after letter 9
20 GACGTAACCA AGG  wrong letters: 1  cut after letter 27
36 GACGTTACCA TCA  wrong letters: 0  no PAM, no cut
different words of 20 letters: 1,099,511,627,776
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb#scrollTo=section-genetic-engineering)

## شاگردی که جواب‌ها رو حفظ کرده بود.

نقطه‌های پر، مثال‌هایی‌ان که مدل دیده. منحنی چیزیه که یاد گرفته. منحنی خیلی خشک، شکل داده رو از دست می‌ده.

یاد گرفتن اینجا یعنی چرخوندن پیچ‌ها. مدل عددهایی توی خودش داره که بهشون پارامتر می‌گن. یه حدس می‌زنه، اندازه می‌گیره چقدر اشتباه کرده و هر پیچ رو یه ذره توی جهتی می‌چرخونه که اشتباه کمتر بشه. بعد از دورهای زیاد، منحنی به سمت نقطه‌ها خم می‌شه. منحنی سفت پیچ‌های کمی داره. یه شبکه عمیق می‌تونه میلیون‌ها پیچ داشته باشه.

> **میرزا: یکی جواب‌های امتحان پارسال رو حفظ کرده. امسال سوال‌ها عوض شده!**
>
> از مخ اعظم چیزی بپرس که تا حالا ندیده. قبلش نمره خوبش معنی نداره.

یه‌کم آزادترش بذار، از همه نقطه‌ها رد می‌شه. ولی نقطه‌های توخالی رو ببین که هیچ‌وقت ندیده. اونجا خیلی بدتر شده. به جای یاد گرفتن، حفظ کرده. اسمش [بیش‌برازش](https://scikit-learn.org/stable/modules/cross_validation.html) هست.

نقطه‌ها هم الگو دارن هم سروصدا، یعنی اتفاق‌های کوچیک اندازه‌گیری. منحنی‌ای که زیادی آزاده هر دو رو یاد می‌گیره. وقتی خطا روی نقطه‌های آموزش هنوز پایین میاد ولی روی نقطه‌های پنهون شروع به بالا رفتن می‌کنه، می‌فهمی. باید همون‌جا وایسی. درمان‌های دیگه: داده بیشتر، مدل ساده‌تر، یا جریمه برای پیچ‌هایی که زیادی چرخیدن، که بهش منظم‌سازی (regularisation) می‌گن.

> **میرزا: دانش‌آموزی که جواب‌ها رو حفظ کرده توی امتحان قبلی می‌درخشه و توی امتحان تازه خراب می‌کنه.**
>
> سوال‌های پارسال رو به هر دو بده، فرقشون معلوم نمی‌شه. فقط سوالی که کسی ندیده نشون می‌ده کی فهمیده.

پس بخشی از داده رو کنار بذار و آخر کار با اون امتحان کن. توی زیست‌شناسی، یه بیمار یا یه آزمایش کامل رو کنار بذار، نه فقط چند سلول رو.

پنهون کردن داده رو راحت می‌شه اشتباه انجام داد. اگه سلول‌های یه بیمار رو بین آموزش و آزمون تقسیم کنی، مدل می‌تونه به‌جای بیماری، خود بیمار رو بشناسه. اگه بهترین ژن‌ها رو از روی کل داده انتخاب کنی و بعد تقسیم کنی، جواب از قبل لو رفته. قانونش ساده‌ست: هر چیزی که یاد می‌گیره، حتی انتخاب ژن‌ها و مقیاس کردن، فقط بخش آموزش رو می‌بینه. داده آزمون فقط یه بار باز می‌شه.

<img src="figures/overfit-fa.svg" style="width:62.0%" alt="منحنی‌ای که نقطه‌ها رو حفظ می‌کنه" />

``` python
import numpy as np

rng = np.random.default_rng(4)
x = np.sort(rng.uniform(-1, 1, 40))
y = np.sin(3 * x) + rng.normal(0, 0.25, 40)       # a pattern plus noise

hidden = np.zeros(40, bool)
hidden[rng.choice(40, 25, replace=False)] = True   # keep 25 points away from the model

def error(knobs, points):
    curve = np.polynomial.Polynomial.fit(x[~hidden], y[~hidden], knobs, domain=[-1, 1])
    return np.sqrt(np.mean((curve(x[points]) - y[points]) ** 2))

for knobs in (1, 3, 8):
    seen, new = error(knobs, ~hidden), error(knobs, hidden)
    print(f"degree {knobs}: error on seen points {seen:.2f}, on hidden points {new:.2f}")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
degree 1: error on seen points 0.46, on hidden points 0.53
degree 3: error on seen points 0.19, on hidden points 0.25
degree 8: error on seen points 0.18, on hidden points 0.32
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb#scrollTo=section-artificial-intelligence)

## جواب آزمایشت مثبته. بیماری؟

هزار نفر آزمایش می‌دن. آزمایش از هر ۱۰۰ بیمار ۹۰ نفر رو پیدا می‌کنه و از هر ۱۰۰ آدم سالم فقط درباره ۵ نفر اشتباه می‌کنه. خوب به نظر می‌رسه.

این دو عدد اسم دارن. حساسیت (sensitivity) سهم بیمارهاییه که آزمایش پیدا می‌کنه، اینجا ۹۰ درصد. ویژگی (specificity) سهم آدم‌های سالمیه که کاری بهشون نداره، اینجا ۹۵ درصد. هر دو مال خود آزمایشن. هیچ‌کدوم جواب کسی رو نمی‌ده که برگه توی دستشه: «جوابم مثبته. چقدر احتمال داره بیمار باشم؟» جواب اون سوال ارزش اخباری مثبت (positive predictive value) هست.

> **میرزا: دروازه دم فروشگاه بوق می‌زنه. بیشتر کسایی که بوقش رو درمیارن دزد نیستن، فقط ما خیلی زیادیم.**
>
> دزد کم، فروشگاه شلوغ: کلی بوق الکی. جواب آزمایش خودت رو با دکتر حرف بزن، نه با ربات.

ولی بیماری کم‌یابه. پنج نفر از هر صد آدم سالم، نقطه‌های طلایی خیلی بیشتری از نارنجی می‌سازه. بیشتر جواب‌های مثبت اشتباه‌ان.

آدم بشمر، نه درصد. فرض کن از ۱۰۰۰ نفر ۱۰ نفر بیمارن. آزمایش ۹ تاشون رو پیدا می‌کنه. از ۹۹۰ آدم سالم هم ۵ درصد رو اشتباهی علامت می‌زنه، حدود ۵۰ نفر. پس ۵۹ نفر جواب مثبت دارن و ۹ نفرشون بیمارن: حدود ۱۵ درصد. برای همین بعد از اولین جواب مثبت، یه آزمایش دوم و متفاوت می‌گیرن، و برای همین آزمایش گرفتن از همه برای یه بیماری کمیاب می‌تونه ضرر داشته باشه.

> **میرزا: یه آژیر دود خیلی خوب توی شهری که آتیش‌سوزی نداره، فقط برای نون سوخته زنگ می‌زنه.**
>
> آژیر بد نیست. آتیش‌سوزی فقط از نون سوخته کمیاب‌تره. پس وقتی زنگ زد اول نگاه کن، بعد بدو.

بیماری رو رایج‌تر کن. آزمایش دقیقا همونه، ولی حالا جواب مثبت معنای بیشتری داره. همیشه بپرس: این بیماری چقدر رایجه؟

حالا بذار از ۱۰۰۰ نفر ۳۰۰ نفر بیمار باشن. آزمایش ۲۷۰ نفر رو پیدا می‌کنه و از ۷۰۰ آدم سالم ۳۵ نفر رو اشتباهی علامت می‌زنه. حالا جواب مثبت توی ۲۷۰ نفر از ۳۰۵ نفر یعنی بیماری، حدود ۸۹ درصد. همون لوله، همون ماده. این قانون بیزه با لباس خونه: باوری که قبلا داشتی، با چیزی که دیدی به‌روز می‌شه. همین حساب می‌گه به برنامه‌ای که توی ژنوم دنبال جهش کمیاب می‌گرده چقدر اعتماد کنی.

<img src="figures/rare-fa.svg" style="width:62.0%" alt="آزمایشی خوب برای یه بیماری کم‌یاب" />

``` python
def positive_means(ill, people=1000, sensitivity=0.90, specificity=0.95):
    healthy = people - ill
    true_alarm = ill * sensitivity
    false_alarm = healthy * (1 - specificity)
    return true_alarm, false_alarm, true_alarm / (true_alarm + false_alarm)

for ill in (10, 100, 300):
    t, f, share = positive_means(ill)
    print(f"{ill:3} ill of 1,000: {t:.0f} true and {f:.1f} false alarms -> ill if positive: {share:.0%}")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
 10 ill of 1,000: 9 true and 49.5 false alarms -> ill if positive: 15%
100 ill of 1,000: 90 true and 45.0 false alarms -> ill if positive: 67%
300 ill of 1,000: 270 true and 35.0 false alarms -> ill if positive: 89%
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb#scrollTo=section-clinical-bioinformatics)

## یه قرص، دو بدن.

همون قرص، هر دوازده ساعت. توی این بدن، مقدار دارو توی بازه مفید می‌مونه.

هر دوز سطح دارو رو بالا می‌بره و بدن هر ساعت سهم ثابتی ازش رو کم می‌کنه، برای همین از نیمه‌عمر حرف می‌زنیم. بعد از حدود پنج نیمه‌عمر دوز منظم، ورودی و خروجی برابر می‌شن. همون حوض درس مدل‌هاست. بازه مفید دو لبه داره: پایین‌تر از اون دارو کم اثر می‌کنه و بالاتر از اون ضرر شروع می‌شه.

> **میرزا: یه قهوه ساعت پنج: من مثل سنگ می‌خوابم، همسایه نصف شب سقف رو رنگ می‌کنه!**
>
> همون فنجون، دو تا بدن. پس مقدار داروی کسی رو کپی نکن، از دکتر بپرس.

بعضی‌ها نسخه‌ای از یه ژن دارن که دارو رو آهسته پاک می‌کنه. دارو روی هم جمع می‌شه و می‌تونه آسیب بزنه.

خیلی از داروها رو آنزیم‌های کبدی به اسم سیتوکروم P450 از بدن پاک می‌کنن. ژن CYP2D6 نسخه‌هایی داره که اصلا کار نمی‌کنن و بعضی آدم‌ها هم چند نسخه اضافه از نوع سالمش دارن. اگه سرعت پاک شدن نصف بشه، سطح پایدار با همون قرص حدود دو برابر می‌شه. این مشکل دوزه، نه اشتباه بودن دارو.

> **میرزا: هر ساعت یه لیوان آب می‌ریزی توی ظرفشویی. توی یه خونه خوب خالی می‌شه، توی اون یکی راه آب نصفه گرفته.**
>
> همون لیوان، همون ساعت، و فقط یه آشپزخونه رو آب برمی‌داره. راهش لیوان کوچیک‌تره، نه یه نوشیدنی دیگه.

بعضی‌ها هم اون‌قدر زود پاکش می‌کنن که تقریبا اثر نداره. برای بعضی داروها، همین حالا هم آزمایش ژنتیک به پزشک کمک می‌کنه دوز رو انتخاب کنه.

بعضی وقت‌ها قصه برعکسه. کدئین خودش اثر کمی داره؛ CYP2D6 اون رو به مورفین تبدیل می‌کنه. کسی که ژنش خاموشه دردش آروم نمی‌شه و کسی که چند نسخه اضافه داره ممکنه از یه دوز معمولی مقدار خطرناکی بگیره. پس «تند» و «کند» فقط برای یه داروی مشخص خوب یا بد هستن. ژن هم فقط یه بخش جوابه. سن، کلیه، داروهای دیگه و حتی آب گریپ‌فروت هم مهمن. هیچ‌وقت خودسرانه دوز رو عوض نکن.

<img src="figures/dose-fa.svg" style="width:62.0%" alt="یه دوز توی بدن کند و بدن تند" />

``` python
import math

def level(half_life, dose=100, every=12, days=10, low=60, high=250):
    left = 0.5 ** (every / half_life)          # the share that stays until the next pill
    before = 0.0
    for _ in range(days * 24 // every):
        after = before + dose                  # just after the pill
        before = after * left                  # just before the next one
    if after > high:
        verdict = "too high"
    elif before < low:
        verdict = "too low before the next pill"
    else:
        verdict = "in the helpful range"
    return round(before), round(after), verdict

for name, half_life in [("usual", 12), ("slow", 24), ("fast", 4)]:
    print(name, "body:", level(half_life))

# Half the clearance, twice the average level
print("average level, usual and slow:",
      [round(100 / 12 / (math.log(2) / h)) for h in (12, 24)])
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
usual body: (100, 200, 'in the helpful range')
slow body: (241, 341, 'too high')
fast body: (14, 114, 'too low before the next pill')
average level, usual and slow: [144, 289]
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb#scrollTo=section-personalized-medicine)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **کاری کن آزمایش فقط برای ۱ نفر از هر ۱۰۰۰ آدم سالم اشتباه کنه.**

  ``` default
  - specificity=0.95
  + specificity=0.999
  ```

  برای بیماری نادر، جواب مثبت حالا یعنی ۹۰٪ به‌جای ۱۵٪. به اینکه چند بیمار رو پیدا می‌کنه دست نزدیم.

  برای چیز نادر، هشدار اشتباه همه‌چیز رو تعیین می‌کنه. قبل از تعریف کردن از حساسیت، ویژگی (specificity) رو بپرس.

- **به مدل به‌جای درجه ۸، درجه ۱۲ آزادی بده.**

  ``` default
  - (1, 3, 8)
  + (1, 3, 12)
  ```

  روی نقطه‌هایی که دیده خطا می‌شه ۰٫۰۴. روی نقطه‌های پنهان می‌ترکه و به حدود ۳۲۰ می‌رسه.

  قشنگ‌ترین عدد همونیه که دروغ می‌گه. برای همین باید بدونی مدل کدوم داده‌ها رو قبلا دیده.

- **مدار رو ارزون‌تر کن: سلول‌های بدون مدار فقط ۲٪ تندتر رشد کنن.**

  ``` default
  - without *= 1.1
  + without *= 1.02
  ```

  بعد از ۱۰۰ نسل، ۹۹٪ هنوز مدار رو دارن. با ۱۰٪ فقط ۷٪ مونده بودن.

  یه طرح می‌تونه درست باشه و باز هم ناپدید بشه، چون تکامل هم اون رو می‌خونه. همیشه هزینه چیزی رو که اضافه می‌کنی حساب کن.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`7-specialized-topics/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/7-specialized-topics/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4.

## خودت امتحان کن

یه طراحی منتشرشده پیدا کن، مثلا یه پروتئین کوچیک یا یه کلید ژنی. قبل از خوندن نتیجه بنویس چی رو موفقیت حساب می‌کنی.

بعد اون رو با ساده‌ترین چیزی که ممکن بود جواب بده مقایسه کن.

## منبع رو بخون

- [A Programmable Dual-RNA-Guided DNA Endonuclease in Adaptive Bacterial Immunity](https://doi.org/10.1126/science.1225829)

  Jinek and others. Science, 2012

  مقاله‌ای که دفاع باکتری رو به یه ابزار تبدیل کرد.

- [A brief history of synthetic biology](https://doi.org/10.1038/nrmicro3239)

  Cameron, Bashor, Collins. Nature Reviews Microbiology, 2014

  این حوزه چطور بزرگ شد، به شکل یه داستان.

- [Deep learning: new computational modelling techniques for genomics](https://doi.org/10.1038/s41576-019-0122-6)

  Eraslan and others. Nature Reviews Genetics, 2019

  یادگیری عمیق برای کسی که ژن‌ها رو می‌شناسه.

- [Medicine’s Uncomfortable Relationship With Math](https://doi.org/10.1001/jamainternmed.2014.1059)

  Manrai and others. JAMA Internal Medicine, 2014

  همون سوال جواب مثبت، توی یه بیمارستان واقعی. بیشتر جواب‌ها اشتباه بود.

- [CPIC: Clinical Pharmacogenetics Implementation Consortium](https://doi.org/10.1038/clpt.2010.279)

  Relling, Klein. Clinical Pharmacology & Therapeutics, 2011

  گروهی که نتیجه ژن‌ها رو به راهنمای دوز تبدیل می‌کنه.

- [De novo design of protein structure and function with RFdiffusion](https://doi.org/10.1038/s41586-023-06415-8)

  Watson and others. Nature, 2023

  پروتئین‌هایی که هیچ‌وقت وجود نداشتن؛ با مدل طراحی و توی آزمایشگاه امتحان شدن.

### ابزارها، دوره‌ها و کتاب‌ها

این فهرست به انگلیسیه.

### Artificial Intelligence

See [Research in the AI era](https://arashabadi.github.io/patoq/fa/research-directions.html) for recent evidence, competing perspectives and the implications for learning bioinformatics.

#### Key Concepts

- Machine Learning in Bioinformatics
- Deep Learning for Genomics
- Natural Language Processing
- Computer Vision in Biology
- Reinforcement Learning

#### Recommended Resources

- **Tools and Software**:
  - [TensorFlow](https://www.tensorflow.org/) - Deep Learning Framework
  - [PyTorch](https://pytorch.org/) - Machine Learning Library
  - [scikit-learn](https://scikit-learn.org/) - Machine Learning in Python
  - [Keras](https://keras.io/) - Deep Learning API
- **Learning Resources**:

### Clinical Bioinformatics

#### Key Concepts

- Clinical Genomics
- Precision Medicine
- Medical Imaging Analysis
- Clinical Decision Support
- Healthcare Data Integration

#### Recommended Resources

- **Tools and Software**:
  - [OMIM](https://www.omim.org/) - Online Mendelian Inheritance in Man
  - [ClinVar](https://www.ncbi.nlm.nih.gov/clinvar/) - Clinical Variants Database
  - [cBioPortal](https://www.cbioportal.org/) - Cancer Genomics
  - [Monarch Initiative](https://monarchinitiative.org/) - Disease Analysis
- **Learning Resources**:

### Agricultural Bioinformatics

#### Key Concepts

- Plant Genomics
- Crop Improvement
- Agricultural Metagenomics
- Plant-Microbe Interactions
- Agricultural Biotechnology

#### Recommended Resources

- **Tools and Software**:
  - [Ensembl Plants](https://plants.ensembl.org/) - Plant Genomics
  - [Gramene](https://www.gramene.org/) - Plant Comparative Genomics
  - [Phytozome](https://phytozome.jgi.doe.gov/) - Plant Genomics
  - [PlantGDB](http://www.plantgdb.org/) - Plant Genome Database
- **Learning Resources**:

### Synthetic Biology

#### Key Concepts

- DNA Synthesis
- Genetic Circuit Design
- Metabolic Engineering
- Cell-Free Systems
- Bioprinting

#### Recommended Resources

- **Tools and Software**:
  - [SnapGene](https://www.snapgene.com/) - Molecular Biology Software
  - [Benchling](https://www.benchling.com/) - Molecular Biology Platform
  - [iGEM](https://igem.org/) - Synthetic Biology Competition
  - [SynBioHub](https://synbiohub.org/) - Synthetic Biology Repository
- **Learning Resources**:

### Personalized Medicine

#### Key Concepts

- Pharmacogenomics
- Individualized Treatment
- Patient Stratification
- Biomarker Discovery
- Clinical Decision Making

#### Recommended Resources

- **Tools and Software**:
  - [PharmGKB](https://www.pharmgkb.org/) - Pharmacogenomics Knowledge Base
  - [CPIC](https://cpicpgx.org/) - Clinical Pharmacogenetics Implementation Consortium
  - [DGIdb](https://www.dgidb.org/) - Drug-Gene Interaction Database
  - [OncoKB](https://www.oncokb.org/) - Precision Oncology Knowledge Base
- **Learning Resources**:

### Environmental Bioinformatics & Epidemiology

#### Key Concepts

- Environmental Genomics
- Disease Surveillance
- Pathogen Tracking
- Environmental Monitoring
- Public Health Informatics

#### Recommended Resources

- **Tools and Software**:
  - [NCBI Pathogen Detection](https://www.ncbi.nlm.nih.gov/pathogens/) - Pathogen Analysis
  - [GISAID](https://www.gisaid.org/) - Global Initiative on Sharing All Influenza Data
  - [BV-BRC](https://www.bv-brc.org/) - Bacterial and Viral Bioinformatics Resource Center
  - [EpiCollect](https://five.epicollect.net/) - Field Data Collection
- **Learning Resources**:

### Biomolecular Engineering

#### Key Concepts

- Protein Engineering
- Enzyme Design
- Biomaterials
- Bioprocessing
- Metabolic Engineering

#### Recommended Resources

- **Tools and Software**:
  - [Rosetta](https://www.rosettacommons.org/) - Protein Structure Prediction
  - [FoldX](http://foldxsuite.crg.eu/) - Protein Design
  - [PyRosetta](https://www.pyrosetta.org/) - Python Interface to Rosetta
  - [Modeller](https://salilab.org/modeller/) - Protein Structure Modeling
- **Learning Resources**:

### Genetic Engineering

#### Key Concepts

- CRISPR-Cas9
- Gene Editing
- Genome Engineering
- Synthetic Biology
- Genetic Modification

#### Recommended Resources

- **Tools and Software**:
  - [CRISPOR](http://crispor.tefor.net/) - CRISPR Design Tool
  - [CHOPCHOP](https://chopchop.cbu.uib.no/) - CRISPR Target Design
  - [GuideScan](https://guidescan.com/) - CRISPR Guide RNA Design
- **Learning Resources**:
