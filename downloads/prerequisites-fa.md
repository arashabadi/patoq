---
title: "از کجا شروع کنیم"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/prerequisites.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/prerequisites.html>

# اگه خطی رو بلد نباشی، از کجا شروع می‌کنی؟

من اول دنبال یه الگوی تکراری می‌گردم. بیا یه بار با خط میخی فارسی باستان امتحان کنیم و یه بار با [دی‌ان‌ای (DNA)](https://www.genome.gov/genetics-glossary/Deoxyribonucleic-Acid).

## کدوم کلمه دوباره اومده؟

بخشی از [کتیبه داریوش](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/) توی [تخت‌جمشید](https://www.livius.org/articles/place/persepolis/) رو برات آوردم. روی نوشته بکش. کدوم کلمه رو قبلا دیدی؟

> **میرزا: توی یه شهر غریب سه بار از جلوی یه در زرد رد می‌شی.**
>
> نمی‌دونی پشتش چیه، ولی حالا می‌دونی مهمه. الگو همین‌جوری شروع می‌شه.

من یه گروه هفت‌تایی از نشونه‌ها رو چند بار می‌بینم. هنوز معنیش رو نمی‌دونیم، ولی می‌تونیم جاهاش رو علامت بزنیم.

خط فارسی باستان تا حدی هجاییه: هر نشونه معمولا یه صامت با مصوتشه، مثل «خا» یا «یا» با صدای کوتاه. یه گوه کج هم کلمه‌ها رو از هم جدا می‌کنه. این گوه برای کسی که رمز خط رو باز می‌کنه هدیه‌ست، چون قبل از خوندن حتی یه صدا، اول و آخر کلمه معلومه. دی‌ان‌ای همچین گوه‌ای نداره. پیدا کردن اول و آخر «کلمه‌هاش» خودش یه شاخه از بیوانفورماتیکه.

حالا [ترجمه کتیبه](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/) رو ببین. اون کلمه یعنی «شاه». توی «شاه شاهان» هم پیداش می‌کنی. می‌بینی چطور همین الگو توی یه کلمه بلندتر هم اومده؟

خود این خط هم تقریبا همین‌جوری باز شد. سال ۱۸۰۲ گئورگ فریدریش گروتفند حدس زد کتیبه‌های شاهی یه جمله ثابت دارن: یه اسم، بعد «شاه بزرگ، شاه شاهان، پسر فلانی». دنبال کلمه‌ای گشت که تکرار می‌شه و گاهی ته‌اش بلندتر می‌شه، و اون رو با خانواده داریوش و خشایارشا مقایسه کرد. یه حدس، یه الگو و یه واقعیت بیرونی که می‌تونه حدس رو رد کنه. روش این کتاب هم همینه.

<img src="figures/script-fa.svg" style="width:62.0%" alt="کتیبه داریوش با یه واژه تکراری" />

``` python
# Find the word that comes back, in the names of a royal inscription
text = "great king king of kings king of Persia king of lands"
words = text.split()

for word in sorted(set(words), key=words.count, reverse=True)[:3]:
    print(word, words.count(word))

# The pattern also hides inside a longer word
print([w for w in words if "king" in w and w != "king"])
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
king 4
of 3
kings 1
['kings']
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb#scrollTo=section-first-pattern)

## دی‌ان‌ای (DNA) هم یه متن بلنده.

دی‌ان‌ای فقط با چهار حرف نوشته می‌شه: A، C، G و T. پنجره کوچیک رو روی متن بکش. قانون همونه: دنبال چیزی بگرد که برمی‌گرده.

یه نسخه از ژنوم انسان حدود ۳٫۱ میلیارد حرف داره. دی‌ان‌ای دو رشته هم هست: A همیشه روبه‌روی T می‌شینه و C روبه‌روی G. پس رشته دوم اطلاعات تازه‌ای نداره، ولی برعکس خونده می‌شه و جستجوی واقعی باید هر دو رشته رو ببینه. جفت TATAAA که از سمت خودش خونده بشه، می‌شه TTTATA.

> **میرزا: هر روز ساعت هشت یه زنگ می‌شنوی، احتمالا مدرسه‌ست. احتمالا!**
>
> باز هم باید از پنجره نگاه کنی. توی دی‌ان‌ای هم کلمه تکراری دلیل نگاه کردنه، نه جواب.

اینجا TATAAA سه بار اومده. توی بعضی ژن‌ها همچین واژه‌ای درست قبل از جایی می‌شینه که رونویسی شروع می‌شه. زیست‌شناس‌ها به اون جعبه تاتا (TATA) می‌گن.

این جعبه هر جا باشه، معمولا حدود ۲۵ تا ۳۵ حرف قبل از نقطه شروع رونویسیه. پروتئینی به اسم TBP بهش می‌چسبه، دی‌ان‌ای رو خم می‌کنه و دستگاه رونویسی دورش جمع می‌شه. ولی بیشتر ژن‌های انسان جعبه تاتای روشنی ندارن. پس «جعبه تاتا نداره» یعنی «ژن نیست»؟ نه. الگو (motif) یه تمایله، نه قانون.

> **میرزا: دیدن یه کلمه توی یه یادداشت کوتاه عجیبه، توی یه کتابخونه نه.**
>
> اگه «گربه» رو توی یه صفحه پیدا کنی لبخند می‌زنی. اگه توی یه میلیون کتاب پیداش کنی می‌گی خب معلومه. پس اول بپرس متن چقدر بزرگ بوده.

تکرار یه نشانه‌ست، نه اثبات. واژه‌های کوتاه گاهی فقط از روی شانس تکرار می‌شن. برای جدا کردن این دو، زیست‌شناسی، ریاضی و محاسبات رو با هم لازم داری. اسم این ترکیب بیوانفورماتیکه.

بیا شانس رو حساب کنیم. اگه هر چهار حرف به یه اندازه زیاد بودن، یه کلمه شش‌حرفی مشخص توی هر ۴×۴×۴×۴×۴×۴ یعنی ۴۰۹۶ جا یه بار میاد. توی ۴۲ حرف ما انتظارش حدود ۰٫۰۱ بار بود و سه بار دیدیمش، پس یه خبری هست (خودم گذاشتمشون!). ولی توی سه میلیارد حرف، بیشتر از ۷۰۰ هزار بار فقط از روی شانس پیداش می‌کنی. همون کلمه توی متن کوتاه عجیبه و توی متن بلند، سروصدا.

<img src="figures/motif-fa.svg" style="width:62.0%" alt="یه واژه تکراری توی DNA" />

``` python
import re

dna = "GCTATAAAGGCGTTACGTATAAACCGTAGGCATATAAAGC"
motif = "TATAAA"

def other_strand(seq):
    """The partner of each letter, read in its own direction."""
    return seq.translate(str.maketrans("ACGT", "TGCA"))[::-1]

# (?=...) also finds copies that overlap
def places(motif, seq):
    return [m.start() for m in re.finditer(f"(?={motif})", seq)]

print("this strand: ", places(motif, dna))
print("other strand:", places(other_strand(motif), dna))
print("expected by luck here:", round((len(dna) - 5) / 4**6, 3))
print("expected by luck in 3.1 billion letters:", round(3.1e9 / 4**6))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
this strand:  [2, 17, 32]
other strand: []
expected by luck here: 0.009
expected by luck in 3.1 billion letters: 756836
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb#scrollTo=section-pattern-in-dna)

## امروز کجای کاری؟

زیست‌شناسی سوال رو می‌پرسه. ریاضی می‌گه چقدر می‌شه به جواب اعتماد کرد. محاسبات وقتی میلیون‌ها حرف داریم کار رو انجام می‌ده.

همون سوال شکل قبلی رو در نظر بگیر. زیست‌شناسی می‌گه جعبه تاتا کجا می‌تونه مهم باشه. ریاضی می‌گه از روی شانس چند تا باید ببینیم. محاسبات توی چند ثانیه سه میلیارد جا رو نگاه می‌کنه. هر کدوم رو برداری، جواب خراب می‌شه: یه فهرست بی‌معنی، یه قصه بی‌عدد، یا یه فکر خوب که کسی نمی‌تونه امتحانش کنه.

> **میرزا: قبل از پرسیدن راه، روی نقشه اون نقطه قرمز «شما اینجایید» رو پیدا کن.**
>
> بعد برو سمت گوشه‌ای که ازت دورتره. جایی که کمتر بلدی، بیشتر فرق درست می‌کنه.

صورت نارنجی رو جایی بذار که توش راحتی. تقریبا هیچ‌کس از وسط شروع نمی‌کنه. گوشه‌ای که از تو دورتره، همون جاییه که یه ساعت خوندن بیشترین کمک رو می‌کنه.

یه گوشه رو انتخاب کن: [زیست‌شناسی](https://arashabadi.github.io/patoq/fa/biology_fundamentals.html)، [ریاضی](https://arashabadi.github.io/patoq/fa/mathematics_fundamentals.html) یا [محاسبات](https://arashabadi.github.io/patoq/fa/computer_science_fundamentals.html). هرکدوم چند دقیقه وقت می‌گیره و از صفر شروع می‌شه.

<img src="figures/triangle-fa.svg" style="width:62.0%" alt="جای تو بین زیست‌شناسی، ریاضی و محاسبات" />

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **یه حرف از کلمه‌ای که دنبالشی رو عوض کن.**

  ``` default
  - motif = "TATAAA"
  + motif = "TATAGA"
  ```

  فهرست خالی می‌شه. یه حرف کافی بود تا هر سه جا گم بشن.

  طبیعت با فرق‌های کوچیک کنار میاد، جستجوی دقیق نه. وقتی ابزاری چیزی پیدا نکرد، بپرس اصلا اجازه داشت چی رو پیدا کنه.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`1-prerequisites/code/`](https://github.com/arashabadi/patoq/tree/main/book/1-start-here/1-prerequisites/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13.

## منبع رو بخون

- [Good enough practices in scientific computing](https://doi.org/10.1371/journal.pcbi.1005510)

  Wilson and others. PLOS Computational Biology, 2017

  عادت‌های ساده برای کسی که تازه کار با داده رو شروع کرده.

- [Molecular Structure of Nucleic Acids](https://doi.org/10.1038/171737a0)

  Watson, Crick. Nature, 1953

  یه صفحه که شکل دی‌ان‌ای رو توضیح داد. اون‌قدر کوتاهه که همین امروز بخونی.

- [The inscription DPa](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/)

  Livius.org

  متن همون سنگ بالا، همراه با ترجمه.
