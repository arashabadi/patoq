---
title: "زیست‌شناسی"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/biology_fundamentals.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/biology_fundamentals.html>

# چطور با یه دی‌ان‌ای (DNA) مشترک هم چشم داریم هم دست؟

بیشتر سلول‌های بدنت یه کتاب مشترک دارن. ولی هر کدوم فقط از صفحه‌هایی که لازم داره کپی برمی‌داره.

## یه مهر، نسخه‌های زیاد.

تا حالا با مهر روی خمیر بازی نقش زدی؟ توی ایران باستان از [مهرهای نقش‌دار](https://persepolistablets.blogspot.com/) روی گل نرم استفاده می‌کردن. مهر من رو بکش. با یه مهر چند بار می‌تونی نقش بزنی؟

> **میرزا: دفتر آشپزی مادربزرگ از قفسه بیرون نمیاد. همه از روی عکس یه صفحه‌اش می‌پزن.**
>
> دفتر، دی‌ان‌ایه و عکس‌ها آران‌ای. از صفحه برنج کلی عکس گرفتن؟ پس امروز برنج زیاده.

نکته‌ای که می‌خوام توی [دی‌ان‌ای (DNA)](https://www.genome.gov/genetics-glossary/Deoxyribonucleic-Acid) ببینی همینه. سلول می‌تونه از یه بخش بارها رونویسی کنه و الگوی اصلی هم سر جاش بمونه.

اسم این نسخه‌برداری رونویسی (transcription) هست. آنزیمی به اسم آران‌ای پلیمراز دو رشته رو باز می‌کنه و از روی یکیشون آران‌ای می‌سازه، خیلی تقریبی حدود دو هزار حرف توی دقیقه. توی سلول‌های ما این نسخه اول هنوز خامه. سلول تکه‌هایی به اسم اینترون رو می‌بره، بقیه رو به هم می‌چسبونه و دو سرش رو محکم می‌کنه. با چسبوندن تکه‌های مختلف، یه ژن می‌تونه چند آران‌ای متفاوت بده.

> **میرزا: وان به دو دلیل پر می‌شه: یا شیر بازه، یا راه آب بسته‌ست.**
>
> تو فقط سطح آب رو می‌بینی. شیر رو بیشتر باز کنی یا راه آب رو کمی ببندی، سطح یکی می‌شه. شمارش آران‌ای همون سطح آبه.

اون نسخه‌ها [آران‌ای (RNA)](https://www.genome.gov/genetics-glossary/RNA-Ribonucleic-Acid) هستن. به نظرت چرا تعدادشون فرق می‌کنه؟ هم سرعت ساخت مهمه، هم اینکه هر نسخه چقدر دوام میاره.

توی یه سلول پایدار، تعداد نسخه‌ها می‌شه سرعت ساخت تقسیم بر سرعت از بین رفتن. فرض کن سلولی ساعتی ۱۰ نسخه می‌سازه و هر ساعت ۱۰ درصدشون از بین می‌رن. تعدادش نزدیک ۱۰۰ می‌مونه. حالا اگه ساعتی ۲۰ تا بسازه، یا فقط ۵ درصد از دست بده، هر دو به ۲۰۰ می‌رسن. پس جدول شمارش آران‌ای نمی‌گه کدوم اتفاق افتاده. بعضی آران‌ای‌ها چند دقیقه عمر می‌کنن و بعضی بیشتر از یه روز.

<img src="figures/seal-fa.svg" style="width:62.0%" alt="مهری که روی گل قل می‌خوره" />

**چند تا نسخه می‌مونه**

``` math
N = \frac{m}{d}
```

یه سینک با شیر باز و راه‌آب باز. آب جایی می‌ایسته که این دو تا برابر بشن.

- $`m`$: سرعت ساختن: سلول توی یه ساعت چند تا نسخه تازه می‌نویسه. این همون شیر آبه.
- $`d`$: سرعت از بین رفتن: هر ساعت چه سهمی از نسخه‌ها خراب می‌شه. این همون راه‌آبه.
- $`\frac{m}{d}`$: تقسیم بر عدد کوچیک، جواب بزرگ می‌ده: راه‌آب کند، سینک پر.
- $`N`$: نسخه‌هایی که وقتی دیگه چیزی عوض نمی‌شه می‌بینی. جدول همین رو می‌شمره.

``` python
# Copies are made at a fixed speed and lost as a share of what is there
def settle(made_per_hour, lost_share, hours=200):
    copies = 0.0
    for _ in range(hours):
        copies += made_per_hour - lost_share * copies
    return round(copies)

print("make 10, lose 10%:", settle(10, 0.10))
print("make 20, lose 10%:", settle(20, 0.10))
print("make 10, lose  5%:", settle(10, 0.05))
# The last two give the same count for two different reasons
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
make 10, lose 10%: 100
make 20, lose 10%: 200
make 10, lose  5%: 200
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/biology_fundamentals.ipynb#scrollTo=section-gene-expression)

## سه حرف، یه قطعه.

ماشین کوچیکی به اسم [ریبوزوم](https://www.genome.gov/genetics-glossary/Ribosome) روی آران‌ای حرکت می‌کنه و حرف‌ها رو سه‌تا سه‌تا می‌خونه. هر سه حرف یه قطعه به زنجیر اضافه می‌کنه. زنجیر کامل، پروتئینه.

چهار حرف توی گروه‌های سه‌تایی می‌شه ۴×۴×۴ یعنی ۶۴ کلمه. سه تاشون یعنی «تموم» و ۶۱ تای بقیه فقط ۲۰ قطعه رو صدا می‌زنن که بهشون آمینواسید می‌گن. پس بیشتر قطعه‌ها چند املا دارن و بعضی وقت‌ها عوض شدن یه حرف هیچ چیزی رو توی پروتئین عوض نمی‌کنه. جای شروع هم مهمه: اگه یه حرف جابه‌جا بشه، همه کلمه‌های بعدش عوض می‌شن. به این می‌گن جابه‌جا شدن چارچوب خوانش (reading frame).

> **میرزا: یه جمله با کلمه‌های سه‌حرفی رو یه حرف دیرتر شروع کن به خوندن. دیگه هیچی معنی نمی‌ده.**
>
> «این نان گرم» رو سه‌تاسه‌تا بخون: این، نان، گرم. یه حرف دیرتر شروع کن: ینن، انگ، رم. حرف‌ها همونن، کلمه‌ها رفتن.

این هفت قطعه واقعی‌ان. اول زنجیره بتای [هموگلوبین](https://doi.org/10.1038/180326a0) هستن، پروتئینی که اکسیژن رو توی خون تو می‌بره.

این قطعه‌ها به ترتیب والین، هیستیدین، لوسین، ترئونین، پرولین، گلوتامات و گلوتامات هستن. ریبوزوم در واقع یه کلمه زودتر شروع می‌کنه، از ATG یعنی متیونین، ولی سلول اون قطعه اول رو می‌بره. برای همین یه جا توی مقاله‌ها دو شماره داره: ششم توی پروتئین آماده، هفتم اگه از ATG بشمری. همیشه ببین مقاله از کجا شمرده.

حالا فقط یه حرف فرق داره: GAG شده GUG. قطعه ششم از Glu به Val تغییر می‌کنه. بچه‌ای که این تغییر رو از هر دو والد بگیره، به کم‌خونی داسی‌شکل مبتلا می‌شه.

چرا یه قطعه این‌قدر مهمه؟ گلوتامات بار منفی داره و با آب کنار میاد. والین چربه. این لکه چرب روی سطح هموگلوبین، وقتی اکسیژن کمه، توی یه فرورفتگی از هموگلوبین بغلی جا می‌افته. پروتئین‌ها پشت سر هم رشته‌های سفت می‌سازن و گلبول قرمز رو شکل داس خم می‌کنن. کسی که فقط یه نسخه تغییرکرده داره معمولا سالمه و تا حدی هم در برابر مالاریای شدید محافظت می‌شه. یه دلیل زیاد موندن این تغییر توی جاهای مالاریاخیز همینه.

<img src="figures/codon-fa.svg" style="width:62.0%" alt="ریبوزوم که RNA رو سه‌حرفی می‌خونه" />

``` python
# The standard genetic code, in the order T, C, A, G
from itertools import product

letters = "TCAG"
blocks = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"
code = {"".join(c): b for c, b in zip(product(letters, repeat=3), blocks)}

def translate(dna):
    protein = ""
    for i in range(0, len(dna) - 2, 3):
        block = code[dna[i:i + 3]]
        if block == "*":          # stop
            break
        protein += block
    return protein

healthy = "ATGGTGCATCTGACTCCTGAGGAG"   # the start of beta globin
sickle  = "ATGGTGCATCTGACTCCTGTGGAG"   # one letter is different

print(translate(healthy))
print(translate(sickle))
for i, (a, b) in enumerate(zip(translate(healthy), translate(sickle))):
    if a != b:
        print(f"{a} became {b}: place {i} without the first M, {i + 1} with it")
print("words:", len(code), " stops:", blocks.count("*"))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
MVHLTPEE
MVHLTPVE
E became V: place 6 without the first M, 7 with it
words: 64  stops: 3
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/biology_fundamentals.ipynb#scrollTo=section-from-letters-to-protein)

## یه کتاب، صفحه‌های متفاوت.

این یه سلول عصبیه. هشت ستون، هشت ژن هستن و ستون بلند یعنی ژن پرکار. آروم به اون طرف بکش.

کی تصمیم می‌گیره کدوم صفحه باز بشه؟ پروتئین‌هایی به اسم فاکتور رونویسی (transcription factor) روی کلمه‌های کوتاه دی‌ان‌ای می‌شینن، مثل همون‌هایی که توی درس قبل گشتی. بعضی‌هاشون کنار ژنن و بعضی دورتر، روی کلیدهایی به اسم انهنسر (enhancer)، و دی‌ان‌ای حلقه می‌زنه تا به هم برسن. چند تا از این پروتئین‌ها با ترکیب درست می‌تونن یه سلول رو به سمت عصب شدن یا ماهیچه شدن هل بدن.

> **میرزا: همه آشپزها یه کتاب آشپزی یکسان دارن. نونوا صفحه‌هایی رو باز می‌کنه که کبابی باز نمی‌کنه.**
>
> هیچ‌کس صفحه‌ای رو نکنده، فقط از صفحه‌های متفاوت می‌پزن. سلول عصبی و سلول ماهیچه هم با دی‌ان‌ای همین کار رو می‌کنن.

حالا سلول ماهیچه شد. هیچ ژنی اضافه یا کم نشد. فقط مقدارها عوض شد.

انسان حدود ۲۰ هزار ژن داره که پروتئین می‌سازن. یه سلول معمولی خیلی تقریبی نصفشون رو به کار می‌بره و خیلی از این‌ها توی همه سلول‌ها مشترکن: ژن‌های انرژی، تعمیر و ساخت‌وساز. فرق سلول‌ها بیشتر وقت‌ها توی «چقدر» هست، نه فقط «هست یا نیست». «دی‌ان‌ای یکسان» استثنای واقعی هم داره. گلبول قرمز بالغ دی‌ان‌ای خودش رو از دست داده و بعضی سلول‌های ایمنی تکه کوچیکی رو می‌برن و دوباره می‌چسبونن تا پادتن تازه بسازن.

پس زیست‌شناس فقط نمی‌پرسه «چه ژن‌هایی هست؟» سوال مفیدتر اینه: کدوم‌ها در حال کارن، توی کدوم سلول، و چه وقت؟

این نکته طراحی مطالعه رو عوض می‌کنه. فرض کن بعد از یه آسیب، توی یه تکه ماهیچه مقدار یه ژن عصبی بیشتر شده. سلول‌های ماهیچه اون ژن رو روشن کردن یا سلول‌های عصبی بیشتری وارد اون تکه شدن؟ اندازه‌گیری کل تکه جواب نمی‌ده، چون همه سلول‌ها رو توی یه عدد قاطی می‌کنه. اندازه‌گیری سلول به سلول می‌تونه جواب بده. توی [شمردن مولکول‌ها](https://arashabadi.github.io/patoq/fa/omics-data.html) همین کار رو می‌کنیم.

<img src="figures/pages-fa.svg" style="width:62.0%" alt="یه کتاب که توی دو سلول صفحه‌های متفاوتش بازه" />

``` python
# The same eight genes in two cells. The numbers are invented
genes  = ["SNAP25", "SYT1", "NEFL", "ACTB", "GAPDH", "MYH1", "ACTA1", "CKM"]
nerve  = [90, 75, 60, 50, 55, 0, 1, 2]
muscle = [1, 0, 2, 55, 70, 85, 95, 80]

for gene, n, m in zip(genes, nerve, muscle):
    where = "both" if min(n, m) > 20 else "nerve" if n > m else "muscle"
    print(f"{gene:7} nerve {n:3}  muscle {m:3}  busy in: {where}")

# A piece of tissue mixes the cells into one number
for share in (0.02, 0.10):
    mix = share * nerve[0] + (1 - share) * muscle[0]
    print(f"{share:.0%} nerve cells in the piece: SNAP25 = {mix:.1f}")
# SNAP25 went up, but no cell changed. There were only more nerve cells
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
SNAP25  nerve  90  muscle   1  busy in: nerve
SYT1    nerve  75  muscle   0  busy in: nerve
NEFL    nerve  60  muscle   2  busy in: nerve
ACTB    nerve  50  muscle  55  busy in: both
GAPDH   nerve  55  muscle  70  busy in: both
MYH1    nerve   0  muscle  85  busy in: muscle
ACTA1   nerve   1  muscle  95  busy in: muscle
CKM     nerve   2  muscle  80  busy in: muscle
2% nerve cells in the piece: SNAP25 = 2.8
10% nerve cells in the piece: SNAP25 = 9.9
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/biology_fundamentals.ipynb#scrollTo=section-one-genome-many-cells)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/biology_fundamentals.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **به‌جای ۲۰۰ ساعت، بعد از ۵ ساعت نگاه کن.**

  ``` default
  - hours=200
  + hours=5
  ```

  از دست دادن ۱۰٪ و ۵٪ حالا تقریبا یه عدد می‌دن: ۴۱ و ۴۵. بعد از ۲۰۰ ساعت ۱۰۰ و ۲۰۰ بود.

  اولش عدد نشون می‌ده چقدر تند می‌سازن. سرعت از بین رفتن دیرتر معلوم می‌شه. همیشه بپرس کی اندازه گرفتن.

- **GAG رو به‌جای GTG به GAA عوض کن.**

  ``` default
  - "ATGGTGCATCTGACTCCTGTGGAG"
  + "ATGGTGCATCTGACTCCTGAAGAG"
  ```

  هر دو زنجیر یکی می‌شن. دی‌ان‌ای عوض شد و پروتئین نه.

  به این می‌گن تغییر خاموش (silent). فهرست فرق‌های دی‌ان‌ای هنوز فهرست فرق‌های پروتئین نیست، هر کی هم نوشته باشدش.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/biology_fundamentals.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`2-biology_fundamentals/code/`](https://github.com/arashabadi/patoq/tree/main/book/1-start-here/2-biology_fundamentals/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13.

## خودت امتحان کن

یه شکل از هر مقاله زیست‌شناسی بردار. سه خط کوتاه بنویس: چی اندازه گرفته شد، با چی مقایسه شد، و چه توضیح دیگه‌ای برای همون شکل ممکنه.

اگه تونستی خط سوم رو بنویسی، از همین حالا مثل یه دانشمند فکر می‌کنی.

## منبع رو بخون

- [Central Dogma of Molecular Biology](https://doi.org/10.1038/227561a0)

  Crick. Nature, 1970

  کریک با زبان خودش توضیح می‌ده اطلاعات چطور از دی‌ان‌ای به آران‌ای و پروتئین می‌ره.

- [Gene Mutations in Human Haemoglobin](https://doi.org/10.1038/180326a0)

  Ingram. Nature, 1957

  مطالعه‌ای که همون یه قطعه عوض‌شده رو توی هموگلوبین داسی‌شکل پیدا کرد.

- [Molecular Structure of Nucleic Acids](https://doi.org/10.1038/171737a0)

  Watson, Crick. Nature, 1953

  یه صفحه که شکل دی‌ان‌ای رو توضیح داد. اون‌قدر کوتاهه که همین امروز بخونی.

- [The Human Cell Atlas](https://doi.org/10.7554/eLife.27041)

  Regev and others. eLife, 2017

  طرحی برای شناختن همه انواع سلول توی بدن انسان.

### ابزارها، دوره‌ها و کتاب‌ها

این فهرست به انگلیسیه.

### Key Concepts In Biology

- Molecular Biology: DNA, RNA, proteins, gene expression
- Cell Biology: Cell structure, organelles, and functions
- Genetics: Inheritance, genetic variation, genomics
- Biochemistry: Metabolic pathways, enzyme kinetics
- Biophysics: Physical principles in biological systems

### Recommended Resources

- **Books**:
  - *Molecular Biology of the Cell* by Bruce Alberts
  - *Lewin’s Genes* by Jocelyn E. Krebs et al.
  - *Lehninger Principles of Biochemistry* by Nelson and Cox
  - *Physical Biology of the Cell* by Rob Phillips
- **Online Courses**:
