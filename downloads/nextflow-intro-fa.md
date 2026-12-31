---
title: "نکست فلو چیه؟"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/nextflow-intro.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/nextflow-intro.html>

# هزار نمونه داری و برای هر کدوم ده تا کار. چطور یادت می‌مونه کجای کاری؟

[نکست فلو (Nextflow)](https://www.nextflow.io/) برای همین ساخته شده. تو ابزارها رو انتخاب می‌کنی، اون ترتیب اجرای کارها رو مدیریت می‌کنه.

## اول، یه کانال.

بیا با هم مسیر آب رو توی [قنات](https://www.waterhistory.org/histories/qanats/) دنبال کنیم. آب زیر زمین توی یه راه شیب‌دار به طرف روستا می‌ره. دسته طلایی رو بکش. اون چاه‌های عمودی رو می‌بینی؟

> **میرزا: سینک گرفته. دیوار رو خراب نمی‌کنی، نزدیک‌ترین پیچ لوله رو باز می‌کنی.**
>
> بین هر دو قدم می‌تونی توی لوله رو ببینی: ‎.view(). معمولا موئه!

یه جای مسیر رو بستم. تو از کدوم چاه می‌ری پایین تا راه آب رو باز کنی؟

من از نزدیک‌ترین چاه می‌رم پایین. حالا بیا سراغ نکست فلو. خروجی هر مرحله از راه یه [کانال (Channel)](https://docs.seqera.io/nextflow/channel) به مرحله بعد می‌رسه. چاه‌ها رو برای این کشیدم که ببینیم کجای مسیر باید دنبال مشکل بگردیم.

کانال یه صفه. چیزها یکی‌یکی وارد می‌شن و قدم بعدی هر کدوم رو همین که رسید برمی‌داره. پس نمونه ۷ شاید قدم سوم رو هم تموم کرده باشه، وقتی نمونه ۲ هنوز توی قدم اوله. کسی بی‌دلیل منتظر نمی‌مونه. یه نوع دیگه هم هست که فقط یه مقدار نگه می‌داره، مثلا آدرس ژنوم، و هر چند بار خونده بشه تموم نمی‌شه.

<img src="figures/qanat-fa.svg" style="width:62.0%" alt="قناتی که آب رو از کوه به روستا می‌رسونه" />

``` nextflow
// Look inside the channel at every step: nextflow run main.nf
workflow {
    channel.of(3, 1, 2)
        .view { n -> "enters: ${n}" }
        .map { n -> n * 10 }
        .view { n -> "after map: ${n}" }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `a-channel.nf` [chaotic_feynman] - revision: 56ed178590
enters: 3
enters: 1
enters: 2
after map: 30
after map: 10
after map: 20
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb#scrollTo=section-a-channel)

## ساعت نهم. متوقف می‌شه.

قبل از ابزارهایی مثل این، خیلی از آزمایشگاه‌ها قدم‌ها رو با اسکریپت‌های بلند به هم وصل می‌کردن. اگه قدم نهم خراب می‌شد، خیلی وقت‌ها باید از قدم اول شروع می‌کردی.

> **میرزا: بشقاب نهم از دستت افتاد. هشت تای اول رو دوباره می‌شوری؟ معلومه که نه!**
>
> ‎-resume بشقاب‌های تمیز رو می‌بینه و از نهمی ادامه می‌ده.

بعد از رفع خطا از [ادامه اجرا](https://www.nextflow.io/docs/latest/cache-and-resume.html) با `-resume` استفاده می‌کنم. اگه مشخصات کار با نسخه ذخیره‌شده بخونه و خروجی‌هاش هنوز موجود باشن، نکست فلو می‌تونه از همون نتیجه استفاده کنه.

از کجا می‌فهمه چی تموم شده؟ نکست فلو برای هر کار یه اثر انگشت (hash) حساب می‌کنه، از روی اسکریپت، ورودی‌ها و جعبه ابزار. برای فایل ورودی، آدرس کامل، اندازه و زمان آخرین تغییرش رو نگاه می‌کنه. اگه همون اثر انگشت وجود داشت و نتیجه‌ها هنوز توی پوشه work بودن، از کار رد می‌شه. یه حرف از اسکریپت رو عوض کنی، همون قدم دوباره اجرا می‌شه، و هر چیزی بعدش که نتیجه تازه بگیره. [صفحه رسمی](https://docs.seqera.io/nextflow/cache-and-resume) همه این‌ها رو فهرست کرده.

> **میرزا: توی کتاب نشونه می‌ذاری. بعد از تلفن، کتاب رو از اول شروع نمی‌کنی.**
>
> ‎-resume همون نشونه‌ست. ولی اگه یکی صفحه ۴۰ رو عوض کرده باشه، از صفحه ۴۰ دوباره می‌خونی.

<img src="figures/restart-fa.svg" style="width:62.0%" alt="ده قدم که وسط راه متوقف می‌شن" />

``` nextflow
// Save as main.nf and run it: step two fails on purpose.
// Then run: nextflow run main.nf --fixed -resume      Step one is not repeated
params {
    fixed: Boolean = false
}

process stepOne {
    output:
    path 'one.txt'

    script:
    """
    sleep 5
    echo 'nine hours of work' > one.txt
    """
}

process stepTwo {
    input:
    path one
    val fixed

    output:
    path 'two.txt'

    script:
    """
    ${fixed ? 'true' : 'exit 1'}
    cat ${one} > two.txt
    echo 'and the rest' >> two.txt
    """
}

workflow {
    stepOne()
    stepTwo(stepOne.out, params.fixed)
    stepTwo.out.view { file -> file.text }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `the-old-pain.nf` [spontaneous_mayer] - revision: 08ae13be7e
[84/e8ab79] Submitted process > stepOne
[ff/f07bdc] Submitted process > stepTwo
ERROR ~ Error executing process > 'stepTwo'

Caused by:
  Process `stepTwo` terminated with an error exit status (1)

Command executed:

  exit 1
  cat one.txt > two.txt
  echo 'and the rest' >> two.txt

Command exit status:
  1

Command output:
  (empty)

Work dir:
  ~/nextflow-intro/work/ff/f07bdc880db758bc64fcbcade2576f

Tip: view the complete command output by changing to the process work dir and entering the command `cat .command.out`

 -- Check '.nextflow.log' file for details
It stopped, as the lesson says.
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb#scrollTo=section-the-old-pain)

## چطور شروع شد.

[پائولو دی توماسو](https://github.com/pditommaso) توی [آزمایشگاه](https://tcoffee.org/) [سدریک نوتردام](https://cedricnotredame.blogspot.com/2021/09/nextflow-flowing-in-love-with-data.html) توی [مرکز تنظیم ژنوم بارسلون](https://www.crg.eu/en) کار می‌کرد. مشکل آشنا بود. چطور می‌شه کد یکی دیگه رو روی کامپیوتر خودت اجرا کنی؟ بیا [داستان رو از خود پائولو بشنویم](https://elifesciences.org/labs/d193babe/the-story-of-nextflow-building-a-modern-pipeline-orchestrator).

> **میرزا: بیشتر ابزارهای خوب آشپزخونه رو کسی اختراع کرده که از پوست کندن خسته بوده.**
>
> Nextflow هم همین‌جوری شروع شد: با همکارهایی که می‌خواستن شب‌ها بخوابن.

سال ۲۰۱۷ [مقاله نکست فلو](https://doi.org/10.1038/nbt.3820) منتشر شد. توی [ان‌اف کور (nf-core)](https://nf-co.re/) می‌تونی گردش کارهایی رو ببینی که آدم‌ها با هم می‌سازن و بررسی می‌کنن.

توی ۲۰۲۶ تازه‌ترین نسخه می‌تونه [یه عامل هوش مصنوعی](https://seqera.io/blog/agentic-nextflow/) رو هم به عنوان یه قدم داشته باشه. به اون هم می‌رسیم.

<img src="figures/story-fa.svg" style="width:62.0%" alt="ماجرای نکست فلو از ۲۰۱۳ تا ۲۰۲۶" />

## ساز نمی‌زنه. رهبری می‌کنه.

نکست فلو داده تو رو تحلیل نمی‌کنه. اون کار با ابزارهای خودته، با پایتون (Python) و آر (R) و بش (Bash) یا هر چیز دیگه.

> **میرزا: رهبر ارکستر خودش صدایی نداره. ولی نباشه، ترومپت وسط لالایی شروع می‌کنه!**
>
> اگه ویولن کوک نباشه، اون درستش نمی‌کنه. اون یکی با خودته.

کارش هماهنگیه: کی اول شروع کنه، کی صبر کنه، چه چیزهایی با هم اجرا بشن و اگه چیزی خراب شد چی کار کنیم. نمونه‌ها رو تا هزار بالا ببر.

هیچ‌وقت نمی‌نویسی «این‌ها رو هم‌زمان انجام بده». فقط می‌گی یه قدم به نتیجه قدم دیگه نیاز داره. نکست فلو از همین می‌فهمه کدوم کارها به هم وابسته نیستن و هر چند تا که کامپیوترت بکشه شروع می‌کنه. برای همین ترتیب خط‌ها روی صفحه هر بار عوض می‌شه. اگه نتیجه‌ات به این ترتیب بستگی داره، گردش کارت یه ایراد داره.

> **میرزا: توی یه آشپزخونه خوب کسی نمی‌گه «حالا خرد کن». هر کی تا مواد جلوش رسید شروع می‌کنه.**
>
> سس‌پز منتظر گوجه‌ست، نه منتظر زنگ. نکست فلو نگاه می‌کنه کی چی لازم داره و بقیه رو راه می‌ندازه.

<img src="figures/hands-fa.svg" style="width:62.0%" alt="فرمان‌هایی که با دست یا با نکست فلو نوشته می‌شن" />

``` nextflow
// Ten samples, each waits one second. How long does the whole thing take?
process work {
    input:
    val sample

    output:
    stdout

    script:
    """
    sleep 1
    echo "sample ${sample} is done"
    """
}

workflow {
    work(channel.of(1..10))
    work.out.view { line -> line.trim() }     // not in order: they run side by side
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `orchestration.nf` [furious_volta] - revision: 646a26af5f
[25/24ab0d] Submitted process > work (10)
[ae/788ff9] Submitted process > work (8)
[6b/3e85c4] Submitted process > work (1)
[31/d5c4f4] Submitted process > work (9)
[4b/7eab81] Submitted process > work (2)
[d8/fc3dc9] Submitted process > work (4)
[85/f23cfe] Submitted process > work (6)
[50/438538] Submitted process > work (7)
[c7/5b1250] Submitted process > work (5)
[16/b18d1c] Submitted process > work (3)
sample 10 is done
sample 8 is done
sample 1 is done
sample 9 is done
sample 6 is done
sample 3 is done
sample 2 is done
sample 7 is done
sample 4 is done
sample 5 is done
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb#scrollTo=section-orchestration)

## یه زبان کوچیک برای یه کار.

قدم‌ها رو با زبان کوچیکی توضیح می‌دی که فقط برای همین ساخته شده. بهش زبان مخصوص یه حوزه (DSL) می‌گن. ریشه‌اش [گرووی](https://groovy-lang.org/) (Groovy) است، از فامیل‌های جاوا (Java).

پس یه فایل به دو زبان حرف می‌زنه. بیرونش گرووی نوشته می‌شه: چی می‌ره تو، چی درمیاد، کی منتظر کی می‌مونه. داخل `script:` بش نوشته می‌شه: همون فرمانی که کار رو انجام می‌ده. بیشتر اشتباه‌های عجیب سر مرز این دوتان، جایی که `${x}` مال نکست فلوئه و `\${x}` مال بش. برای همین درس [بش و گرووی رو بخون](https://arashabadi.github.io/patoq/fa/bash-groovy.html) این دو تا رو کنار هم یاد می‌ده، اون هم فقط به اندازه‌ای که برای خوندن یه گردش کار لازمه.

> **میرزا: سر ساختمون می‌گن «دو تا بالا، یکی چپ» و همه می‌فهمن.**
>
> یه زبون کوچیک برای یه کار. کسی باهاش نامه عاشقانه نمی‌نویسه. امتحان کردم!

[جاوا](https://dev.java/) یه قول قدیمی داره: یه بار بنویس، همه‌جا اجرا کن. هر کامپیوتری که جاوای جدید داشته باشه، نکست فلو رو اجرا می‌کنه. این یکی از دلیل‌هاییه که راحت جابه‌جا می‌شه.

ولی این فقط برای خود نکست فلوئه. ابزارهای خودت هنوز باید اونجا باشن. برای اون‌ها از [کاندا (Conda)](https://docs.conda.io/) یا [داکر (Docker)](https://docs.docker.com/get-started/) استفاده می‌کنیم.

<img src="figures/jvm-fa.svg" style="width:62.0%" alt="یه برنامه روی دستگاه‌های مختلف" />

## همون برگه، سه دستگاه.

با سه نمونه روی لپ‌تاپ خودت شروع کن.

> **میرزا: یه آهنگ توی خونه، توی اتوبوس، توی استادیوم. بلندگو رو عوض می‌کنی، نه آهنگ رو.**
>
> پایپ‌لاین آهنگه، config بلندگو.

وقتی سه تا شد سیصد تا، همون فایل رو به کلاستر ببر.

یا به ابر. چی کار می‌کنی توی یه فایله، کجا اجرا می‌شه توی یه فایل دیگه. قلب طراحیش همین جداییه.

<img src="figures/anywhere-fa.svg" style="width:62.0%" alt="یه گردش کار روی لپ‌تاپ، کلاستر و ابر" />

``` groovy
// nextflow.config: main.nf stays the same, one word chooses the place
//   nextflow run main.nf -profile laptop
//   nextflow run main.nf -profile cluster
//   nextflow run main.nf -profile cloud
profiles {
    laptop {
        process.executor = 'local'
        docker.enabled = true
    }
    cluster {
        process.executor = 'slurm'
        process.queue = 'YOUR-QUEUE'
        apptainer.enabled = true
        apptainer.autoMounts = true
    }
    cloud {
        process.executor = 'awsbatch'
        process.queue = 'YOUR-BATCH-QUEUE'
        aws.region = 'eu-west-1'
        workDir = 's3://YOUR-BUCKET/work'
    }
}
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb#scrollTo=section-one-pipeline-many-places)

## پنج کلمه برای شروع کافیه

**[پردازه (Process)](https://docs.seqera.io/nextflow/process)** یه قدم. ورودی داره، خروجی داره و یه اسکریپت.

**[کانال (Channel)](https://docs.seqera.io/nextflow/channel)** راه بین دو قدم. چیزها یکی‌یکی از اون رد می‌شن.

**[گردش کار (Workflow)](https://docs.seqera.io/nextflow/workflow)** نقشه‌ای که می‌گه کدوم قدم به کدوم وصله.

**[تنظیمات (Config)](https://docs.seqera.io/nextflow/config)** کجا اجرا بشه، چقدر حافظه بگیره، کدوم جعبه ابزار رو برداره.

**پوشه کار (`work`).** هر کار اونجا یه پوشه کوچیک برای خودش داره. وقتی چیزی خراب شد، داخلش رو نگاه می‌کنی.

## این چهار تا رو هم کنارش یاد بگیر.

اول **کاندا**. دو پروژه خیلی وقت‌ها دو نسخه متفاوت از یه ابزار می‌خوان. توی یه قفسه مشترک، دعواشون می‌شه.

> **میرزا: یکی ابزار میاره، یکی جعبه، یکی دفتر خاطرات، یکی هم پست‌خونه‌ست.**
>
> Conda و Docker و Git و GitHub. شب اول هر چهار تا رو با هم دعوت نکن.

کاندا به هر پروژه یه اتاق جدا می‌ده. با یه خط اتاق می‌سازی و با یه خط وارد می‌شی.

**داکر** یه قدم جلوتر می‌ره و کل اتاق رو توی [جعبه‌ای قابل ارسال](https://arashabadi.github.io/patoq/fa/integrated-platforms.html#devops-for-bioinformatics) می‌ذاره. **گیت (Git)** [همه نسخه‌های کدت رو به یاد داره](https://arashabadi.github.io/patoq/fa/computer_science_fundamentals.html#git). **گیت‌هاب (GitHub)** یه نسخه آنلاین نگه می‌داره تا بقیه هم استفاده کنن.

این چهار تا حالا توی همین کتاب درس خودشون رو دارن: [خط فرمان](https://arashabadi.github.io/patoq/fa/terminal.html)، [گیت و گیت‌هاب](https://arashabadi.github.io/patoq/fa/git-github.html)، و [کاندا و داکر](https://arashabadi.github.io/patoq/fa/conda-docker.html). اگه کلمه‌ای توی این صفحه برات تازه‌ست، اول نیم ساعت اونجا بمون. نکست فلو روی شونه همه این‌ها وایساده.

<img src="figures/rooms-fa.svg" style="width:62.0%" alt="دو پروژه با یه قفسه مشترک یا اتاق‌های جدا" />

## اولین خط‌ها برای تایپ

``` bash
# a room for one project
conda create -n cells python=3.12
conda activate cells

# remember this version
git init
git add .
git commit -m "First version"
```

## روشی که ما پیشنهاد می‌کنیم.

سوالت رو به زبان ساده بپرس. یه دستیار کدنویس مثل اوپن کد (OpenCode) یا کدکس (Codex) یا کلاد کد (Claude Code) اون رو به ماژول‌های کوچیک نکست فلو تبدیل می‌کنه. مدل پشت اون می‌تونه آنلاین باشه یا روی کامپیوتر خودت اجرا بشه تا داده خصوصی بیرون نره.

> **میرزا: یه کمک‌آشپز خیلی سریع: هر چی نشونش بدی خرد می‌کنه. حتی آستینت رو!**
>
> پس درست نشونش بده، کنارش بمون و با غذایی امتحانش کن که مزه‌اش رو می‌دونی.

دستیار، پژوهش تو رو از روی حافظه‌اش اجرا نمی‌کنه. فایل می‌نویسه و توی یه [مخزن گیت](https://git-scm.com/book/en/v2) می‌ذاره، جایی که می‌تونی خط به خطش رو بخونی.

بعد نوبت بررسیه: یه آزمون کوچیک، یه داده کوچیک و خودت. اگه چیزی اشتباه بود، برمی‌گرده.

تازه بعد از اون نکست فلو اجراش می‌کنه، روی لپ‌تاپ یا کلاستر. نوت‌بوک هنوز بهترین جا برای گشتن و امتحان کردنه. وقتی بخشی از نوت‌بوک رو مدام تکرار کردی، اون رو به یه ماژول ببر.

<img src="figures/layers-fa.svg" style="width:62.0%" alt="از سوال تا اجرا، لایه به لایه" />

## یه عامل هوش مصنوعی، به عنوان یه قدم.

از نسخه 26.10، یه قدم می‌تونه عامل (agent) هم باشه. قدم معمولی، اسکریپت تو رو اجرا می‌کنه. عامل دستور رو می‌خونه و خودش تصمیم می‌گیره چطور انجامش بده.

فقط می‌تونه از ابزارهایی استفاده کنه که تو اسمشون رو گفتی و جوابش باید همون شکلی باشه که خواستی. با `-resume` جواب‌های قبلی دوباره پخش می‌شن و از مدل سوال تازه‌ای پرسیده نمی‌شه.

این هنوز آزمایشیه و ممکنه عوض بشه. عامل رو فقط جایی به کار ببر که قضاوت لازمه. برای بقیه، اسکریپت ساده ارزون‌تره و هر بار همون جواب رو می‌ده. [راهنما رو بخون](https://docs.seqera.io/nextflow/agent).

> **میرزا: به همکار تازه می‌سپری نامه‌ها رو مرتب کنه، نه اینکه قرارداد امضا کنه.**
>
> یه لیست که به چی دست بزنه، یه فرم برای جواب، و برای «مطمئن نیستم» یه آدم.

``` groovy
// nextflow run main.nf 

record Verdict {
    keep: Boolean
    reason: String
}

agent reviewSample {
    model 'openai/gpt-6-luna'
    instruction 'Read the report. If you are not sure, say so.'
    tools 'fs:read'

    input:
    report: Path

    output:
    verdict: Verdict

    prompt:
    "Is this sample good enough to keep? ${report}"
}
```

این‌ها رو هم امتحان کن: `` → `-resume`

``` nextflow
// Preview since Nextflow 26.10, so the words may change. It needs a model and the key
// for it. The Agents page of the Nextflow documentation says how to set those up.
// The model name below is the one the official syntax reference uses in its example.
nextflow.enable.types = true

record Verdict {
    keep: Boolean
    reason: String
}

process qualityReport {
    input:
    sample: String

    output:
    stdout()

    script:
    """
    echo "${sample}: 2 million reads, 91% of the letters above Q30"
    """
}

agent reviewSample {
    model 'openai/gpt-6-luna'
    instruction 'Read the report. If you are not sure, say so.'

    input:
    report: String

    output:
    verdict: Verdict

    prompt:
    "Is this sample good enough to keep? ${report}"
}

workflow {
    reports = qualityReport(channel.of('mouse_1', 'mouse_2', 'mouse_3'))
    reviewSample(reports).view()
}
```

این یکی رو خودمون اجرا نکردیم، چون یه مدل و کلیدش می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb#scrollTo=section-agents)

## به دستیار کدنویست نکست فلو یاد بده

سازندگان نکست فلو ‏۲۸ [مهارت](https://github.com/seqeralabs/nextflow-plugin) رو منتشر کردن: راهنماهای کوتاهی که دستیار کدنویس قبل از کار می‌خونه. ساختن، آزمودن، تعمیر و به‌روز کردن گردش کارها رو پوشش می‌دن. متن‌بازن (Apache 2.0) و با کلاد کد و کدکس و کرسر (Cursor) و اوپن کد کار می‌کنن.

``` bash
npx skills add seqeralabs/nextflow-plugin
```

سکویرا (Seqera) دستیار خودش رو هم داره، [همکار پژوهشی (Co-Scientist)](https://docs.seqera.io/platform-cloud/seqera-ai/)، هم توی ترمینال و هم توی سایتش. به حساب کاربری نیاز داره.

حالا [اولین گردش کارت (Pipeline) رو با نکست فلو اجرا کن](https://arashabadi.github.io/patoq/fa/nextflow-run.html).

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **بذار هر لحظه فقط یه کار اجرا بشه.**

  ``` default
  - process work {
  - 
  + process work {
  +     maxForks 1
  + 
  ```

  همون ده خط میان، ولی حدود ده ثانیه صبر لازمه، یکی بعد از دیگری.

  نکست فلو خودش کارها رو کنار هم اجرا می‌کرد. اینکه چی می‌تونه هم‌زمان باشه، سهم تو از طراحیه.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`1-nextflow-intro/code/`](https://github.com/arashabadi/patoq/tree/main/book/3-nextflow/1-nextflow-intro/code) هستن. محیطش رو با `tools/envs/nextflow.yml` بساز. با این نسخه‌ها اجراشون کردیم: Nextflow 26.10.9، Java 17.

## منبع رو بخون

- [Nextflow enables reproducible computational workflows](https://doi.org/10.1038/nbt.3820)

  Di Tommaso and others. Nature Biotechnology, 2017

  مقاله اصلی. کوتاهه.

- [The nf-core framework for community-curated bioinformatics pipelines](https://doi.org/10.1038/s41587-020-0439-x)

  Ewels and others. Nature Biotechnology, 2020

  چطور آدم‌ها با هم گردش کار می‌سازن.

- [The story of Nextflow: Building a modern pipeline orchestrator](https://elifesciences.org/labs/d193babe/the-story-of-nextflow-building-a-modern-pipeline-orchestrator)

  Paolo Di Tommaso. eLife Labs, 2021

  ماجرا از زبان کسی که شروعش کرد.

- [Making Agentic Data Analysis Reproducible and Scalable with Nextflow](https://seqera.io/blog/agentic-nextflow/)

  Paolo Di Tommaso. Seqera, 2026

  چرا عامل‌ها یه قدم از گردش کار شدن.

## این درس از کجا اومده

ترتیب درس‌ها و مثال سلام از [اجرای نکست فلو (Nextflow Run)](https://training.nextflow.io/3.8.2/nextflow_run/) و [سلام نکست فلو (Hello Nextflow)](https://training.nextflow.io/3.8.2/hello_nextflow/) نسخه 3.8.2 از جامعه نکست فلو اومده. ما اون‌ها رو کوتاه کردیم، به زبان خودمون نوشتیم، به فارسی برگردوندیم و تعاملی کردیم. نکست فلو و سکویرا این نسخه رو بررسی یا تایید نکردن.

این چهار صفحه نکست فلو با مجوز [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) منتشر می‌شن، همون مجوز نسخه اصلی. می‌تونی اون‌ها رو برای کار غیرتجاری به اشتراک بذاری و تغییر بدی، به شرط ذکر منبع و همین مجوز. بقیه کتاب مجوز خودش رو داره.
