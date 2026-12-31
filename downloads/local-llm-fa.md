---
title: "مدلی مال خودت"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/local-llm.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/local-llm.html>

# هوش مصنوعی می‌تونه توی لپ‌تاپ من زندگی کنه، بدون اینترنت؟

آره. مدل زبانی یه فایله، و بعضی از این فایل‌ها رایگانن. این صفحه نشون می‌ده چی جا می‌شه، چرا کند می‌شه، چرا یادش می‌ره، و چه کاری رو می‌شه بهش سپرد. ریاضی لازم نداری، فقط یه کم صبر و چند گیگ جای خالی.

## چرا یکی توی خونه نگه داریم؟

بیشتر روزها یه مدل بزرگ روی سرور یکی دیگه بهتر و تندتره. باغچه هم جای میوه‌فروشی رو نمی‌گیره. ولی دلیل‌های خوبی هست که یه چیزی توی خونه بکاری.

- **هیچی از خونه بیرون نمی‌ره.** داده بیمار، جدول منتشرنشده، داوری‌ای که قول دادی محرمانه بمونه: با مدلی روی کامپیوتر خودت، متن همون‌جا می‌مونه. ولی اول بپرس قانون بیمارستان یا دانشگاهت همین رو هم اجازه می‌ده یا نه.
- **بدون اینترنت کار می‌کنه،** توی قطار، توی روستا، یا روزی که اینترنت قطعه.
- **یه‌شبه عوض نمی‌شه.** یه سرویس ممکنه عوض یا تعطیل بشه. فایل روی دیسکت سال بعد هم همونه، پس می‌شه یه تحلیل رو تکرار کرد.
- **یاد می‌گیری چطور کار می‌کنه.** این برای هر مدل دیگه‌ای هم به درد می‌خوره.

و دلیل‌های مخالف: کامپیوتر ضعیف، کار سخت، وقت کم. یه مدل کوچیک یه اسکریپت کوتاه تمیز می‌نویسه، یادداشت مرتب می‌کنه و یه خطا رو توضیح می‌ده. توی یه پروژه بزرگ گم می‌شه، و با اعتمادبه‌نفس کامل هم بهت جواب می‌ده.

## جا می‌شه؟

مدل یه فهرست خیلی بلند از عدده که بهشون می‌گن وزن. «9B» یعنی نه میلیارد تا. کامپیوتر برای جواب دادن باید کل فهرست رو توی حافظه نگه داره، کنار سیستم و مرورگر و گفت‌وگوی تو.

با ۱۶ بیت برای هر عدد، نه میلیارد تا می‌شه ۱۸ گیگابایت. این توی کامپیوتری با ۱۶ گیگ جا نمی‌شه.

> **میرزا: پیانو فقط بدون پایه از در رد می‌شه. پایه‌ها رو باز می‌کنی و هنوز می‌زنه.**
>
> تعداد وزن ضربدر بیت، تقسیم بر هشت. این رو قبل از دو ساعت دانلود حساب کن!

هر عدد رو با حدود ۵ بیت بنویس، فایل می‌شه ۵٫۵ گیگ. حالا جا هست. اگه کامپیوترت کارت گرافیک داره، حافظه خود کارت مهمه، چون کار اونجا تنده. توی مک‌های سری M هر دو از یه حافظه استفاده می‌کنن.

هیچ‌وقت تا لبه پرش نکن. وقتی حافظه تموم بشه، کامپیوتر روی دیسک می‌نویسه، همه‌چیز می‌خزه و دیسک هم فرسوده می‌شه.

<img src="figures/own-fit-fa.svg" style="width:62.0%" alt="مدل، گفت‌وگو و مرورگر توی یه حافظه" />

**فایل چقدره؟**

``` math
G = \frac{n \times b}{8}
```

میلیارد وزن، ضربدر بیت هرکدوم. هشت بیت یه بایته، پس تقسیم بر هشت.

- $`n`$: چند میلیارد وزن. همون ۹ توی 9B.
- $`b`$: هر وزن حق داره چند بیت داشته باشه.
- $`8`$: هشت بیت می‌شه یه بایت. همیشه همین بوده.
- $`G`$: اندازه به گیگابایت. با رمت مقایسه‌اش کن!

``` python
memory = 16
others = 5
talk = 1.5
models = [("9 billion, 16 bits each", 9, 16), ("9 billion, about 5 bits", 9, 4.9),
          ("27 billion, about 5 bits", 27, 4.9), ("4 billion, about 5 bits", 4, 4.9)]


def size(billions, bits):
    return billions * bits / 8


assert size(8, 8) == 8
for name, billions, bits in models:
    need = size(billions, bits) + talk + others
    print(f"{name}: file {size(billions, bits):.1f} GB, all together {need:.1f} of {memory}:", "fits" if need <= memory else "too large")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
9 billion, 16 bits each: file 18.0 GB, all together 24.5 of 16: too large
9 billion, about 5 bits: file 5.5 GB, all together 12.0 of 16: fits
27 billion, about 5 bits: file 16.5 GB, all together 23.0 of 16: too large
4 billion, about 5 bits: file 2.5 GB, all together 8.9 of 16: fits
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-will-it-fit)

## همون عددها، با خط‌کش زمخت‌تر.

به کوتاه کردن عددها می‌گن کوانتیزه کردن (quantization). یه خط‌کش رو تصور کن. اگه خط زیاد داشته باشه می‌خونی ۷٫۳ سانتی‌متر، اگه کم داشته باشه می‌گی «حدود ۷». هر وزن می‌پره روی نزدیک‌ترین خط.

> **میرزا: «حدود دو قاشق شکر» هنوز چایی خوبی می‌ده. «یه کم پودر سفید» نه!**
>
> گرد کردن عیبی نداره، تا جایی که دستور پخت از هم نپاشه. برای بیشتر مدل‌ها این مرز زیر ۴ بیته.

با ۴ بیت فقط ۱۵ تا خط داری. عددهای کد ما اون‌وقت حدود ۹ درصد خطا دارن، ولی مدل هنوز خوب حرف می‌زنه، چون خطاهای ریز به همه طرف می‌رن. هر دسته کوچیک از وزن‌ها خط‌کش خودش رو داره، پس یه غول بقیه رو خراب نمی‌کنه. اسم فایل همین‌ها رو می‌گه: [`Q4_K_M`](https://huggingface.co/docs/hub/en/gguf) یعنی حدود ۴ تا ۵ بیت توی همین دسته‌ها، و برای شروع انتخاب خوبیه.

با ۲ بیت سه تا خط می‌مونه و شروع می‌کنه به چرت گفتن. پس اگه مجبوری انتخاب کنی: مدل کوچیک‌تر با عددهای خوب بهتر از یه بزرگه با عددهای داغون. اول از همه هم کار با ابزار و فرم‌های دقیق خراب می‌شه.

<img src="figures/own-bits-fa.svg" style="width:62.0%" alt="وزن‌هایی که به پله‌های کمتر گرد می‌شن" />

``` python
import numpy as np

rng = np.random.default_rng(0)
weights = rng.normal(0, 0.02, (128, 32))


def pack(numbers, bits):
    top = 2 ** (bits - 1) - 1
    # Each small group gets its own ruler, so one large weight does not spoil all others
    ruler = np.abs(numbers).max(axis=1, keepdims=True) / top
    return np.round(numbers / ruler) * ruler


def error(bits):
    return np.sqrt(np.mean((pack(weights, bits) - weights) ** 2)) / weights.std()


assert error(8) < error(4) < error(2)
for bits in (8, 4, 2):
    print(f"{bits} bits: file {bits / 16:.0%} of the size, numbers off by {error(bits):.1%}")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
8 bits: file 50% of the size, numbers off by 0.5%
4 bits: file 25% of the size, numbers off by 9.5%
2 bits: file 12% of the size, numbers off by 64.6%
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-fewer-bits)

## یه میز کوچیک، و همه‌چیز روش.

بزرگ‌ترین غافلگیری اینه: مدل هیچی یادش نمی‌مونه. برای هر جواب، برنامه کل گفت‌وگو رو دوباره می‌ذاره جلوش: دستورها، فایل‌هات، هر چی هر دو گفتین. به این می‌گن زمینه (context)، و روی میزی با اندازه ثابت قرار می‌گیره.

> **میرزا: یه کارمند نابغه بدون حافظه. هر صبح باید کل پرونده رو دوباره بذاری روی میزش.**
>
> میز که پر بشه، صفحه‌های اول روی زمینن. خودش هم چیزی نمی‌گه!

میز هم حافظه می‌خواد. برای هر تکه کلمه (توکن، حدود سه‌چهارم یه کلمه انگلیسی، و توی فارسی خیلی وقت‌ها کمتر) مدل توی هر لایه یادداشت نگه می‌داره. توی یه مدل معروف با ۸ میلیارد وزن، این می‌شه ۱۲۸ کیلوبایت برای یه توکن. گفت‌وگویی با ۳۲۷۶۸ توکن ۴٫۳ گیگ می‌گیره، جدا از خود مدل.

پس برنامه‌ها میز رو کوچیک نگه می‌دارن، مگر اینکه خودت بخوای. [Ollama فقط ۴۰۰۰ توکن می‌ده](https://docs.ollama.com/context-length) وقتی حافظه گرافیک کمه. یه مقاله بلند بذار، اولش بی‌سروصدا می‌افته. بعد یه خلاصه عالی از صفحه‌های آخر می‌گیری!

<img src="figures/own-desk-fa.svg" style="width:62.0%" alt="گفت‌وگویی که میز رو پر می‌کنه" />

**یه گفت‌وگوی بلند چقدر خرج داره**

``` math
K = \frac{2 \times l \times h \times d \times c \times t}{10^{9}}
```

برای هر توکن دو تا یادداشت، توی هر لایه و هر سر. بعد ضربدر طول گفت‌وگو.

- $`t`$: چند تا توکن روی میزه.
- $`l`$: لایه‌های مدل. متن از همشون رد می‌شه.
- $`h`$: سرهای هر لایه. هرکدوم حواسش به یه چیز دیگه‌ست.
- $`d`$: هر یادداشت چند تا عدد داره.
- $`2`$: یه کلید و یه مقدار: درباره چیه، و چی می‌گه.
- $`c`$: هر عدد چند بایت جا می‌گیره.
- $`10^{9}`$: یه میلیارد بایت می‌شه یه گیگابایت.
- $`K`$: حافظه گفت‌وگو به گیگابایت. جدا از خود مدل.

``` python
# Llama 3.1 with 8 billion weights, from its public settings
layers, heads, width = 32, 8, 128
each_number = 2

# A key and a value for every layer: that is the 2 in front
one_token = 2 * layers * heads * width * each_number
assert one_token == 131_072

for tokens in (4_096, 32_768, 131_072):
    print(f"{tokens:>7,} tokens on the desk: {tokens * one_token / 1e9:.1f} GB")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
  4,096 tokens on the desk: 0.5 GB
 32,768 tokens on the desk: 4.3 GB
131,072 tokens on the desk: 17.2 GB
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-the-desk)

## چرا منتظرم؟

دو تا چیز وقت می‌گیره. اول همه چیزهای روی میز رو می‌خونه، بعد می‌نویسه، توکن به توکن. خوندن تنده، نوشتن کند. توی مثال ما ثانیه‌ای ۳۰۰ تا می‌خونه و ۳۰ تا می‌نویسه.

> **میرزا: جواب نامه به سه دلیل دیر می‌شه: خوندن قبلی‌ها، فکر کردن، و خط نوشتن کند.**
>
> ببین کدومشونه. برای کسی که یه ساعت فکر می‌کنه، خودکار تندتر فایده نداره.

خیلی از مدل‌ها قبل از جواب فکر می‌کنن. این هم نوشتنه، فقط پنهونه. دو هزار توکن فکر بیشتر از یه دقیقه خرج داره. برای کارهای کوچیک «کم» یا «خاموش» رو انتخاب کن و امتحان کن جواب‌ها هنوز خوبن یا نه.

> **میرزا: گارسون می‌گه «بذار فکر کنم»، و یه دقیقه بعد با لیوان آبت برمی‌گرده!**
>
> برای آب آوردن فکر لازم نیست. برای کارهای ریز خاموشش کن.

و یه فایل بلند، قبل از اولین کلمه وقت می‌گیره. برنامه‌های خوب یادشون می‌مونه چی خوندن، تا وقتی فقط به آخرش اضافه کنی. اولش رو عوض کنی، همه رو از نو می‌خونه.

یه معمای دیگه: مدلی با ۳۵ میلیارد وزن می‌تونه از یکی با ۲۷ میلیارد تندتر باشه. توی اولی که بهش می‌گن «ترکیب متخصص‌ها» (mixture of experts)، برای هر توکن فقط حدود ۳ میلیارد کار می‌کنن و بقیه مرخصی‌ان. برای هر توکن، همه وزن‌های شاغل باید از حافظه رد بشن، و تنگ‌ترین جا همین راهه. پس فایل بزرگ همیشه کند نیست، ولی همیشه جا می‌خواد.

<img src="figures/own-time-fa.svg" style="width:62.0%" alt="ثانیه‌ها کجا می‌رن" />

``` python
reading, writing = 300, 30


def seconds(read, thought, answer):
    return read / reading + (thought + answer) / writing


print(f"short question, short answer: {seconds(200, 0, 300):.0f} s")
print(f"the same, but it thinks first: {seconds(200, 2000, 300):.0f} s")
print(f"with a long file in front: {seconds(12000, 0, 300):.0f} s")

# For each piece it must carry all working weights through the memory once
road = 120
for name, working in {"all 27 billion weights work": 16.5, "35 billion, but 3 of them work": 1.8}.items():
    assert working < road
    print(f"{name}: at most {road / working:.0f} pieces a second")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
short question, short answer: 11 s
the same, but it thinks first: 77 s
with a long file in front: 50 s
all 27 billion weights work: at most 7 pieces a second
35 billion, but 3 of them work: at most 67 pieces a second
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-where-the-time-goes)

## حالا یه چیزی ازش بپرس.

راحت‌ترین در، یه برنامه با پنجره‌ست: [LM Studio](https://lmstudio.ai/) یا [Ollama](https://ollama.com/). یه مدل انتخاب می‌کنی، صبر می‌کنی دانلود بشه، اینترنت رو قطع می‌کنی و حرف می‌زنی. اگه [ترمینال](https://arashabadi.github.io/patoq/fa/terminal.html) رو دوست داری، این خط‌ها همون کار رو می‌کنن.

فرمان آخر برای پژوهش مهمه. یه برنامه سوال رو می‌فرسته و یه فرم ثابت پس می‌گیره، بدون پنجره چت. دما (temperature) صفره، پس مدل هر بار بهترین حدسش رو می‌گه، و `num_ctx` اندازه میز رو تعیین می‌کنه. آدرسش `localhost` ـه: کامپیوتر خودت.

``` bash
# This needs Ollama: https://ollama.com. It downloads 3.3 GB, once
ollama pull qwen3.5:4b
ollama run qwen3.5:4b "Explain in one sentence what a UMI is."

# The same from a program: a fixed form, no luck, and enough room for the text
curl -s http://localhost:11434/api/generate -d '{
  "model": "qwen3.5:4b",
  "prompt": "Markers: CD3D, CD3E. Which cell type? Answer as JSON with the key cell_type.",
  "format": "json", "stream": false,
  "options": {"temperature": 0, "seed": 0, "num_ctx": 8192}
}'
```

این یکی رو خودمون اجرا نکردیم، چون یه مدل روی کامپیوتر خودت می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-ask-it)

## کدوم رو بردارم؟

این جدول زود قدیمی می‌شه. اندازه‌ها رو ۷ دی ۱۴۰۵ از [کتابخونه Ollama](https://ollama.com/library) خوندیم. ستون «رم» تخمین خودمونه: فایل، یه گفت‌وگوی متوسط و یه کم هوا.

| مدل | فایل | رم | برای |
|----|----|----|----|
| `qwen3.5:4b` | 3.3 GB | 8 GB | امتحان اول، متن کوتاه |
| `gemma4:e4b` | 6.6 GB | 12 GB | متن و عکس |
| `qwen3.5:9b` | 6.6 GB | 16 GB | اسکریپت کوچیک، یادداشت، فرم |
| `gemma4:26b` | 16 GB | 32 GB | کار بلندتر، فقط بعضی وزن‌ها فعالن |
| `medgemma2:e4b` | 6.6 GB | 12 GB | متن و عکس پزشکی، برای پژوهش و هیچ‌وقت برای تشخیص |
| `embeddinggemma` | 0.6 GB | 2 GB | چیزی نمی‌نویسه. متن‌های هم‌معنی رو پیدا می‌کنه |

با امتیاز روی پوستر انتخاب نکن. ده تا کار کوچیک از هفته خودت بردار که جوابشون رو می‌دونی، و بده دو تا مدل انجام بدن. فارسی رو بیشتر امتحان کن: خیلی از مدل‌های کوچیک بهتر می‌فهمنش تا بنویسنش. و مجوزش رو بخون، چون «دانلود رایگان» همیشه یعنی آزاد برای هر کاری؟ نه.

## «ولی من که گفته بودم!»

با یه قانون شروع می‌کنی: بدون اجازه من چیزی نصب نکن. بعد دو ساعت کار می‌کنی.

> **میرزا: بابابزرگ کل قصه سفرش رو تعریف می‌کنه. کلید رو کجا گذاشته؟ یادش نیست.**
>
> خلاصه همون بابابزرگه. کلید رو بنداز به جاکلیدی: یه فایل که هر بار خونده می‌شه.

میز پر می‌شه. حالا برنامه یا قدیمی‌ترین خط‌ها رو می‌ندازه، یا می‌ذاره مدل ازشون یه خلاصه بنویسه ([OpenCode همین کار رو می‌کنه](https://opencode.ai/docs/compaction/)، بقیه هم). توی خلاصه، تصویر کلی می‌مونه و ریزه‌کاری می‌ره. قانون تو ریزه‌کاری بود.

سه تا چیز کمک می‌کنه، و هیچ‌کدوم مدل بزرگ‌تر نمی‌خواد. قانون‌ها و تصمیم‌ها رو توی فایلی بنویس که هر بار اول کار خونده می‌شه، مثل `AGENTS.md` یا `NOTES.md`. برای هر کار یه گفت‌وگوی تازه باز کن. و اگه همه‌چیز جایی نگه داشته شده باشه، می‌شه خط‌های قدیمی رو جست‌وجو کرد و دوباره گذاشت روی میز. کد ما دنبال کلمه مشترک می‌گرده. یه مدل امبدینگ (embedding) خط‌هایی رو هم پیدا می‌کنه که همون معنی رو با کلمه‌های دیگه می‌گن، حتی بین دو تا زبون.

<img src="figures/own-forget-fa.svg" style="width:62.0%" alt="حرف‌های قدیمی از یه میز کوچیک می‌افتن" />

``` python
import re

talk = ["Never install a package without asking me.", "The raw samples are in the folder raw.",
        "Keep cells with at least 200 genes.", "Figure 5 shows the lungs.",
        "Make the title larger.", "Now make it blue.", "Thanks, that looks good."]
room = 3
small = {"the", "a", "is", "in", "me", "it", "to", "now", "may", "i", "with", "at", "of"}


def words(line):
    return set(re.findall(r"[a-z]+", line.lower())) - small


question = "May I install a package to read the samples?"
desk = talk[-room:]
archive = sorted(talk, key=lambda line: len(words(line) & words(question)), reverse=True)

assert talk[0] not in desk
print("on the desk:", desk)
print("from the archive:", archive[:2])
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
on the desk: ['Make the title larger.', 'Now make it blue.', 'Thanks, that looks good.']
from the archive: ['Never install a package without asking me.', 'The raw samples are in the folder raw.']
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-it-forgets)

## ده تا قدم خوب، یه روز بد.

بهش ابزار بده تا بتونه فایل بخونه و فرمان اجرا کنه، چت می‌شه ایجنت (agent). به برنامه دور مدل که ابزارها رو نگه می‌داره، اجازه می‌گیره و آزمون‌ها رو اجرا می‌کنه می‌گن هارنس (harness).

> **میرزا: یه پیغام رو در گوش ده تا رفیق بگو. همه حواسشون جمعه، ولی آخرش درباره یه بزه!**
>
> بذار هر کی قبل از رد کردن بلند تکرارش کنه. آزمون بعد از هر قدم یعنی همین.

فرض کن هر قدم از ۱۰۰ بار ۹۵ بار خوب پیش می‌ره. خوبه، نه؟ بعد از ده قدم فقط ۶۰ درصد کارها هنوز بی‌اشتباهن، بعد از سی قدم ۲۱ درصد.

حالا بذار هر قدم رو چیزی چک کنه که خود مدل نیست، و یه بار دیگه امتحان کنه. اون‌وقت سی قدم توی ۹۳ درصد دووم میاره. یه آزمون، یه بررسی نوع، یه نگاه به `git diff`: این چیزهای کوچیک از یه مدل باهوش‌تر بیشتر کمک می‌کنن. توی یه [آزمایش از سازنده خودش](https://itayinbarr.substack.com/p/honey-i-shrunk-the-coding-agent)، همون مدل کوچیک توی یه هارنس معمولی ۱۹ درصد تمرین‌ها رو حل کرد و توی یکی که برای مدل کوچیک ساخته شده بود ۴۶ درصد.

پس کار کوچیک بده: هدف، فایل‌هایی که حق داره بهشون دست بزنه، و فرمانی که ثابت می‌کنه تموم شده. بذار قبل از تغییر یا نصب اجازه بگیره، و کارهای برگشت‌ناپذیر رو ممنوع کن. و «تموم شد» رو بخون «لطفا چک کن».

<img src="figures/own-chain-fa.svg" style="width:62.0%" alt="زنجیری از قدم‌ها، با چک و بدون چک" />

**کل زنجیر دووم میاره؟**

``` math
P = p^{n}
```

همه قدم‌ها باید خوب پیش برن، پس شانس‌ها رو در هم ضرب کن.

- $`p`$: شانس اینکه یه قدم خوب پیش بره.
- $`n`$: کار چند تا قدم داره.
- $`p^{n}`$: p ضربدر p ضربدر p، برای هر قدم یه بار.
- $`P`$: شانس اینکه اصلا هیچی خراب نشه.

``` python
right = 0.95


def all_right(steps, tries=1):
    one = 1 - (1 - right) ** tries
    return one**steps


assert all_right(1) == right
for steps in (1, 10, 30):
    print(f"{steps:>2} steps: {all_right(steps):.0%} go through without a mistake,",
          f"{all_right(steps, tries=2):.0%} if each step is checked and may try once more")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
 1 steps: 95% go through without a mistake, 100% if each step is checked and may try once more
10 steps: 60% go through without a mistake, 98% if each step is checked and may try once more
30 steps: 21% go through without a mistake, 93% if each step is checked and may try once more
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-ten-steps)

## جواب ثابت، جواب درست نیست.

فرض کن می‌ذاری مدل روی دویست گروه سلول اسم بذاره. قبل از اعتماد، بیست تا بردار که یه متخصص اسم گذاشته، هرکدوم رو پنج بار بپرس و سه چیز رو بشمار: فرم رو رعایت می‌کنه؟ هر بار همون رو می‌گه؟ و درست می‌گه؟

خط سوم خروجی رو ببین. پنج بار «monocyte»، کاملا ثابت، کاملا غلط. دمای صفر باعث می‌شه مدل خودش رو تکرار کنه. داناش نمی‌کنه.

برای مقاله یه قانون بهتر هم هست: [مدل رو از راهی که داده‌هات می‌رن دور نگه دار](https://doi.org/10.1016/j.patter.2026.101644). بذار توی نوشتن کد کمکت کنه، کد رو بخون، و بذار کد عددها رو بسازه. اگه خود مدل باید چیزی رو تصمیم بگیره، یکی با وزن‌های باز بردار، اسم و نسخه و تنظیماتش رو بنویس، و همه جواب‌ها رو نگه دار.

``` python
allowed = {"T cell", "B cell", "monocyte", "unknown"}
# What the model said in five runs, and what an expert says. Invented
answers = {"CD3D CD3E": (["T cell"] * 5, "T cell"),
           "MS4A1 CD79A": (["B cell", "B cell", "B lymphocyte", "B cell", "B-cell"], "B cell"),
           "PECAM1 VWF": (["monocyte"] * 5, "unknown"),
           "LYZ S100A8": (["monocyte", "monocyte", "T cell", "monocyte", "unknown"], "monocyte")}

for markers, (said, truth) in answers.items():
    valid = [a for a in said if a in allowed]
    steady = max(said.count(a) for a in set(said)) / len(said)
    correct = said.count(truth) / len(said)
    assert 0 < steady <= 1
    print(f"{markers}: on the form {len(valid)} of 5, steady {steady:.0%}, right {correct:.0%}")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
CD3D CD3E: on the form 5 of 5, steady 100%, right 100%
MS4A1 CD79A: on the form 3 of 5, steady 60%, right 60%
PECAM1 VWF: on the form 5 of 5, steady 100%, right 0%
LYZ S100A8: on the form 5 of 5, steady 60%, right 60%
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-check-the-answer)

## برنامه‌ها، و چند تا مراقبت.

| برنامه | چیه | کی برش داری |
|----|----|----|
| [`Ollama`](https://ollama.com/) | مدل رو دانلود و اجرا می‌کنه، با یه پنجره ساده | می‌خوای پنج دقیقه‌ای شروع کنی |
| [`LM Studio`](https://lmstudio.ai/) | همون، با دکمه‌های بیشتر | دوست داری همه تنظیم‌ها رو ببینی |
| [`llama.cpp`](https://github.com/ggml-org/llama.cpp) | موتوری که توی خیلی‌هاشونه | کنترل کامل می‌خوای |
| [`OpenCode`](https://opencode.ai/) | ایجنتی برای فایل و کد، که با مدل محلی هم کار می‌کنه | چیزی بیشتر از چت می‌خوای |
| [`Colab`](https://arashabadi.github.io/patoq/fa/colab.html) | یه کارت گرافیک امانتی | کامپیوترت کوچیکه، و متن محرمانه نیست |

- **«محلی» جایی تموم می‌شه که یه ابزار شروع می‌شه.** جست‌وجوی وب، افزونه یا حساب کاربری می‌تونه متنت رو بفرسته بیرون. ببین چی روشنه، و یه بار با اینترنت قطع امتحان کن.
- **گرما.** جواب بلند و فکر بلند تراشه رو مشغول نگه می‌داره. حالت کم‌مصرف باتری، فکر کمتر و گفت‌وگوی کوتاه‌تر بیشتر از همه کمک می‌کنن. بذار مدل وقتی کسی سوالی نداره از رم بره بیرون.
- **یکی‌یکی.** سه تا ایجنت روی یه کامپیوتر کوچیک سه برابر تند کار نمی‌کنن. توی صف وایمیسن.
- **یه چیز رو عوض کن.** مدل دیگه، تنظیم دیگه، هارنس دیگه: هیچ‌وقت همه رو توی یه شب، وگرنه نمی‌فهمی چی کمک کرد.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **حساب رو برای کامپیوتری با ۸ گیگ رم امتحان کن.**

  ``` default
  - memory = 16
  + memory = 8
  ```

  حتی مدل کوچیک ۴ میلیاردی با همه چیزهای دورش ۸٫۹ گیگ می‌خواد. مرورگر رو ببند، جا می‌شه.

  هوش مصنوعی‌ای که یه مدل رو پیشنهاد می‌ده نمی‌دونه دیگه چی روی کامپیوترت بازه. خودت حسابش کن.

- **یه مدل بهتر بردار: هر قدم از ۱۰۰ بار ۹۹ بار خوب پیش می‌ره.**

  ``` default
  - right = 0.95
  + right = 0.99
  ```

  سی قدم حالا توی ۷۴ درصد دووم میاره. مدل ضعیف‌تر با چک، توی ۹۳ درصد دووم آورد.

  چک از مدل بهتر برنده‌ست. پس قبل از اینکه هوش مصنوعی قوی‌تری بخوای، بپرس کی کارش رو امتحان می‌کنه.

- **همون سوال رو با کلمه‌های دیگه بپرس: «اجازه دارم نرم‌افزار تازه اضافه کنم؟»**

  ``` default
  - question = "May I install a package to read the samples?"
  + question = "Am I allowed to add new software?"
  ```

  حالا هیچ کلمه‌ای مشترک نیست. قانون فقط چون اول فهرسته برمی‌گرده، از روی شانس. امتیاز همه خط‌ها صفره.

  جست‌وجوی کلمه، همون معنی با کلمه‌های دیگه رو نمی‌بینه. مدل‌های امبدینگ برای همینن. از ابزارت بپرس کدوم رو استفاده می‌کنه.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`10-local-llm/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/10-local-llm/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4، Bash 3.2.

## خودت امتحان کن

ده تا کار کوچیک از هفته پیشت بردار که جوابشون رو می‌دونی. بده به یه مدل روی کامپیوترت و به یه مدل بزرگ بیرون. فقط متن‌هایی که اجازه دارن از خونه برن بیرون. بشمار: چند تا درست بود، چقدر منتظر موندی، و چند تا از غلط‌ها درست به نظر می‌رسیدن. کار یازدهم رو بهش می‌دی؟

## منبع رو بخون

- [Designing reproducible large-language-model-assisted scientific analyses](https://doi.org/10.1016/j.patter.2026.101644)

  Dunn, Schultz and Musser. Patterns, 2026

  شش تا قانون کوتاه برای علم با مدل. اولیش: از راه داده دور نگهش دار.

- [Harness engineering for coding agent users](https://martinfowler.com/articles/harness-engineering.html)

  Birgitta Böckeler. martinfowler.com, 2026

  راهنما قبل از کار، حسگر بعد از کار. یه متن آروم درباره برنامه دور مدل.

- [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

  Anthropic

  چرا یه فهرست کار توی فایل بیشتر از حافظه بلندتر کمک می‌کنه.

- [GGUF](https://huggingface.co/docs/hub/en/gguf)

  Hugging Face documentation

  حرف‌های اسم فایل‌ها یعنی چی.

- [Context length](https://docs.ollama.com/context-length)

  Ollama documentation

  میز چقدره، و چطور بزرگ‌ترش کنی.
