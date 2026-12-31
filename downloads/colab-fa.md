---
title: "گوگل کولب"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/colab.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/colab.html>

# کامپیوتری که قرض می‌گیری، و کاغذی که حساب می‌کنه.

هر درس این کتاب با نوت‌بوکی تموم می‌شه که توی کولب باز می‌شه. این صفحه می‌گه این فایل چیه، از کجا اومده، کار رو کامپیوتر کی انجام می‌ده، امروز چی رایگانه، و فردا چی دیگه نیست. یه گوشی و یه حساب گوگل بسه.

## صفحه‌ای که یادشه به چه ترتیبی زدی.

نوت‌بوک صفحه‌ایه از چند تا خونه، که بهشون می‌گن سلول (این بار نه از نوع زنده). بعضی‌ها حرف دارن، بعضی‌ها کد، و جواب هر کد زیر خودش میاد. مثل یه کتاب آشپزی که خودش هم می‌پزه: یه قدم رو می‌خونی، می‌زنی، و سوپ رو می‌بینی.

> **میرزا: سوپ رو نمک می‌زنی، یادت می‌ره، دوباره نمک می‌زنی. توی دستور هنوز نوشته «یه بار نمک».**
>
> با قابلمه تمیز از بالای صفحه شروع کن. اون‌وقت سوپ راستش رو می‌گه.

پشت صفحه یه کارگر نشسته، کرنل (kernel). همه سلول‌ها حافظه‌اش رو شریکن، و براش مهم نیست یه سلول کجای صفحه‌ست. فقط می‌دونه تو به چه ترتیبی زدی.

سلول دوم رو دو بار بزن، نتیجه چیز دیگه‌ای می‌شه: ۴۱ به‌جای ۲۱. صفحه هم دقیقا همون شکلیه. این مریضی معروف نوت‌بوک‌هاست. یه مطالعه هزاران [نوت‌بوک پایتون پشت مقاله‌های زیست‌پزشکی](https://doi.org/10.1093/gigascience/giad113) رو دوباره اجرا کرد: از ۱۰۳۸۸ تایی که همه بسته‌هاشون نصب شد، ۱۲۰۳ تا تا آخر رفتن و ۸۷۹ تا همون نتیجه رو دادن.

درمانش یه دکمه‌ست. قبل از اینکه یه نتیجه رو باور کنی یا برای کسی بفرستی: Runtime و بعد «Restart session and run all». چیزی که بعدش هنوز سر جاشه، حرف خود صفحه‌ست.

<img src="figures/nb-order-fa.svg" style="width:62.0%" alt="سه تا سلول، و ترتیبی که زده می‌شن" />

``` python
notebook = {1: "count = 10", 2: "count = count * 2", 3: "result = count + 1"}


def run(order):
    memory = {}
    for number in order:
        exec(notebook[number], memory)
    return memory["result"]


assert run([1, 2, 3]) == run([1, 2, 3])
print("from top to bottom:", run([1, 2, 3]))
print("cell 2 pressed twice:", run([1, 2, 2, 3]))
print("cell 2 forgotten:", run([1, 3]))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
from top to bottom: 21
cell 2 pressed twice: 41
cell 2 forgotten: 11
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-run-in-order)

## توی فایل ipynb چیه؟

فایل رو با یه ویرایشگر ساده باز کن، صفحه‌ای نمی‌بینی، فقط متنه با کلی کروشه و آکولاد. به این شکل می‌گن JSON. یه برنامه اون رو تبدیل می‌کنه به صفحه‌ای که می‌شناسی. اسمش هم از زندگی اولش مونده: IPython NoteBook.

> **میرزا: کتاب آشپزیت رو قرض می‌دی، لیست خرید و نامه دکتر هنوز لای صفحه‌هاشه.**
>
> جواب‌ها با نوت‌بوک سفر می‌کنن. قبل از قرض دادن بتکونش!

فقط [سه تا چیز توشه](https://nbformat.readthedocs.io/en/latest/format_description.html): کدوم نسخه قانون‌ها، کی باید اجراش کنه، و فهرست سلول‌ها. هر سلول نوع و متن خودش رو می‌دونه.

و جواب‌ها هم توی فایلن، حتی عکس‌ها، به شکل کلمه‌های خیلی بلند. این دو تا نتیجه داره. فایل بزرگ می‌شه، و گیت هزار تا خط تغییرکرده نشون می‌ده، با اینکه به یکیش دست زدی. و هر کی فایل رو بگیره جواب‌ها رو هم گرفته: جدولی با بیمارها، مسیری با اسم تو، کلیدی که یه بار چاپش کردی.

پس قبل از فرستادن: Edit و بعد «Clear all outputs». توی کولب می‌تونی به یه نوت‌بوک بگی اصلا ذخیره‌شون نکنه (Edit، Notebook settings).

<img src="figures/nb-file-fa.svg" style="width:62.0%" alt="فایل نوت‌بوک، از داخل" />

``` python
import json

text = """{
 "nbformat": 4, "nbformat_minor": 5,
 "metadata": {"kernelspec": {"name": "python3", "display_name": "Python 3"}},
 "cells": [
  {"cell_type": "markdown", "id": "a1", "metadata": {}, "source": "# My first question"},
  {"cell_type": "code", "id": "b2", "metadata": {}, "execution_count": 7,
   "source": "print(len(patients))",
   "outputs": [{"output_type": "stream", "name": "stdout", "text": "12"}]}
 ]
}"""
notebook = json.loads(text)

for cell in notebook["cells"]:
    print(cell["cell_type"], "|", cell["source"], "|", len(cell.get("outputs", [])), "output")
for cell in notebook["cells"]:
    if cell["cell_type"] == "code":
        cell["outputs"], cell["execution_count"] = [], None
assert "12" not in json.dumps(notebook)
print("safe to share:", len(json.dumps(notebook)), "letters")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
markdown | # My first question | 0 output
code | print(len(patients)) | 1 output
safe to share: 337 letters
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-inside-the-file)

## از شب‌های یه دانشجو تا ماه‌های مشتری.

- **۲۰۰۱.** فرناندو پرز، دانشجوی فیزیک توی کلرادو، یه جای دلپذیرتر برای امتحان کردن پایتون می‌خواد. شب‌ها [IPython](https://ipython.readthedocs.io/en/1.x/about/history.html) رو می‌نویسه، با I یعنی تعاملی (interactive).
- **۲۰۱۱.** [IPython Notebook](https://cs-newsarchive.lbl.gov/news/2021/project-jupyter-a-computer-code-that-transformed-science/) میاد: کد و جواب و عکس و حرف توی یه صفحه مرورگر. ایده‌اش قدیمی‌تره. Mathematica از دهه ۱۹۸۰ نوت‌بوک داشت، ولی رایگان نبود. پسوند `.ipynb` هم از همین‌جا مونده.
- **۲۰۱۴.** دیگه برای صفحه مهم نیست به چه زبونی می‌نویسی، پس اسم تازه می‌گیره: [Jupyter](https://en.wikipedia.org/wiki/Project_Jupyter)، از Julia و Python و R. یه ادای احترام هم به گالیله‌ست، که شب به شب ماه‌های مشتری رو توی دفترش می‌کشید.
- **۲۰۱۷.** گوگل نسخه خودش رو برای همه باز می‌کنه و اسمش رو می‌ذاره Colaboratory، کوتاهش کولب (Colab). نصب نمی‌خواد، و چند نفر می‌تونن روی یه نوت‌بوک بنویسن.
- **۲۰۱۸.** JupyterLab پایدار می‌شه: نوت‌بوک و فایل و ترمینال کنار هم.
- **امروز.** نوت‌بوک توی ویرایشگرهایی مثل VS Code هم باز می‌شه، و یه مدل هوش مصنوعی کنار صفحه نشسته. توی کولب می‌تونه سلول‌های کامل بنویسه و اجرا کنه. مثل دستور پخت یه غریبه بخونشون.

پس ژوپیتر هم برنامه آزاده و هم قالب فایل. کولب یه سرویسه که ازشون استفاده می‌کنه. یه فایل توی هر دو باز می‌شه، و این خیلی می‌ارزه: کارت مال یه شرکت نیست.

## این کامپیوتر کیه؟

ژوپیتر معمولا روی دستگاه خودت اجرا می‌شه. کولب نه. صفحه روی گوشیت فقط یه پنجره‌ست. کار روی کامپیوتری توی یه سالن گوگل انجام می‌شه که همین الان بهت دادن و کس دیگه‌ای نمی‌بیندش.

> **میرزا: یه اتاق هتل: تمیز، آماده، و فردا یکی دیگه توش می‌خوابه. چمدونت نمی‌مونه!**
>
> دستگاه اتاق هتله، درایو خونه‌ات. سوغاتی رو همون شب ببر خونه.

روی این دستگاه متغیرهات، بسته‌هایی که نصب کردی و فایل‌هایی که ساختی زندگی می‌کنن. خود نوت‌بوک توی گوگل درایوته. این‌ها دو تا جای مختلفن، و بیشتر اشک‌های کولب از قاطی کردن همین دو تاست.

صفحه رو یه مدت ببند، یا زیادی کار کن، دستگاه [پاک می‌شه](https://research.google.com/colaboratory/faq.html). متن و کد هنوز هستن، جواب‌های قدیمی هم. ولی `count` دیگه تعریف نشده. پس هر چی طول کشیده رو توی درایو ذخیره کن، همون موقع، نه «آخر کار».

رم رو قبل از باز کردن داده نگاه کن، نه بعدش. این کد یادداشتی رو می‌خونه که هر کامپیوتر لینوکسی توش خودش رو معرفی می‌کنه.

<img src="figures/lab-where-fa.svg" style="width:62.0%" alt="صفحه تو، دستگاه گوگل و درایوت" />

``` python
import re

# In Colab, read the real one with: report = open("/proc/meminfo").read()
report = """MemTotal:       13286956 kB
MemFree:         8210764 kB
MemAvailable:   12101408 kB"""


def gigabytes(name):
    kilobytes = int(re.search(rf"{name}:\s+(\d+)", report)[1])
    return kilobytes / 1024**2


table = 100_000 * 30_000 * 8 / 1024**3
assert gigabytes("MemAvailable") < gigabytes("MemTotal")
print(f"memory: {gigabytes('MemTotal'):.1f} GB, still free to use: {gigabytes('MemAvailable'):.1f}")
print(f"the table needs {table:.1f} GB:", "it fits" if table < gigabytes("MemAvailable") else "the session will crash")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
memory: 12.7 GB, still free to use: 11.5
the table needs 22.4 GB: the session will crash
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-whose-computer)

## امروز چی رایگانه؟

گوگل قول زیادی نمی‌ده و خودش هم می‌گه: حدها [منتشر نمی‌شن و عوض می‌شن](https://research.google.com/colaboratory/faq.html). این چیزیه که ۷ دی ۱۴۰۵ تونستیم بخونیم. عددهایی که قول رسمی ندارن رو آدم‌هایی گفتن که خودشون نگاه کردن.

| چیز | رایگان | کی می‌گه |
|----|----|----|
| زمان هر نشست | حداکثر ۱۲ ساعت، خیلی وقت‌ها کمتر. صفحه بیکار زودتر بسته می‌شه | [گوگل](https://research.google.com/colaboratory/faq.html) |
| رم | حدود ۱۲ تا ۱۳ گیگابایت | کاربرها، خودت هم ببین |
| کارت گرافیک | NVIDIA T4 با ۱۶ گیگ، اگه یکی خالی باشه | [یه راهنما، ۴ دی](https://fastero.com/blog/google-colab-gpu) |
| TPU | `v5e-1` | همون |
| ساعت کار با GPU | نمی‌گن. بعد از مصرف زیاد باید صبر کنی، شاید یه روز | [گوگل](https://research.google.com/colaboratory/faq.html) |
| توش | Ubuntu 24.04, Python 3.13, R 4.6, Julia 1.12 | [فهرست گوگل](https://github.com/googlecolab/backend-info) |

طرح‌های پولی کارت قوی‌تر و رم بیشتر می‌دن، ولی اون‌ها هم قول کارت مشخصی نمی‌دن. چیزی که حتی یه لحظه هم مجاز نیست: استخراج رمزارز، پخش فایل برای بقیه، یا چند تا حساب برای دور زدن حدها.

کارت گرافیک رو فقط وقتی بردار که برنامه‌ات ازش استفاده کنه. قدم‌های معمول Scanpy یا Seurat استفاده نمی‌کنن، و ساعت‌های رایگانت الکی می‌سوزه. این سلول می‌گه چه کارتی داری و چقدرش کار می‌کنه.

``` python
import shutil
import subprocess

tool = shutil.which("nvidia-smi")
if tool:
    ask = [tool, "--query-gpu=name,memory.total,memory.used", "--format=csv,noheader"]
    print(subprocess.run(ask, capture_output=True, text=True).stdout.strip())
else:
    print("No GPU here. In Colab: Runtime, Change runtime type, T4 GPU.")
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
No GPU here. In Colab: Runtime, Change runtime type, T4 GPU.
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-free-today)

## قبل از نصف شب ببرش خونه.

درایوت رو می‌شه مثل یه پوشه به دستگاه امانتی وصل کرد. به این می‌گن مونت کردن (mount). یه پنجره اجازه می‌گیره، و بعدش `/content/drive/MyDrive` همون درایوته.

دو تا هشدار. این اجازه برای کل درایوه، پس هیچ‌وقت توی نوت‌بوک یه غریبه مونتش نکن، مگر اینکه همه سلول‌ها رو خونده باشی. و راهش کنده: ده هزار تا فایل ریز گیجش می‌کنه. یه فایل بسته‌بندی‌شده ببر، روی دستگاه بازش کن، همون‌جا کار کن و فقط نتیجه رو برگردون.

فایل دوم عادتی رو نشون می‌ده که شب‌های کامل رو نجات می‌ده: بعد از هر نمونه توی یه دفترچه کوچیک بنویس. اگه نشست بمیره، بعدی دفترچه رو می‌خونه و ادامه می‌ده. ایده پشت [resume توی نکست فلو](https://arashabadi.github.io/patoq/fa/nextflow-run.html#resume) هم همینه.

``` python
import json
import pathlib

diary = pathlib.Path("diary.json")
diary.unlink(missing_ok=True)


def work(samples, stop_after=None):
    done = json.loads(diary.read_text()) if diary.exists() else {}
    new = [s for s in samples if s not in done]
    for sample in new[:stop_after]:
        done[sample] = len(sample) * 100
        diary.write_text(json.dumps(done))
    return len(new[:stop_after]), len(done)


samples = ["s1", "s2", "s3", "s4", "s5"]
print("first evening: %d done, %d in the diary" % work(samples, stop_after=3))
print("next morning: %d done, %d in the diary" % work(samples))
assert len(json.loads(diary.read_text())) == len(samples)
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
first evening: 3 done, 3 in the diary
next morning: 2 done, 5 in the diary
```

``` python
# Only in Colab. A window asks whether this notebook may open your Drive
from google.colab import drive
drive.mount("/content/drive")

# One packed file travels faster than ten thousand small ones
!mkdir -p work && tar -xzf /content/drive/MyDrive/project/samples.tar.gz -C work

# ... your work in the folder work/ ...

!cp work/result.h5ad /content/drive/MyDrive/project/
drive.flush_and_unmount()
```

این یکی رو خودمون اجرا نکردیم، چون گوگل کولب و یه درایو می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-your-drive)

## بسته‌هام کجا رفتن؟

سوالیه که همه می‌پرسن: واقعا باید هر بار همه‌چیز رو از نو نصب کنم؟ آره، چون فردا یه دستگاه دیگه می‌گیری. به‌جاش بی‌دردسرش کن. سلول اول نوت‌بوک چیزهایی رو که نیستن نصب کنه، با همون نسخه‌هایی که داشتی: `%pip install -q scanpy==1.13`. یه دقیقه بعد آماده‌ای، و هر کی نوت‌بوکت رو بگیره هم آماده‌ست.

بعضی‌ها یه کتابخونه توی درایو نگه می‌دارن و R یا پایتون رو می‌فرستن سراغش. کار می‌کنه، ولی باز کردن هزارها فایل ریز از اونجا کنده، و وقتی کولب نسخه R یا پایتونش رو عوض کنه، کتابخونه خراب می‌شه. برای R بسته‌های از پیش ساخته لینوکس هست که ساختن طولانی رو حذف می‌کنه. [نوت‌بوک جعبه‌های داده](https://arashabadi.github.io/patoq/fa/data-structures.html) خودمون همین‌جوری شروع می‌شه.

برای یه دوره یا یه مقاله می‌تونی [یه دستگاه قدیمی‌تر رو نگه داری](https://research.google.com/colaboratory/runtime-version-faq.html): Runtime، Change runtime type، Runtime version. هرکدوم یه سال می‌مونه. برای بیشتر از اون نسخه‌ها رو بنویس، مثل درس [کاندا و داکر](https://arashabadi.github.io/patoq/fa/conda-docker.html).

``` python
from importlib.metadata import PackageNotFoundError, version

wanted = {"numpy": "2", "pandas": "2", "scipy": "1", "a-package-that-is-not-here": "1"}
missing = []
for name, first in wanted.items():
    try:
        same = version(name).split(".")[0] == first
        print(f"{name}: {'ready' if same else 'another version, look at the numbers twice'}")
    except PackageNotFoundError:
        missing.append(name)
assert len(missing) == 1
print("in the first cell write: %pip install -q", " ".join(missing))
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
numpy: ready
pandas: ready
scipy: ready
in the first cell write: %pip install -q a-package-that-is-not-here
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-same-tools-tomorrow)

## R توی کولب، و بقیه کامپیوترهای امانتی.

کولب R هم بلده: Runtime، Change runtime type، R. برای چند خط R بین سلول‌های پایتون، اول `%load_ext rpy2.ipython` و بعد بالای سلول بنویس `%%R`. پایتون اونجا راحت‌تره، و بسته‌های بزرگ R سر صبر نصب می‌شن.

| چی لازم داری | سراغ چی بری |
|----|----|
| امتحان کردن، یاد گرفتن، نشون دادن | Colab |
| کارت گرافیک با سهم هفتگی‌ای که معلومه | [Kaggle](https://www.kaggle.com/docs/notebooks) |
| کارهای بلند بیوانفورماتیک بدون کد | [Galaxy](https://usegalaxy.org/) |
| ساختار یه پروتئین از روی حرف‌هاش | [ColabFold](https://doi.org/10.1038/s41592-022-01488-1) |
| داده محرمانه | کامپیوتر خودت یا سرور موسسه‌ات |
| هزار تا نمونه | یه سرور و [نکست فلو](https://arashabadi.github.io/patoq/fa/nextflow-intro.html) |

یه نکته درباره کمکی گوشه صفحه. وقتی از هوش مصنوعی کولب استفاده می‌کنی، [گوگل سوال‌ها و کدت رو نگه می‌داره](https://research.google.com/colaboratory/faq.html) و ممکنه آدم‌ها بخوننشون. چیزی رو که باید توی بیمارستان بمونه اونجا ننویس. راه دیگه‌اش [مدلی مال خودته](https://arashabadi.github.io/patoq/fa/local-llm.html).

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **به سلول دوم یه اسم تازه برای نتیجه‌اش بده: doubled به‌جای count.**

  ``` default
  - 2: "count = count * 2"
  + 2: "doubled = count * 2"
  ```

  حالا مهم نیست چند بار بزنیش. نتیجه سلول آخر هر بار ۱۱ ـه.

  سلولی که ورودی خودش رو عوض نمی‌کنه، با خیال راحت دوباره زده می‌شه. وقتی هوش مصنوعی برات نوت‌بوک می‌نویسه همین رو بخواه.

- **به‌جای ۱۰۰ هزار، ۲۰ هزار سلول بردار.**

  ``` default
  - table = 100_000 * 30_000 * 8 / 1024**3
  + table = 20_000 * 30_000 * 8 / 1024**3
  ```

  ۴٫۵ گیگ توی دستگاه رایگان جا می‌شه، حتی با همه صفرها.

  قبل از پول دادن برای دستگاه بزرگ‌تر، بپرس یک‌پنجم سلول‌ها هم جواب سوال رو می‌ده یا نه.

- **یادت بره دفترچه رو نگاه کنی: همه نمونه‌ها رو تازه حساب کن.**

  ``` default
  - new = [s for s in samples if s not in done]
  + new = list(samples)
  ```

  صبح فردا هر پنج تا نمونه رو دوباره انجام می‌ده. شب اول به باد رفت.

  کارهای بلندی که هوش مصنوعی برات می‌نویسه خیلی وقت‌ها فقط آخر کار ذخیره می‌کنن. دنبال دو تا خط بگرد: یکی که داخل حلقه ذخیره می‌کنه، و یکی که می‌پرسه چی قبلا انجام شده.

کولب رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/colab.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`9-colab/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/9-colab/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13.

## خودت امتحان کن

نوت‌بوک هر درسی رو که دوست داشتی باز کن. «Run all» رو بزن و صبر کن. حالا یه عدد رو وسط صفحه عوض کن، فقط همون سلول رو اجرا کن، و آخر صفحه رو بخون. هنوز راسته؟ با یه دکمه درستش کن. بعد یه نسخه توی درایوت ذخیره کن، همه‌چیز رو ببند، فردا برگرد و ببین چی هنوز هست.

## منبع رو بخون

- [Colaboratory: Frequently Asked Questions](https://research.google.com/colaboratory/faq.html)

  Google

  کوتاه، و صادق درباره چیزهایی که قولش رو نمی‌دن.

- [Computational reproducibility of Jupyter notebooks from biomedical publications](https://doi.org/10.1093/gigascience/giad113)

  Samuel and Mietchen. GigaScience, 2024

  هزارها نوت‌بوک که دوباره اجرا شدن. مثل دوش آب سرده، و خوبه.

- [Ten simple rules for writing and sharing computational analyses in Jupyter Notebooks](https://doi.org/10.1371/journal.pcbi.1007007)

  Rule and others. PLoS Computational Biology, 2019

  این‌ها رو بزن بالای میزت.

- [The Jupyter Notebook format](https://nbformat.readthedocs.io/en/latest/format_description.html)

  Jupyter documentation

  هر چیزی که می‌تونه توی فایل ipynb باشه.
