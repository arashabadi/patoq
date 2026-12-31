---
title: "پایتون رو بخون"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/python.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/python.html>

# می‌شه توی نیم ساعت خوندن پایتون رو یاد گرفت؟

خوندنش رو آره. ۹ تا ایده، بیشتر کدی رو می‌سازن که هوش مصنوعی برات می‌نویسه. هیچ پیش‌زمینه‌ای لازم نداری و چیزی هم نصب نمی‌کنی. روی هر خط کد بزنی، میرزا می‌گه چی کار می‌کنه.

## یه اسم برای یه مقدار.

علامت `=` یعنی «مساویه»؟ نه. یعنی چیزی رو که سمت راسته، زیر اسم سمت چپ نگه دار. پس `count = count + 1` حرف عجیبی نیست. پایتون اول سمت راست رو حساب می‌کنه، بعد جواب رو زیر همون اسم می‌ذاره.

هر مقدار یه نوع (type) داره. متن (`str`) بین دو تا نقل قول میاد. عدد صحیح `int` هست، عدد اعشاری `float`، بله و نه می‌شن `True` و `False`، و `None` یعنی اینجا چیزی نیست.

> **میرزا: اسم، برچسب روی شیشه‌ست، نه چیزی که توشه.**
>
> شکر رو خالی کن و نمک بریز: روی شیشه هنوز نوشته شکر. توی پایتون هم اسم فقط آخرین چیزی رو داره که ریختی توش. اگه نتیجه عجیب بود، چاپ کن ببین توی شیشه چیه.

نوع مقدار تعیین می‌کنه یه علامت چی کار کنه. `4 + 2` می‌شه ۶، ولی `"4" + "2"` می‌شه متن `42`. عددی که از فایل به شکل متن اومده، یکی از رایج‌ترین دلیل‌های رفتار عجیب یه اسکریپته. هر چی بعد از `#` بیاد یادداشتی برای آدم‌هاست و پایتون نمی‌خوندش.

<img src="figures/py-names-fa.svg" style="width:62.0%" alt="یه اسم برای یه مقدار" />

``` python
gene = "CD3E"          # text stands between quotes
count = 42             # a whole number
share = 0.15           # a number with a point
found = True           # yes or no
note = None            # nothing here yet

count = count + 1      # take the old value, add one, keep it under the same name
print(gene, count)
print(f"{gene}: {count} molecules, {share:.0%} of the cell")

# The same sign does another job when the kind of value changes
print(4 + 2, "4" + "2")
print(type(count), type("42"))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
CD3E 43
CD3E: 43 molecules, 15% of the cell
6 42
<class 'int'> <class 'str'>
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-a-name-for-a-value)

## چند تا چیز پشت سر هم.

کروشه یه فهرست (list) می‌سازه. برای برداشتن یه چیز، جاش رو توی کروشه بنویس. پایتون از صفر می‌شمره، پس `genes[0]` اولیه و `genes[-1]` آخری.

`genes[1:3]` یه برش می‌زنه: از جای ۱ تا جای ۳، بدون خود ۳. عجیبه ولی به درد می‌خوره، چون ۳ منهای ۱ می‌گه چند تا گیرت میاد.

> **میرزا: چند نفر توی صف نونوایی‌ان. جلوی نفر اول هیچ‌کس نیست: صفر نفر.**
>
> برای همین پایتون از ۰ می‌شمره. نمی‌پرسه «چندمی؟»، می‌پرسه «چند نفر جلوتن؟»

توی زیست‌شناسی این یه تله معروفه. [فایل BED](https://genome.ucsc.edu/FAQ/FAQformat.html#format1) مثل پایتون می‌شمره: از صفر و بدون آخری. فایل GTF از یک می‌شمره و آخری رو هم حساب می‌کنه. همون سه حرف توی یکی ۳ تا ۶ هست و توی اون یکی ۴ تا ۶. اگه هوش مصنوعی دو تا از این فایل‌ها رو به هم وصل کرد، دنبال `- 1` بگرد.

> **میرزا: طبقه اول کدومه؟ توی بعضی کشورها همون همکفه، توی بعضی‌ها یکی بالاتر.**
>
> هر دو درسته، به شرطی که همه توی آسانسور یه قانون داشته باشن. BED و GTF دو تا از همین کشورهان. قبل از زدن دکمه بپرس.

<img src="figures/py-lists-fa.svg" style="width:62.0%" alt="چند تا چیز پشت سر هم" />

``` python
genes = ["CD3E", "MS4A1", "LYZ", "NKG7"]
print(genes[0], genes[-1])     # the first one has the number 0
print(genes[1:3])              # from number 1 up to, but not with, number 3
genes.append("GNLY")
print(len(genes), "genes")

# A text is a row of letters, and the same rules hold
dna = "ATGGCCTAA"
print(dna[0:3], dna.count("G"))

# The second codon. A BED file counts like Python. A GTF file counts from 1 and includes the end
bed_start, bed_end = 3, 6
gtf_start, gtf_end = 4, 6
print(dna[bed_start:bed_end], dna[gtf_start - 1:gtf_end])
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
CD3E NKG7
['MS4A1', 'LYZ']
5 genes
ATG 2
GCC GCC
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-many-in-a-row)

## یه کلمه و معنیش.

آکولاد با دو نقطه یه دیکشنری (dictionary) می‌سازه: کلمه سمت چپ، معنیش سمت راست. با خود کلمه می‌پرسی، نه با جاش. `marker["CD3E"]` بهت می‌گه `T cell`.

همه‌جا بهش برمی‌خوری: تنظیم‌های یه ابزار، رنگ‌های یه نمودار، اسم‌هایی که خوشه ۳ رو می‌کنن «سلول B».

> **میرزا: رختکن سالن: شماره ۴۲ رو می‌دی و پالتوت رو می‌گیری، بی‌اینکه همه رو بگردی.**
>
> اگه ۴۲ نبود چی؟ بعضی‌ها داد می‌زنن. .get یواشکی یه چتر می‌ده دستت! چترها رو بشمر.

اگه کلمه‌ای رو بپرسی که نیست، پایتون با `KeyError` می‌ایسته. `.get(word, "unknown")` نمی‌ایسته و چیز دوم رو می‌ده. هم مهربونه هم خطرناک: ژنی که اسمش غلط نوشته شده بی‌صدا می‌شه «unknown». هر جا توی تحلیل `.get` دیدی، بپرس چند تا پیدا نشدن.

<img src="figures/py-dict-fa.svg" style="width:62.0%" alt="یه کلمه و معنیش" />

``` python
marker = {"CD3E": "T cell", "MS4A1": "B cell", "LYZ": "monocyte"}
print(marker["CD3E"])
marker["NKG7"] = "NK cell"                 # a new word, or a new meaning for an old one

print("ACTB" in marker)
print(marker.get("ACTB", "not a marker"))  # a word that may be missing

for gene, cell in marker.items():
    print(gene, "->", cell)
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
T cell
False
not a marker
CD3E -> T cell
MS4A1 -> B cell
LYZ -> monocyte
NKG7 -> NK cell
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-a-word-and-its-meaning)

## دوباره، و فقط اگه.

`for name in names:` یعنی کارهای بعدی رو برای هرکدوم یه بار انجام بده. خط‌هایی که مال اونن کمی می‌رن سمت راست. این فاصله تزئینی نیست. توی پایتون خود دستور زبانه: خط رو برگردون سمت چپ، فقط یه بار، آخر کار اجرا می‌شه.

`if` یه سوال می‌پرسه و `else` مال اوناییه که گفتن نه. `==` می‌پرسه «برابرن؟» و یه `=` تنها اسم می‌ذاره.

> **میرزا: «برای هر مهمون: چایی بریز، قند بیار.» هر چی زیر این جمله بیاد برای تک‌تک مهمون‌ها انجام می‌شه.**
>
> «قوری رو بشور» رو هم همون زیر بنویسی، بعد از هر لیوان باید قوری بشوری. بیاریش سمت چپ‌تر، یه بار می‌شوری، وقتی همه رفتن.

هوش مصنوعی دوست داره چنین حلقه‌ای رو توی یه خط بنویسه: `[name for name, n in counts.items() if n >= 500]`. از وسط بخونش: برای هرکدوم، اگه قبول شد، اسمش رو نگه دار. عدد ۵۰۰ یه تصمیم درباره داده توئه. کی گرفتتش و چی رو دور ریخت؟

<img src="figures/py-loop-fa.svg" style="width:62.0%" alt="دوباره، و فقط اگه" />

``` python
genes_seen = {"cell_1": 812, "cell_2": 95, "cell_3": 1540}

kept = []
for name, n in genes_seen.items():
    if n >= 500:
        kept.append(name)
    else:
        print("leave out", name, "with", n, "genes")
print("kept:", kept)

# The same loop in one line. Agents write it like this
short = [name for name, n in genes_seen.items() if n >= 500]
assert short == kept
print("the same:", short)
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
leave out cell_2 with 95 genes
kept: ['cell_1', 'cell_3']
the same: ['cell_1', 'cell_3']
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-again-and-only-if)

## یه دستور پخت با اسم.

`def` دستور پخت رو می‌نویسه، ولی نمی‌پزه. تا کسی با پرانتز صداش نکنه خبری نیست: `per_10k(10, 5_000)`. چیزهای توی پرانتز، اسم‌های خط اول رو می‌گیرن. `digits=1` مقدار پیش‌فرضه: اگه چیزی نگی همون حساب می‌شه.

`return` جواب رو پس می‌ده. تابعی (function) که نداشته باشدش کارش رو می‌کنه و به کسی نمی‌گه؛ تو `None` می‌گیری.

> **میرزا: دستگاه قهوه: دونه می‌ره تو، قهوه میاد بیرون. هر روز صبح که بازش نمی‌کنی.**
>
> ولی اگه فنجون نذاری زیرش، قهوه درست شده و دست هیچ‌کس نیست. فنجون همون return ـه.

اسم‌های داخل یه تابع فقط همون‌جا زنده‌ان. این یه هدیه‌ست: می‌تونی یه تابع رو تنهایی بخونی. اسکریپت ناآشنا رو از پایین شروع کن، جایی که تابع‌ها صدا زده می‌شن، و فقط سراغ اونایی برو که لازم داری. اول پیش‌فرض‌ها رو ببین. خیلی از نتیجه‌های غلط، پیش‌فرضی‌ان که به داده نمی‌خورده.

<img src="figures/py-function-fa.svg" style="width:62.0%" alt="یه دستور پخت با اسم" />

``` python
def per_10k(count, total, digits=1):
    """How many of every 10,000 molecules?"""
    share = count / total
    return round(share * 10_000, digits)

print(per_10k(10, 5_000))
print(per_10k(40, 20_000))
print(per_10k(total=20_000, count=41, digits=2))   # with names, the order is free

def forgetful(count, total):
    count / total                                  # it calculates and tells nobody

print(forgetful(10, 5_000))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
20.0
20.0
20.5
None
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-a-recipe-with-a-name)

## نقطه یعنی چی؟

`import numpy as np` یه جعبه ابزار میاره و اسم کوتاهی روش می‌ذاره. بعد نقطه یعنی «از»: `np.log2` یعنی log2 از اون جعبه. بعد از یه مقدار، نقطه چیزی رو می‌خواد که مال خودشه: `counts.mean()`.

فرقشون توی پرانتزه. `counts.shape` نداره: چیزیه که آرایه می‌دونه. `counts.mean()` داره: کاریه که آرایه می‌کنه.

> **میرزا: «کلید خونه خواهر مامان.» کلمه به کلمه می‌ری و می‌رسی.**
>
> هر نقطه یه «مال» همونه. گم شدی؟ بعد از هر نقطه وایسا و ببین کجایی.

زنجیره‌های بلند ترسناکن ولی فقط یه صفن. `np.log2(counts).sum()` رو از چپ به راست بخون: لگاریتم بگیر، بعد جمع بزن. سه تا اسم کوتاه توی اومیکس تقریبا همه‌جا هست: `np` برای عددها، `pd` برای جدول‌ها و `sc` برای تک‌سلولی.

<img src="figures/py-dot-fa.svg" style="width:62.0%" alt="نقطه یعنی چی" />

``` python
import math
import numpy as np
from collections import Counter

counts = np.array([1, 2, 4, 8])
print(counts * 10)                    # an array does the work for every number at once
print(counts.shape, counts.mean())    # shape is something it knows, mean() something it does

# A chain is read from left to right
print(np.log2(counts).sum(), math.log2(8))
print(Counter("GATTACA").most_common(1))
print("  cd3e, lyz ".strip().upper().split(", "))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
[10 20 40 80]
(4,) 3.75
6.0 3.0
[('A', 3)]
['CD3E', 'LYZ']
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-the-dot)

## یه جدول، مثل همون اکسل.

[پانداس (pandas)](https://pandas.pydata.org/docs/user_guide/10min.html) جدول رو نگه می‌داره که بهش می‌گن DataFrame. `cells["genes"]` یه ستونه. `cells["genes"] > 500` از هر سطر می‌پرسه و یه ستون بله و نه می‌ده. همون ستون رو بذار توی کروشه، فقط سطرهای بله می‌مونن.

`&` یعنی «و»، `|` یعنی «یا»، و هر سوال پرانتز خودش رو می‌خواد.

> **میرزا: «هر کی بلیت داره بیاد جلو. حالا هر کی چمدون داره.» گروه کوچیک‌تر می‌شه.**
>
> دو تا سوال راحت از یه سوال دراز بهتره. بشمر کیا جا موندن.

`groupby("donor")` برای هر اهداکننده یه کپه درست می‌کنه و کار بعدی برای هر کپه انجام می‌شه. بیشتر تحلیل‌ها فقط همینن: سطر انتخاب کن، کپه درست کن، از هر کپه یه عدد بگیر. بعد از هر صافی، تعداد سطرهای مونده رو چاپ کن. هوش مصنوعی خودش کم این کار رو می‌کنه.

<img src="figures/py-table-fa.svg" style="width:62.0%" alt="یه جدول" />

``` python
import pandas as pd

cells = pd.DataFrame({
    "cell":  ["c1", "c2", "c3", "c4"],
    "donor": ["A", "A", "B", "B"],
    "genes": [2100, 340, 1800, 2600],
    "mito":  [0.04, 0.31, 0.06, 0.05],
})
print(cells.shape, list(cells.columns))

good = (cells["genes"] > 500) & (cells["mito"] < 0.20)      # one yes or no for each row
print(good.tolist())
print(cells[good])

print(cells[good].groupby("donor")["genes"].mean())
print("lost:", len(cells) - good.sum(), "of", len(cells))   # always look at what a filter drops
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
(4, 4) ['cell', 'donor', 'genes', 'mito']
[True, False, True, True]
  cell donor  genes  mito
0   c1     A   2100  0.04
2   c3     B   1800  0.06
3   c4     B   2600  0.05
donor
A    2100.0
B    2200.0
Name: genes, dtype: float64
lost: 1 of 4
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-a-table)

## خطا رو از پایین بخون.

وقتی پایتون می‌ایسته، یه متن بلند چاپ می‌کنه که بهش می‌گن traceback. اول خط آخر رو بخون: می‌گه چی خرابه. بعد برو بالا تا پایین‌ترین خطی که از فایل خودته: می‌گه کجا. بقیه‌اش راهیه که به اونجا رسیده.

چهار تا اسم بیشتر روزها کافیه. `KeyError`: این کلمه یا ستون نیست. `TypeError`: نوع مقدار اشتباهه، خیلی وقت‌ها متن به‌جای عدد. `NameError`: هنوز کسی این اسم رو نذاشته. `IndexError`: فهرست از چیزی که فکر می‌کنی کوتاه‌تره.

> **میرزا: بچه گریون میاد خونه و قصه رو از صبحونه شروع می‌کنه. اتفاق اصلی آخرشه.**
>
> پایتون هم همین‌جوری تعریف می‌کنه. اول خط آخر رو بخون، بعد برو بالا تا اولین اسم آشنا.

خطا حالت مهربونشه، چون جلوت رو می‌گیره. مواظب `try:` و `except: pass` باش. به پایتون می‌گن هیچی نگو و برو جلو. اگه هوش مصنوعی خطا رو این‌جوری «درست» کرد، خطا هنوز هست. تو فقط دیگه صداش رو نمی‌شنوی.

<img src="figures/py-error-fa.svg" style="width:62.0%" alt="خطا رو از پایین بخون" />

``` python
def mean_count(table, gene):
    values = table[gene]
    return sum(values) / len(values)

table = {"CD3E": [3, 0, 5], "LYZ": [9, "8", 7], "GNLY": []}

for gene in ["CD3E", "cd3e", "LYZ", "GNLY"]:
    try:
        print(gene, "->", round(mean_count(table, gene), 2))
    except Exception as error:                     # only to show them all. In real work, let it stop
        print(gene, "->", type(error).__name__ + ":", error)
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
CD3E -> 2.67
cd3e -> KeyError: 'cd3e'
LYZ -> TypeError: unsupported operand type(s) for +: 'int' and 'str'
GNLY -> ZeroDivisionError: division by zero
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-read-the-error-from-below)

## حالا کدی رو بخون که هوش مصنوعی نوشته.

سوال این بود: موش‌های دارو گرفته LYZ بیشتری دارن؟ اسکریپت اجرا می‌شه، خطایی هم نیست و چاپ می‌کنه ۷٫۷۵ در برابر ۵٫۲۵. باورش می‌کنی؟

سه تا سوال بیشتر مشکل‌ها رو پیدا می‌کنه. هر سطر چیه؟ اینجا سلوله، نه موش. چی دور ریخته شده یا به هم وصل شده؟ و کدوم عدد باید عوض بشه تا نظر من عوض بشه؟

> **میرزا: میانگین سن فامیل رو خواستی. یکی همه عکس‌های آلبوم رو شمرده!**
>
> عمو عاشق عکسه، پس فامیل یهو پیر شد. هر ردیف باید یه آدم باشه.

موش m1 شش تا از هشت سلول گروه دارو رو داده. میانگین هر موش می‌گه ۹٫۶۷ برای m1 و ۲٫۰۰ برای m2. میانگین موش‌ها ۵٫۸۳ می‌شه، نزدیک گروه شاهد، و دو تا موش دارو گرفته اصلا با هم نمی‌خونن. کد، پایتون درستی بود. فقط به یه سوال دیگه جواب داد.

> **میرزا: از یه خونواده شش بار بپرس و از یکی دیگه دو بار. خونواده پرسروصدا تعیین می‌کنه «شهر چی فکر می‌کنه».**
>
> از هر خونواده یه رای، منصفانه‌تره. برای ما خونواده یعنی موش یا بیمار، و اعضاش سلول‌ها هستن.

<img src="figures/py-agent-fa.svg" style="width:62.0%" alt="چیزی که هوش مصنوعی نوشت" />

``` python
import pandas as pd

cells = pd.DataFrame({
    "mouse": ["m1"] * 6 + ["m2"] * 2 + ["m3"] * 4 + ["m4"] * 4,
    "group": ["treated"] * 8 + ["control"] * 8,
    "lyz":   [9, 10, 9, 11, 10, 9, 2, 2, 5, 6, 5, 4, 6, 5, 6, 5],
})

# What the agent wrote: the mean of all cells in each group
print(cells.groupby("group")["lyz"].mean())

# What we asked: do treated MICE have more? One number for each mouse first
mice = cells.groupby(["group", "mouse"])["lyz"].mean()
print(mice.round(2))
print(mice.groupby("group").mean().round(2))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
group
control    5.25
treated    7.75
Name: lyz, dtype: float64
group    mouse
control  m3       5.00
         m4       5.50
treated  m1       9.67
         m2       2.00
Name: lyz, dtype: float64
group
control    5.25
treated    5.83
Name: lyz, dtype: float64
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-read-what-an-agent-wrote)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **حد میتوکندری رو سخت‌تر کن: ۰٫۰۵ به‌جای ۰٫۲۰.**

  ``` default
  - (cells["mito"] < 0.20)
  + (cells["mito"] < 0.05)
  ```

  سه تا از چهار سلول رفتن و از اهداکننده B هیچی نمونده. جدول میانگین‌ها به همون مرتبی قبله.

  عدد یه مقاله، قانون طبیعت نیست. هوش مصنوعی این عددها رو از مطالعه‌های دیگه برمی‌داره، پس ببین مال تو چی رو دور می‌ریزه.

- **بذار موش دوم هم موافق باشه: ۹ و ۹ به‌جای ۲ و ۲.**

  ``` default
  - 9, 10, 9, 11, 10, 9, 2, 2,
  + 9, 10, 9, 11, 10, 9, 9, 9,
  ```

  حالا m1 می‌شه ۹٫۶۷ و m2 می‌شه ۹٫۰۰. میانگین سلول‌ها ۹٫۵۰ و میانگین موش‌ها ۹٫۳۳، هر دو در برابر ۵٫۲۵.

  وقتی دو راه به یه جا می‌رسن، بیشتر می‌تونی به نتیجه اعتماد کنی. از هوش مصنوعی راه دوم رو بخواه، نه توضیح بلندتر راه اول.

- **به تابع فراموش‌کار یه return بده.**

  ``` default
  -     count / total  
  +     return count / total  
  ```

  به‌جای None چاپ می‌کنه ۰٫۰۰۲.

  یه کلمه جا افتاده و ممکنه یه ستون کامل خالی بمونه. اگه None یا NaN دیدی، دنبال تابعی بگرد که یادش رفته جواب بده.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/python.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`4-python/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/4-python/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4، pandas 2.3.

## خودت امتحان کن

از هوش مصنوعی ده خط پایتون بخواه که بشمره هر حرف چند بار توی یه متن دی‌ان‌ای اومده. قبل از اجرا، بلند بگو هر خط چی کار می‌کنه. بعد بپرس با حرف کوچیک و با N چی می‌شه. توی کد بود؟

آماده‌ای بیشتر بخونی؟ [پایتون برای جدول‌های اومیکس](https://arashabadi.github.io/patoq/fa/python-omics.html) یه اسکریپت واقعی تک‌سلولی رو خط به خط می‌خونه.

## منبع رو بخون

- [The Python Tutorial](https://docs.python.org/3/tutorial/)

  Python documentation

  آموزش رسمی. فصل‌های ۳ تا ۵ همین صفحه‌ان، آروم‌تر و کامل.

- [Plotting and Programming in Python](https://swcarpentry.github.io/python-novice-gapminder/)

  Software Carpentry

  یه دوره رایگان یک‌روزه که از داده شروع می‌کنه.

- [10 minutes to pandas](https://pandas.pydata.org/docs/user_guide/10min.html)

  pandas documentation

  جدول‌ها، با هر چیزی که اول بهش برمی‌خوری.
