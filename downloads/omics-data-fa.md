---
title: "شمردن مولکول‌ها"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/omics-data.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/omics-data.html>

# سلول الان داره چی کار می‌کنه؟

مولکول‌هاش رو بشمار و عددها رو توی جدول بذار. هر نوع مولکول بخش دیگه‌ای از داستان رو می‌گه.

## کاخی که همه‌چیز رو می‌شمرد.

بیا به [گل‌نوشته‌های تخت‌جمشید](https://persepolistablets.blogspot.com/) نگاه کنیم. بعضی‌هاشون سهم خوراک آدم‌ها رو ثبت کردن. اگه یه دسته فاکتور خرید دستت بود، چطور با یه نگاه مقایسه‌شون می‌کردی؟

بایگانی تخت‌جمشید یه درس دیگه هم برامون داره: کامل نبود. ما فقط لوح‌هایی رو می‌خونیم که باقی موندن. هر شمارشی توی زیست‌شناسی همین مشکل رو داره. تو خود سلول رو نمی‌بینی، فقط بخشی ازش رو می‌بینی که روشت تونسته بگیره.

> **میرزا: فیش خرید می‌گه طرف چی خریده، نه اینکه چقدر گرسنه‌ست.**
>
> هر ردیف، فیش یه سلوله. بعضی فیش‌ها نصفه پاره‌ان، پس چیزی که نیست شاید روی همون نصفه گم‌شده بوده.

یه لوح چیز زیادی نمی‌گه. ولی اگه اون‌ها رو توی جدول بذاری، هر گروه یه سطر و هر خوراک یه ستون، می‌بینی اونجا چطور کار می‌کرده. این عددها ساختگی‌ان.

حالا توی مثال [توالی‌یابی آران‌ای تک‌سلولی (scRNA-seq)](https://doi.org/10.15252/msb.20188746) من هر سلول رو توی یه ردیف و هر ژن رو توی یه ستون گذاشتم. هر عدد شمارش ثبت‌شده برای همون ژن توی همون سلوله.

یه مولکول چطور می‌شه یه عدد؟ هر سلول توی یه قطره خیلی کوچیک باز می‌شه. از روی هر آران‌ای یه نسخه دی‌ان‌ای می‌سازن و دو برچسب بهش می‌زنن: یکی می‌گه مال کدوم سلوله و اون یکی خود همون مولکول رو نشونه می‌کنه تا کپی‌هاش دوباره شمرده نشن. به برچسب دوم UMI می‌گن. یه سلول پستاندار صدها هزار آران‌ای پیام‌رسان داره و روش فقط بخشی رو می‌گیره، خیلی وقت‌ها حدود ۵ تا ۳۰ درصد. پس صفر می‌تونه یعنی «نبود» یا «بود، ولی از دستمون رفت».

قبل از مقایسه دو سطر بپرس توی هرکدوم چقدر شمرده شده. اگه یه سلول فقط عمیق‌تر خونده شده باشه، همه عددهاش بزرگ‌ترن. اصلاح این تفاوت نرمال‌سازی اسم داره.

با عدد امتحانش کن. توی سلول A پنج هزار مولکول شمردیم که ۱۰ تاش مال یه ژن بود. توی سلول B بیست هزار تا شمردیم و ۴۰ تاش مال همون ژن. B چهار برابره؟ بر کل تقسیم کن و در ۱۰ هزار ضرب کن: هر دو می‌شن ۲۰. بعد معمولا لگاریتم می‌گیریم تا چند ژن خیلی پرکار کل تصویر رو نگیرن. ولی حواست باشه. بعضی سلول‌ها واقعا آران‌ای بیشتری دارن و این کار اون تفاوت رو پنهون می‌کنه.

> **میرزا: دو تا سبد خرید داری، یکی خیلی بزرگ‌تر. تعداد سیب‌ها رو نشمار، ببین سیب چه سهمی از سبده.**
>
> سبد A پنج هزار چیز داره و ۱۰ تا سیب. سبد B بیست هزار چیز داره و ۴۰ تا سیب. از هر ۱۰ هزار تا، هر دو ۲۰ تا سیب دارن. پس B بیشتر نداشت، فقط سبدش بزرگ‌تر بود!

<img src="figures/ledger-fa.svg" style="width:62.0%" alt="گل‌نوشته‌هایی که جدول شمارش می‌شن" />

**از شمارش تا عددی که می‌شه مقایسه کرد**

``` math
y = \ln(1 + \frac{x}{T} \times 10^4)
```

اول سلول‌ها رو هم‌اندازه کن، بعد ژن‌های پرسروصدا رو آروم کن.

- $`x`$: مولکول‌های یه ژن که توی یه سلول شمردیم.
- $`T`$: همه مولکول‌های همین سلول با هم. سلولی که ۲۰ هزار تا داره لزوما پرکارتر نیست، بیشتر ازش گرفتیم.
- $`\frac{x}{T}`$: سهم ژن از سلول خودش. حالا سلول بزرگ و کوچیک رو می‌شه مقایسه کرد.
- $`10^4`$: ضرب در ۱۰ هزار، فقط برای عدد خوشگل‌تر. «توی هر ۱۰ هزار مولکول» راحت‌تر از ۰٫۰۰۲ خونده می‌شه.
- $`1`$: یکی اضافه می‌کنیم چون لگاریتم صفر وجود نداره و بیشتر ژن‌ها صفرن. حالا ۰ همون ۰ می‌مونه.
- $`\ln`$: لگاریتم طبیعی. عددهای بزرگ رو جمع می‌کنه تا چند تا ژن پرسروصدا بقیه رو خفه نکنن.
- $`y`$: همون عددی که رنگ‌های UMAP رو می‌سازه. یه بار دیگه ازش لگاریتم نگیر!

``` python
import numpy as np

# rows are cells, columns are genes
cells = ["A", "B"]
genes = ["gene_1", "all_other_genes"]
counts = np.array([[10, 4990],
                   [40, 19960]])

total = counts.sum(axis=1, keepdims=True)
per_10k = counts / total * 10_000
logged = np.log1p(per_10k)

for i, cell in enumerate(cells):
    print(f"cell {cell}: total {total[i, 0]:6}  raw {counts[i, 0]:3}  "
          f"per 10,000 {per_10k[i, 0]:.0f}  log {logged[i, 0]:.2f}")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
cell A: total   5000  raw  10  per 10,000 20  log 3.04
cell B: total  20000  raw  40  per 10,000 20  log 3.04
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-transcriptomics)

## اشتباهه، یا تفاوت واقعی؟

دستگاه توالی‌یاب دی‌ان‌ای (DNA) رو تکه‌تکه می‌خونه و گاهی یه حرف رو اشتباه می‌خونه. ردیف بالا توالی مرجعه. اینجا یه خوانش حرف متفاوتی داره. باورش می‌کنی؟

هر حرف یه نمره کیفیت داره که بهش Q می‌گن. Q20 یعنی یه اشتباه توی ۱۰۰ حرف، Q30 یکی توی ۱۰۰۰ و Q40 یکی توی ۱۰ هزار. هر آدم توی دو نسخه روی هم شش میلیارد حرف داره. حتی با یه اشتباه توی هر هزار حرف، اگه هر جا رو فقط یه بار بخونیم، میلیون‌ها غلط می‌مونه. برای همین هر جا رو چند بار می‌خونیم. به تعداد خوانش‌های روی هر جا عمق (depth) می‌گن.

> **میرزا: یه غلط تایپی توی یه نسخه از نامه، کار انگشت خسته‌ست. همون غلط توی نصف نسخه‌ها یعنی عمدی بوده.**
>
> تغییر واقعی هی همون‌جا تکرار می‌شه. اشتباه این‌ور اون‌ور می‌پره.

خوانش‌های بیشتری اضافه کن. اشتباه‌های خاکستری یه بار و پراکنده‌ان. حرف نارنجی مدام توی یه جا برمی‌گرده. حدود نصف خوانش‌ها اون رو دارن، انگار از یکی از والدین اومده باشه.

اینجا ۶ تا از ۱۱ خوانش حرف تازه رو دارن. اگه از یکی از والدین به ارث رسیده باشه، انتظار داریم حدود نصف باشن، پس ۶ همون چیزیه که باید ببینیم. ممکنه شش تا خطای دستگاه اتفاقی با هم یکی دربیان؟ با یه خطا توی هزار، احتمالش خیلی کمتر از یک در میلیارده. با این حال برنامه هنوز می‌تونه گول بخوره. اگه خوانش‌ها مال یه تکه شبیه توی جای دیگه ژنوم باشن، یا همه کپی یه مولکول باشن، شش خوانش شش شاهد نیستن.

> **میرزا: یه شاهد ممکنه اشتباه کنه. شش شاهد که همدیگه رو ندیدن و یه چیز می‌گن رو نمی‌شه نادیده گرفت.**
>
> ولی اگه هر شش نفر توی یه روزنامه خونده باشنش، هنوز یه شاهد داری. کپی‌های یه مولکول همون روزنامه‌ان.

تفاوت هنوز به معنی علت نیست. خود تو میلیون‌ها تفاوت کوچیک داری و بیشترشون بی‌ضررن.

هر آدم معمولا توی چهار تا پنج میلیون جا با توالی مرجع فرق داره. پس چند تای مهم رو چطور پیدا کنیم؟ می‌پرسیم این حرف بین آدم‌های سالم چقدر رایجه، پروتئینی رو عوض می‌کنه یا نه، فامیل‌های بیمار هم دارنش یا نه، و آزمایش اثری نشون می‌ده یا نه. خود توالی مرجع هم یه انسان کامل و بی‌نقص نیست. نقشه‌ایه که از روی چند نفر ساخته شده.

<img src="figures/pileup-fa.svg" style="width:62.0%" alt="خوانش‌های کوتاه روی توالی مرجع" />

``` python
from collections import Counter
from math import comb

reference = "GATTACA"
reads = ["GATTACA", "GATCACA", "GATCACA", "GATTACA", "GATCACA", "GCTTACA",
         "GATCACA", "GATTACA", "GATCACA", "GATTACA", "GATCACA"]

for i, ref in enumerate(reference):
    seen = Counter(read[i] for read in reads)
    other, n = max(((b, k) for b, k in seen.items() if b != ref),
                   key=lambda q: q[1], default=("-", 0))
    share = n / len(reads)
    call = "a real difference?" if share > 0.2 else "a mistake" if n else ""
    print(i + 1, ref, dict(seen), call)

# Six or more machine errors in 11 reads, with one error in 1,000 letters (Q30)
error = 10 ** (-30 / 10)
luck = sum(comb(11, k) * error**k * (1 - error)**(11 - k) for k in range(6, 12))
print(f"by luck: {luck:.1e}")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
1 G {'G': 11}
2 A {'A': 10, 'C': 1} a mistake
3 T {'T': 11}
4 T {'T': 5, 'C': 6} a real difference?
5 A {'A': 11}
6 C {'C': 11}
7 A {'A': 11}
by luck: 4.6e-16
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-genomics)

## صفحه بازه؟

دی‌ان‌ای بلنده. سلول اون رو دور قرقره‌های کوچیک پروتئینی می‌پیچونه. وقتی محکم بسته شده باشه، ژن داخلش در دسترس نیست.

اسم این قرقره‌ها نوکلئوزومه. دور هر کدوم ۱۴۷ حرف دی‌ان‌ای می‌پیچه، حدود یک و دو سوم دور. کل دی‌ان‌ای یه سلول انسان اگه پشت سر هم باز بشه حدود دو متره و توی هسته‌ای به اندازه چند هزارم میلی‌متر جا می‌شه. این پیچیدن فقط برای انبار کردن نیست. تعیین می‌کنه سلول چی رو می‌تونه بخونه.

> **میرزا: کتاب توی قفسه‌ته، ولی یه کش محکم دورشه.**
>
> کسی صفحه‌ای رو نکنده. فقط امروز نمی‌شه خوندش. دی‌ان‌ای بسته یعنی همین.

بازش کن. حالا دستگاه رونویسی به ژن می‌رسه و نسخه می‌سازه. اپی‌ژنومیکس نقشه جاهای باز و نشونه‌های شیمیایی کوچیک روی دی‌ان‌ای و قرقره‌هاست.

جاهای باز رو چطور پیدا می‌کنیم؟ توی روش ATAC-seq یه آنزیم هر جا دستش برسه دی‌ان‌ای رو می‌بره. جاهای باز زیاد بریده می‌شن و جاهای بسته کم، پس هر جا برش‌ها جمع شدن، صفحه بازه. نقشه نوع دوم دنبال نشونه‌های شیمیایی کوچیکه. گروه متیل روی C، وقتی بعدش G باشه و نزدیک شروع ژن، معمولا با ساکت بودن ژن همراهه. ولی باز بودن یعنی فعال بودن؟ نه. صفحه باز هنوز خونده نشده.

<img src="figures/chromatin-fa.svg" style="width:62.0%" alt="DNA فشرده که باز می‌شه" />

``` python
# Every number is the place of one ATAC-seq cut. The numbers are invented
cuts = [12, 95, 210, 404, 409, 411, 417, 420, 422, 428, 433, 436, 441, 447, 610, 790]
window = 50

piles = {}
for cut in cuts:
    start = cut // window * window
    piles[start] = piles.get(start, 0) + 1

average = len(cuts) / (800 / window)
for start in range(0, 800, window):
    n = piles.get(start, 0)
    print(f"{start:3}-{start + window - 1:3} {'#' * n:12} {'open' if n > 5 * average else ''}")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
  0- 49 #
 50- 99 #
100-149
150-199
200-249 #
250-299
300-349
350-399
400-449 ###########  open
450-499
500-549
550-599
600-649 #
650-699
700-749
750-799 #
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-epigenomics)

## تکه‌ها رو وزن کن.

آران‌ای نقشه‌ست. بیشتر کار رو پروتئین‌ها انجام می‌دن. برای پیدا کردنشون، پروتئین رو به زنجیرهای کوتاه می‌بریم و با طیف‌سنج جرمی وزن می‌کنیم.

قیچی معمولا تریپسینه، آنزیمی که بعد از قطعه‌های K و R می‌بره و تکه‌هایی با طول مناسب می‌ده. چرا از همون شمارش آران‌ای استفاده نکنیم؟ چون این دو فقط تا حدی با هم جورن. یه پروتئین می‌تونه تندتر ساخته بشه، بیشتر عمر کنه، بره یه جای دیگه، یا با یه نشونه کوچیک مثل فسفات روشن بشه که ۸۰ واحد به وزنش اضافه می‌کنه. آران‌ای هیچ‌کدوم رو نشون نمی‌ده.

> **میرزا: منو می‌گه چی می‌شه پخت. بشقاب‌های روی میز می‌گن چی پخته شده.**
>
> آران‌ای همون منوئه. اگه می‌خوای بدونی واقعا چی هست، بشقاب‌ها رو وزن کن.

هر تکه یه‌کم از قبلی بلندتره. پله وزن می‌گه چه قطعه‌ای اضافه شده: ۸۷ یعنی S، ۷۱ یعنی A، ۹۹ یعنی V و ۱۲۹ یعنی E. پله‌ها رو بخون، زنجیر رو خوندی!

شکل ما رو بخون: ۸۷، بعد ۷۱، بعد ۹۹، بعد ۱۲۹ می‌شه S-A-V-E. این عددها گرد شدن؛ دستگاه واقعی ۸۷٫۰۳ یا ۷۱٫۰۴ رو نشون می‌ده. دو قطعه، لوسین و ایزولوسین، دقیقا هم‌وزنن، پس این نردبون نمی‌تونه L رو از I جدا کنه. توی عمل یه برنامه نردبون اندازه‌گیری‌شده رو با همه نردبون‌هایی که پروتئین‌های شناخته‌شده می‌تونن بدن مقایسه می‌کنه و می‌گه همچین جفت شدنی چند وقت یه بار اشتباهه.

> **میرزا: خودت رو وزن کن، گربه رو بغل کن، دوباره وزن کن. فرقش می‌شه وزن گربه.**
>
> دستگاه خود قطعه رو نمی‌بینه. می‌بینه ۸۷ تا سنگین‌تر شد، بعد ۷۱ تا، و می‌دونه کدوم قطعه همین‌قدر وزن داره.

همین نوع دستگاه می‌تونه قندها، چربی‌ها و مولکول‌های کوچیک دیگه رو هم وزن کنه. اسم اون حوزه متابولومیکسه.

متابولیت‌ها از همه به کاری که سلول همین دقیقه می‌کنه نزدیک‌ترن. بعضی‌هاشون توی چند ثانیه عوض می‌شن، پس شاید روش منجمد کردن نمونه از روش اندازه‌گیری مهم‌تر باشه. خیلی از قله‌ها هم بی‌اسم می‌مونن. وقتی می‌خونی «۳۰۰ متابولیت پیدا کردیم»، بپرس چند تاش با نمونه خالص شناسایی شده و چند تاش فقط از روی وزن.

<img src="figures/spectrum-fa.svg" style="width:62.0%" alt="پپتیدی که با وزن تکه‌هاش خونده می‌شه" />

``` python
import re

# Weights of the blocks (monoisotopic, in daltons)
mass = {"G": 57.021, "A": 71.037, "S": 87.032, "P": 97.053, "V": 99.068, "T": 101.048,
        "L/I": 113.084, "N": 114.043, "D": 115.027, "Q": 128.059, "K": 128.095, "E": 129.043,
        "M": 131.040, "H": 137.059, "F": 147.068, "R": 156.101, "Y": 163.063, "W": 186.079}

# Each piece is one block longer than the one before
ladder = [0.0, 87.03, 158.07, 257.14, 386.18]
steps = [b - a for a, b in zip(ladder, ladder[1:])]
read = [min(mass, key=lambda block: abs(mass[block] - step)) for step in steps]
print([round(s, 2) for s in steps], "->", "".join(read))

# Trypsin cuts after K and R, but not when P comes next
protein = "MASVEKLLRPGTRSAVEK"
print(re.findall(r".*?(?:[KR](?!P)|$)", protein)[:-1])
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
[87.03, 71.04, 99.07, 129.04] -> SAVE
['MASVEK', 'LLRPGTR', 'SAVEK']
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-proteomics)

## یکی زیاد شد. بقیه کم شدن؟

چهار نوع میکروب توی یه نمونه زندگی می‌کنن. ستون چپ سهم هرکدوم رو نشون می‌ده. ستون راست مقدار واقعی رو.

> **میرزا: خاله یه تیکه کیک دیگه برمی‌داره و سهم تو از کل کم می‌شه. تیکه خودت همون‌قدره!**
>
> سهم‌ها همیشه جمعشون ۱۰۰ می‌شه. یکی بزرگ شه، انگار بقیه کم آوردن.

فقط نارنجی زیاد شد. توی ستون چپ انگار بقیه کم شدن. توی ستون راست هیچ اتفاقی براشون نیفتاده.

با عددهای ساده حسابش کن. چهار میکروب، از هر کدوم ۱۰۰ تا: سهم هر کدوم ۲۵ درصده. یکیشون می‌شه ۷۰۰ تا. حالا کل شده ۱۰۰۰، پس سهمش ۷۰ درصده و بقیه هر کدوم می‌رسن به ۱۰ درصد. حتی یه سلول هم از دست ندادن. اگه روی سهم‌ها آزمون بگیری، چهار تغییر گزارش می‌کنی. فقط یکی بوده.

> **میرزا: سهمت از کیک کمتر شد چون یه مهمون کیک گنده دوم آورد، نه چون کسی مال تو رو خورده.**
>
> ۱۰۰ گرم تو هنوز ۱۰۰ گرمه. فقط کل بزرگ شد، پس سهمت از ۲۵٪ رسید به ۱۰٪.

توالی‌یابی معمولا سهم رو می‌ده، نه مقدار رو. پس وقتی مقاله‌ای می‌گه میکروبی کم شد، بپرس: کم نسبت به چی؟

دو راه داری. اول، نسبت میکروب‌ها رو با هم مقایسه کن: نسبت اون سه تای آروم به هم توی هر دو ستون یکیه و حقیقت هم همینه. روش‌های لگاریتم نسبت دقیقا همین کار رو می‌کنن. دوم، کل رو از یه راه دیگه اندازه بگیر، مثلا با شمردن سلول‌ها یا اضافه کردن مقدار معلومی دی‌ان‌ای بیگانه. بدون این‌ها، «کم شد» فقط یعنی «سهمش کم شد».

<img src="figures/microbes-fa.svg" style="width:62.0%" alt="سهم و مقدار واقعی چهار میکروب" />

``` python
import numpy as np

names = ["orange", "gold", "green", "blue"]
before = np.array([100, 100, 100, 100])
after  = np.array([700, 100, 100, 100])     # only the first one grew

for name, b, a in zip(names, before / before.sum(), after / after.sum()):
    print(f"{name:7} share {b:.0%} -> {a:.0%}")

# Shares fell for three microbes that did not change. Their ratio did not
print("gold / green:", before[1] / before[2], "->", after[1] / after[2])

# A known amount of foreign DNA brings the real numbers back
spike = 50
seen = np.append(after, spike) / (after.sum() + spike)      # what sequencing gives
print("real amounts:", np.round(seen[:-1] / seen[-1] * spike))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
orange  share 25% -> 70%
gold    share 25% -> 10%
green   share 25% -> 10%
blue    share 25% -> 10%
gold / green: 1.0 -> 1.0
real amounts: [700. 100. 100. 100.]
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-metagenomics)

## کی همه رو به هم وصل کرده؟

ژن‌ها و پروتئین‌ها گروهی کار می‌کنن. هر خط یعنی دو تا از اون‌ها با هم کار دارن. نارنجی تقریبا همه رو می‌شناسه.

همیشه بپرس هر خط یعنی چی. می‌تونه یعنی دو پروتئین به هم می‌چسبن، دو ژن با هم کم و زیاد می‌شن، یکی اون یکی رو روشن می‌کنه، یا فقط اسم هر دو توی یه مقاله اومده. این‌ها حرف‌های خیلی متفاوتی‌ان، ولی روی اسلاید همه شکل یه خطن. دو ژن هم می‌تونن با هم بالا و پایین برن چون یه ژن سوم هر دو رو می‌گردونه، بدون اینکه به هم کاری داشته باشن.

> **میرزا: چهارراه اصلی رو ببندی کل شهر دیر می‌رسه. کوچه ما رو ببندی فقط گربه می‌فهمه.**
>
> ولی از چهارراه‌های معروف بیشتر گزارش می‌گیرن. خط زیاد شاید فقط یعنی خبرنگار زیاد!

اون رو بردار، شبکه تکه‌تکه می‌شه. به همچین نقطه‌ای هاب می‌گن. آسیب به یه هاب می‌تونه از آسیب به چند نقطه کناری مهم‌تر باشه.

به تعداد خط‌های هر نقطه درجه (degree) می‌گن. توی خیلی از شبکه‌های زیستی، بیشتر نقطه‌ها چند خط دارن و تعداد کمی خط‌های خیلی زیاد. همچین شبکه‌ای از دست رفتن یه نقطه اتفاقی رو راحت تحمل می‌کنه، ولی با رفتن هاب آسیب می‌بینه. توی شکل امتحانش کن: نقطه نارنجی رو بردار و تکه‌ها رو بشمار. بعد تصور کن به‌جاش یکی از کناری‌ها رو برمی‌داشتی.

یه هشدار: پروتئین‌های مشهور بیشتر مطالعه شدن و خط‌های بیشتری جمع کردن. هاب توی داده همیشه هاب توی سلول نیست.

<img src="figures/network-fa.svg" style="width:62.0%" alt="شبکه‌ای که پرارتباط‌ترین عضوش حذف می‌شه" />

``` python
edges = [("hub", "a"), ("hub", "b"), ("hub", "c"), ("hub", "d"), ("hub", "e"),
         ("a", "b"), ("d", "f")]

def neighbours(edges, gone=()):
    links = {p: set() for e in edges for p in e if p not in gone}
    for p, q in edges:
        if p in links and q in links:
            links[p].add(q)
            links[q].add(p)
    return links

def pieces(links):
    left, found = set(links), []
    while left:
        group, queue = set(), [left.pop()]
        while queue:
            p = queue.pop()
            group.add(p)
            queue += links[p] - group
        left -= group
        found.append(sorted(group))
    return sorted(found)

links = neighbours(edges)
print("degree:", {p: len(q) for p, q in links.items()})
print("all points:     ", pieces(links))
print("without the hub:", pieces(neighbours(edges, gone={"hub"})))
print("without f:      ", pieces(neighbours(edges, gone={"f"})))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
degree: {'hub': 5, 'a': 2, 'b': 2, 'c': 1, 'd': 2, 'e': 1, 'f': 1}
all points:      [['a', 'b', 'c', 'd', 'e', 'f', 'hub']]
without the hub: [['a', 'b'], ['c'], ['d', 'f'], ['e']]
without f:       [['a', 'b', 'c', 'd', 'e', 'hub']]
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-network-and-pathway-analysis)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **بقیه مولکول‌های سلول B رو نصف کن.**

  ``` default
  - [40, 19960]
  + [40, 9960]
  ```

  شمارش خام هنوز ۴۰ هست، ولی از هر ۱۰ هزار تا می‌شه ۴۰ در برابر ۲۰. این بار سهم B واقعا بیشتره.

  یه عدد خام دو تا داستان متفاوت گفت. قبل از دیدن کل، شمارش‌ها رو مقایسه نکن.

- **بذار هر چهار میکروب دو برابر بشن.**

  ``` default
  - [700, 100, 100, 100]
  + [200, 200, 200, 200]
  ```

  سهم‌ها اصلا تکون نمی‌خورن: ۲۵٪ قبل، ۲۵٪ بعد. فقط دی‌ان‌ای خارجی با مقدار معلوم نشون می‌ده همه دو برابر شدن.

  روشی که فقط سهم رو می‌بینه این رو نمی‌بینه. بهترین برنامه هم چیزی رو که کسی اندازه نگرفته برنمی‌گردونه.

- **به‌جای پنجره ۵۰ حرفی، ۴۰۰ حرفی بذار.**

  ``` default
  - window = 50
  + window = 400
  ```

  کلمه open غیب می‌شه. توده برش‌ها هنوز هست، فقط توی پنجره‌ای که زیادی پهنه پخش شده.

  پنجره رو تو انتخاب کردی، نه سلول. قبل از قبول کردن یه نتیجه، پنجره دیگه‌ای رو امتحان کن و ببین دووم میاره یا نه.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`1-omics-data/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/1-omics-data/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4.

## خودت امتحان کن

**ژنوم.** یه نمونه کوچیک عمومی رو توی نمایشگر ژنوم (IGV) باز کن. یه تفاوت پیدا کن و خوانش‌های پشتیبانش رو ببین. اگه نصف اون‌ها نبود، باز هم باورش می‌کردی؟

**بیان ژن.** یه مطالعه کوچیک و عمومی آران‌ای بردار. فقط یه مقایسه رو تکرار کن. بعد یه نمونه رو کنار بذار و ببین جواب می‌مونه یا نه.

**پروتئین.** مقدار چند پروتئین رو توی دو حالت مقایسه کن. قبل از مقایسه بشمار چند مقدار گم شده.

## منبع رو بخون

- [Current best practices in single-cell RNA-seq analysis: a tutorial](https://doi.org/10.15252/msb.20188746)

  Luecken, Theis. Molecular Systems Biology, 2019

  روشن‌ترین آموزش برای شروع کار با داده تک‌سلول.

- [Moderated estimation of fold change and dispersion for RNA-seq data with DESeq2](https://doi.org/10.1186/s13059-014-0550-8)

  Love, Huber, Anders. Genome Biology, 2014

  وقتی فقط چند نمونه داری، شمارش ژن‌ها رو چطور مقایسه کنی.

- [The complete sequence of a human genome](https://doi.org/10.1126/science.abj6987)

  Nurk and others. Science, 2022

  اولین ژنوم انسان که از ابتدا تا انتها خونده شد.

- [ATAC-seq: finding open chromatin](https://doi.org/10.1038/nmeth.2688)

  Buenrostro and others. Nature Methods, 2013

  راهی سریع برای پیدا کردن جاهای باز DNA.

- [Mass-spectrometric exploration of proteome structure and function](https://doi.org/10.1038/nature19949)

  Aebersold, Mann. Nature, 2016

  با وزن‌کردن پروتئین‌ها چه چیزهایی می‌فهمیم.

- [Microbiome Datasets Are Compositional: And This Is Not Optional](https://doi.org/10.3389/fmicb.2017.02224)

  Gloor and others. Frontiers in Microbiology, 2017

  چرا سهم‌ها می‌تونن گمراهت کنن، همراه با مثال.

- [Network biology: understanding the cell’s functional organization](https://doi.org/10.1038/nrg1272)

  Barabási, Oltvai. Nature Reviews Genetics, 2004

  معرفی کلاسیک شبکه‌ها توی سلول.

### ابزارها، دوره‌ها و کتاب‌ها

این فهرست به انگلیسیه.

### Genomics

#### Key Concepts

- Whole Genome Sequencing (WGS) Analysis
- Variant Calling and Analysis
- Genome Assembly and Annotation
- Comparative Genomics
- Population Genomics

#### Recommended Resources

- **Tools and Software**:
  - [GATK](https://gatk.broadinstitute.org/) - Genome Analysis Toolkit
  - [BWA](http://bio-bwa.sourceforge.net/) - Burrows-Wheeler Aligner
  - [SAMtools](http://www.htslib.org/) - Sequence Alignment/Map tools
  - [IGV](https://software.broadinstitute.org/software/igv/) - Integrative Genomics Viewer
- **Learning Resources**:
  - [GATK Best Practices](https://gatk.broadinstitute.org/hc/en-us/articles/360035890711-Best-Practices-Tutorials)
  - [Galaxy Training Network](https://training.galaxyproject.org/training-material/)

### Transcriptomics

#### Key Concepts

- RNA-Seq Data Analysis
- Differential Expression Analysis
- Alternative Splicing Analysis
- Single-Cell RNA-Seq
- Long-Read RNA Sequencing

#### Recommended Resources

- **Tools and Software**:
  - [DESeq2](https://bioconductor.org/packages/release/bioc/html/DESeq2.html) - Differential Expression Analysis
  - [STAR](https://github.com/alexdobin/STAR) - RNA-Seq Aligner
  - [Seurat](https://satijalab.org/seurat/) - Single-Cell Analysis
  - [Scanpy](https://scanpy.readthedocs.io/) - Single-Cell Analysis in Python
- **Learning Resources**:
  - [RNA-Seq Analysis Course](https://www.ebi.ac.uk/training/online/courses/functional-genomics-ii-common-technologies-and-data-analysis-methods/rna-sequencing/)

### Proteomics

#### Key Concepts

- Mass Spectrometry Data Analysis
- Protein Identification and Quantification
- Post-Translational Modifications
- Protein-Protein Interactions
- Structural Proteomics

#### Recommended Resources

- **Tools and Software**:
  - [MaxQuant](https://maxquant.org/) - Quantitative Proteomics
  - [OpenMS](https://www.openms.de/) - Open Source Mass Spectrometry
  - [Perseus](https://cox-labs.github.io/coxdocs/perseus_instructions.html) - Proteomics Data Analysis
  - [STRING](https://string-db.org/) - Protein-Protein Interaction Networks
- **Learning Resources**:

### Metabolomics

#### Key Concepts

- Metabolite Identification
- Metabolic Pathway Analysis
- Flux Balance Analysis
- Metabolite Profiling
- Integration with Other Omics Data

#### Recommended Resources

- **Tools and Software**:
  - [XCMS Online](https://xcmsonline.scripps.edu/) - Metabolomics Data Processing
  - [MetaboAnalyst](https://www.metaboanalyst.ca/) - Comprehensive Metabolomics Analysis
  - [MZmine](http://mzmine.github.io/) - Mass Spectrometry Data Processing
  - [KEGG](https://www.genome.jp/kegg/) - Metabolic Pathways Database
- **Learning Resources**:
  - [Metabolomics Society Training](https://metabolomicssociety.org/resources/training)

### Epigenomics

#### Key Concepts

- DNA Methylation Analysis
- Chromatin Accessibility (ATAC-Seq)
- Histone Modification Analysis
- ChIP-Seq Analysis
- Epigenetic Regulation

#### Recommended Resources

- **Tools and Software**:
  - [Bismark](https://www.bioinformatics.babraham.ac.uk/projects/bismark/) - DNA Methylation Analysis
  - [MACS2](https://github.com/macs3-project/MACS) - ChIP-Seq Peak Calling
  - [HOMER](http://homer.ucsd.edu/homer/) - Motif Discovery
  - [DeepTools](https://deeptools.readthedocs.io/) - ChIP-Seq Data Analysis
- **Learning Resources**:

### Metagenomics

#### Key Concepts

- 16S rRNA Analysis
- Shotgun Metagenomics
- Taxonomic Classification
- Functional Profiling
- Microbial Community Analysis

#### Recommended Resources

- **Tools and Software**:
  - [QIIME2](https://qiime2.org/) - Microbiome Analysis
  - [MetaPhlAn](https://huttenhower.sph.harvard.edu/metaphlan/) - Metagenomic Profiling
  - [Kraken2](https://ccb.jhu.edu/software/kraken2/) - Taxonomic Classification
  - [MGnify](https://www.ebi.ac.uk/metagenomics) - Metagenomics Analysis at EMBL-EBI
- **Learning Resources**:
  - [QIIME2 Tutorials](https://docs.qiime2.org/)

### Network and Pathway Analysis

#### Key Concepts

- Gene Regulatory Networks
- Protein-Protein Interaction Networks
- Metabolic Networks
- Pathway Enrichment Analysis
- Network Visualization

#### Recommended Resources

- **Tools and Software**:
  - [Cytoscape](https://cytoscape.org/) - Network Visualization
  - [STRING](https://string-db.org/) - Protein Interaction Networks
  - [GSEA](https://www.gsea-msigdb.org/gsea/index.jsp) - Gene Set Enrichment Analysis
  - [Reactome](https://reactome.org/) - Pathway Database
- **Learning Resources**:
  - [Cytoscape Tutorials](https://cytoscape.org/documentation_users.html)
