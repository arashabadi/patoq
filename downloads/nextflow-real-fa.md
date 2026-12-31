---
title: "با داده واقعی"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/nextflow-real.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/nextflow-real.html>

# حالا با داده واقعی

سلام نوشتن تمرین بود. اینجا گردش کاری رو اجرا می‌کنی که بقیه هم ازش استفاده می‌کنن، وقتی خراب شد درستش می‌کنی و یاد می‌گیری کی بهش اعتماد کنی.

## بخش ۱. یه گردش کار خوب قرض بگیر

[ان‌اف کور (nf-core)](https://nf-co.re/) یه قفسه مشترک از گردش کارهاییه که آدم‌ها با هم می‌سازن و بررسی می‌کنن. با کوچیک‌ترینشون شروع می‌کنیم، [nf-core/demo](https://nf-co.re/demo/1.2.0/).

[درس اصلی](https://training.nextflow.io/latest/nfcore_use/01_run_demo/)

## نمونه‌هات می‌رن توی یه جدول.

هر ردیف یه جفت فایله که از دستگاه توالی‌یاب اومده. ستون اول می‌گه مال کدوم نمونه‌ست. من این ستون رو دو بار نگاه می‌کنم، چون کامپیوتر هر چی بنویسم باور می‌کنه.

اگه نمونه فقط از یه طرف خونده شده، ستون آخر رو خالی بذار.

این دو فایل چی دارن؟ دستگاه می‌تونه یه تکه دی‌ان‌ای رو از دو سر بخونه، پس `R1` سر اوله و `R2` سر دوم. خوانش شماره ۵۰۰ توی یکی، جفت شماره ۵۰۰ توی اون یکیه. اگه یکیشون بدون جفتش مرتب یا بریده بشه، جفت‌ها غلط می‌شن و کمتر ابزاری بهت می‌گه. آدرس کامل بنویس، بدون فاصله، و با یه سبک اسم‌گذاری برای همه نمونه‌ها.

> **میرزا: دو تا پالتو با یه برچسب، رختکن هر دو رو به یه قلاب می‌زنه.**
>
> ماشین حرف برچسب رو باور می‌کنه، نه پالتو رو. ستون اول رو دو بار بخون، یه بارش رو بلند.

``` groovy
// samplesheet.csv
sample,fastq_1,fastq_2
mouse_1,m1_R1.fastq.gz,m1_R2.fastq.gz
mouse_2,m2_R1.fastq.gz,m2_R2.fastq.gz
mouse_3,m3_R1.fastq.gz,m3_R2.fastq.gz
```

این‌ها رو هم امتحان کن: `mouse_3` → `mouse_1`

``` bash
# Write the table from the files in a folder, and check it before you run anything
reads=${1:-fastq}                   # a folder with NAME_R1.fastq.gz and NAME_R2.fastq.gz

# No such folder yet? Then make a small example, to see what the table looks like
if [ ! -d "$reads" ]; then
    mkdir -p "$reads"
    touch "$reads"/mouse_1_R1.fastq.gz "$reads"/mouse_1_R2.fastq.gz "$reads"/mouse_2_R1.fastq.gz
fi

echo "sample,fastq_1,fastq_2" > samplesheet.csv
for one in "$reads"/*_R1.fastq.gz; do
    [ -f "$one" ] || { echo "no *_R1.fastq.gz in $reads"; break; }
    two=${one%_R1.fastq.gz}_R2.fastq.gz
    [ -f "$two" ] || { echo "no partner for $one"; two=""; }
    name=$(basename "$one" _R1.fastq.gz)
    echo "$name,$(realpath "$one"),${two:+$(realpath "$two")}" >> samplesheet.csv
done
cat samplesheet.csv

echo "names that come twice (their reads would be joined):"
cut -d, -f1 samplesheet.csv | sort | uniq -d
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
no partner for fastq/mouse_2_R1.fastq.gz
sample,fastq_1,fastq_2
mouse_1,~/nextflow-real/fastq/mouse_1_R1.fastq.gz,~/nextflow-real/fastq/mouse_1_R2.fastq.gz
mouse_2,~/nextflow-real/fastq/mouse_2_R1.fastq.gz,
names that come twice (their reads would be joined):
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-samplesheet)

## اول داده خودشون، بعد داده تو.

کلمه `test` یه داده خیلی کوچیک با خودش میاره. اگه همون هم خراب شد، مشکل از کامپیوترته، نه از نمونه‌هات. بهتره زود بفهمی.

`-r 1.2.0` نسخه رو ثابت می‌کنه. توی بخش روش‌های مقاله‌ات هم بنویسش.

> **میرزا: فر نو نون رو سوزوند. از فر بود یا از نون تو؟ اول با نون خودشون امتحان کن.**
>
> اگه test هم سوخت، از فره. به نمونه‌هات تهمت نزن!

``` groovy
nextflow run nf-core/demo \
    -r 1.2.0 \
    -profile test,docker \
    --outdir demo-results
```

این‌ها رو هم امتحان کن: `test,docker` → `docker`

``` bash
# 1. The small dataset that comes with the pipeline. Needs Docker
nextflow run nf-core/demo -r 1.2.0 -profile test,docker --outdir demo-results

# 2. The same with your own table
nextflow run nf-core/demo -r 1.2.0 -profile docker \
    --input samplesheet.csv --outdir my-results -resume
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-test-profile)

## چی دستم اومد؟

پوشه نتیجه‌ها رو به این ترتیب باز کن:

1.  `multiqc/multiqc_report.html`: یه صفحه درباره کیفیت همه نمونه‌ها. دنبال اونی بگرد که شبیه بقیه نیست.
2.  `pipeline_info/`: چی اجرا شد، چقدر طول کشید و نسخه هر ابزار چی بود. کنار نتیجه‌هات نگهش دار.
3.  `fq/`: خوانش‌های تمیزشده، آماده برای تحلیل بعدی.

تیک سبز یعنی فرمان‌ها اجرا شدن. یعنی زیست‌شناسیش هم درسته؟ نه. اون سوال هنوز با خودته.

``` bash
# Run the pipeline first; it needs Docker
ls demo-results
ls demo-results/multiqc             # open the HTML report here first
ls demo-results/pipeline_info       # versions, times, memory: keep this folder for your paper
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-results)

## بخش ۲. وقتی خراب می‌شه

می‌شه، مطمئن باش. من به این ترتیب جلو می‌رم، از کم‌زحمت‌ترین کار تا پرزحمت‌ترین.

1.  اولین خطا رو بخون، نه آخری رو. بقیه خیلی وقت‌ها فقط پژواک همونن.
2.  برو به پوشه `work` که توی پیام نوشته. `.command.sh` همون چیزیه که واقعا اجرا شده. `.command.err` غر زدن‌های ابزاره.
3.  `.exitcode` رو ببین. ۰ یعنی همه‌چیز خوب بوده. ۱۲۷ یعنی ابزار پیدا نشده. ۱۳۷ یعنی سیستم کار رو با سیگنال kill بسته، که روی کلاستر معمولا یعنی از سقف حافظه رد شده
4.  یه کانال عجیبه؟ آخرش `.view()` بذار و ببین واقعا چی توشه.
5.  نقشه رو بدون خود کار امتحان کن: `-preview` سیم‌کشی رو می‌بینه و `-stub-run` فایل‌های الکی و سریع می‌سازه.
6.  فقط یه چیز رو درست کن و دوباره با `-resume` اجرا کن.

[درس اصلی](https://training.nextflow.io/latest/side_quests/debugging/)

## یه نمونه زیادی بزرگه.

دو تا نمونه تموم می‌شن و اون بزرگه وسط راه بسته می‌شه. می‌تونی به همه حافظه بیشتری بدی، ولی کوچیک‌ها هدرش می‌دن.

`task.attempt` شماره دفعه‌ست. حافظه رو در اون ضرب کن تا فقط همونی که خراب شد بیشتر بخواد.

نسخه کاملش سه خطه. `errorStrategy` می‌گه چی کار کنه: `'retry'` دوباره امتحان می‌کنه، `'finish'` می‌ذاره کارهای در حال اجرا تموم بشن و بعد وایمیسته، `'ignore'` بدون این نمونه ادامه می‌ده. `maxRetries 3` سقفشه. و `memory { 8.GB * task.attempt }` اول ۸، بعد ۱۶، بعد ۲۴ گیگ می‌خواد. فقط وقتی تکرار کن که دلیلش بتونه عوض بشه، مثل حافظه. غلط تایپی سه بار هم همون‌قدر خراب می‌شه که یه بار.

> **میرزا: چون یکی از بسته‌ها مبل بوده، برای همه بسته‌ها کامیون کرایه نکن.**
>
> همه رو با دوچرخه بفرست. فقط اونی که برگشت و گفت «سنگینه»، بار دوم وانت می‌گیره.

``` groovy
process sortReads {
    memory 2.GB
    errorStrategy 'terminate'
    maxRetries 2

    input:
    path reads

    output:
    path "sorted_${reads}"

    script:
    """
    sort_reads ${reads} > sorted_${reads}
    """
}
```

این‌ها رو هم امتحان کن: `2.GB` → `{ 2.GB * task.attempt }`; `terminate` → `retry`

``` nextflow
// Save as main.nf, then: nextflow run main.nf
// The big sample "is killed" on the first try, to show what a second try does
process sortReads {
    tag "${name}"
    memory { 1.GB * task.attempt }
    errorStrategy { task.exitStatus in 137..140 ? 'retry' : 'finish' }
    maxRetries 2

    input:
    val name

    output:
    path "sorted_${name}.txt"

    script:
    """
    if [ "${name}" = "HUGE" ] && [ ${task.attempt} -lt 2 ]; then
        exit 137
    fi
    echo "${name} was sorted with ${task.memory}, try ${task.attempt}" > sorted_${name}.txt
    """
}

workflow {
    sortReads(channel.of('small', 'medium', 'HUGE'))
    sortReads.out.view { file -> file.text.trim() }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `memory.nf` [fervent_swirles] - revision: 7ea85f7ddc
[78/653f9b] Submitted process > sortReads (small)
[a7/fdbf9f] Submitted process > sortReads (medium)
[36/0e3a0b] Submitted process > sortReads (HUGE)
small was sorted with 1 GB, try 1
[36/0e3a0b] NOTE: Process `sortReads (HUGE)` terminated with an error exit status (137) -- Execution is retried (1)
medium was sorted with 1 GB, try 1
[bc/783970] Re-submitted process > sortReads (HUGE)
HUGE was sorted with 2 GB, try 2
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-memory)

## از کلاستر درست بخواه.

کلاستر مال همه‌ست. پس قبل از شروع می‌گی چی لازم داری: چند پردازنده، چقدر حافظه، چند ساعت. بعد توی صف می‌مونی.

`resourceLimits` سقفه. یه کار هر چند بار هم دوباره امتحان کنه، بیشتر از اون نمی‌خواد.

> **میرزا: ماشین لباس‌شویی مشترک توی زیرزمین. اسمت رو می‌نویسی و یه ساعت، نه کل هفته.**
>
> کسی که بنویسه «کل روز»، توی راه‌پله چپ‌چپ نگاهش می‌کنن. از همه هم بیشتر منتظر می‌مونه.

``` groovy
// nextflow.config
process {
    executor = 'slurm'
    queue = 'short'
    cpus = 4
    memory = 16.GB
    time = 20.h
    resourceLimits = [ cpus: 32, memory: 128.GB, time: 48.h ]
}

// On this imaginary cluster, "short" allows 2 hours
```

این‌ها رو هم امتحان کن: `short` → `long`

``` groovy
// nextflow.config for a cluster with Slurm
process {
    executor = 'slurm'
    queue = 'long'                  // ask your own cluster for its queue names
    cpus = 4
    memory = { 16.GB * task.attempt }
    time = { 20.h * task.attempt }

    errorStrategy = 'retry'
    maxRetries = 2
    resourceLimits = [ cpus: 32, memory: 128.GB, time: 48.h ]   // never ask for more than this
}
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-cluster)

## بخش ۳. از کجا می‌دونی هنوز درست کار می‌کنه؟

یه خط رو عوض کردی، یا دستیار کدنویست بیست خط رو. آزمون یه سوال کوچیکه که جوابش رو از قبل می‌دونی و هر وقت خواستی توی یه دقیقه دوباره می‌پرسی.

[درس اصلی](https://training.nextflow.io/latest/side_quests/nf_test/)

## سوالی بپرس که جوابش رو بلدی.

[ان‌اف تست (nf-test)](https://www.nf-test.com/) یه قدم رو تنها اجرا می‌کنه، ورودی مشخصی بهش می‌ده و خروجی رو نگاه می‌کنه. زیست‌شناس‌ها این رو خوب می‌شناسن: همون کنترل مثبته.

> **میرزا: دزدگیری که هیچ‌وقت صدا نمی‌ده یا خوش‌شانسه یا خراب. یه بار خودت امتحانش کن.**
>
> یه بار عمدا قدم رو خراب کن. اگه تست ساکت موند، خود تست خرابه.

``` groovy
// tests/main.sayhello.nf.test
nextflow_process {
    name "Test Process sayHello"
    script "main.nf"
    process "sayHello"

    test("Writes my word into a file") {
        when {
            process {
                """
                input[0] = "hello"
                """
            }
        }
        then {
            assert process.success
            assert path(process.out[0][0]).readLines().contains('hello')
        }
    }
}
```

این‌ها رو هم امتحان کن: `hello` → `goodbye`

``` groovy
// Save as tests/main.sayhello.nf.test. main.nf is the file from "A queue of things"
// Run it with: nf-test test tests/main.sayhello.nf.test
nextflow_process {

    name "Test Process sayHello"
    script "main.nf"
    process "sayHello"

    test("Writes my word into a file") {
        when {
            process {
                """
                input[0] = "hello"
                """
            }
        }
        then {
            assert process.success
            assert path(process.out[0][0]).readLines().contains('hello')
        }
    }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
🚀 nf-test 0.9.5
https://www.nf-test.com
Please cite: https://doi.org/10.1093/gigascience/giaf130
(c) 2021 - 2026 Lukas Forer and Sebastian Schoenherr

Warning: This pipeline has no nf-test config file.

Test Process sayHello

  Test [51d96d4f] 'Writes my word into a file' PASSED (2.239s)

SUCCESS: Executed 1 tests in 2.241s
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-nf-test)

## از جواب عکس بگیر.

عکس فوری (Snapshot) اولین خروجی رو یادش می‌مونه و بعدی‌ها رو با همون مقایسه می‌کنه. پس اولی رو با دقت ببین؛ عکس اشتباه از جواب اشتباه محافظت می‌کنه.

> **میرزا: عکس اتاق مرتبت بعدا نشون می‌ده کی چی رو جابه‌جا کرده. عکس اتاق شلوغ، شلوغی رو نگه می‌داره.**
>
> قبل از اینکه بار اول دکمه رو بزنی خوب نگاه کن. بعدش دیگه همون عکس قانونه.

``` groovy
script:
"""
echo '${greeting}'  > '${greeting}-output.txt'
"""

// and in the test:
assert snapshot(process.out).match()
```

این‌ها رو هم امتحان کن: `` → ` |  tr a-z A-Z`

``` groovy
// Save as tests/main.sayhello.snapshot.nf.test
// The first run writes the photograph, a file that ends with .snap. Read it, then commit it
// You changed the output on purpose? nf-test test --update-snapshot
nextflow_process {

    name "Snapshot of sayHello"
    script "main.nf"
    process "sayHello"

    test("The output is the same as last time") {
        when {
            process {
                """
                input[0] = "hello"
                """
            }
        }
        then {
            assertAll(
                { assert process.success },
                { assert snapshot(process.out).match() }
            )
        }
    }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
🚀 nf-test 0.9.5
https://www.nf-test.com
Please cite: https://doi.org/10.1093/gigascience/giaf130
(c) 2021 - 2026 Lukas Forer and Sebastian Schoenherr

Warning: This pipeline has no nf-test config file.

Snapshot of sayHello

  Test [bb313cbc] 'The output is the same as last time' PASSED (2.045s)
  Snapshots:
    1 created [The output is the same as last time]

Snapshot Summary:
  1 created

SUCCESS: Executed 1 tests in 2.047s
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-snapshot)

روی کامپیوتر خودت، توی پوشه گردش کار:

``` bash
nf-test init
nf-test generate process main.nf
nf-test test
```

هر آزمونی که می‌سازه یه قاب خالیه. سوال توش رو خودت باید بنویسی.

## بخش ۴. کار خودت رو بیار

احتمالا یه نوت‌بوک داری که کار می‌کنه، به شرطی که خونه‌هاش رو به ترتیب درست اجرا کنی. این‌جوری تکه‌تکه گردش کار می‌شه:

1.  خونه‌هایی رو پیدا کن که برای هر نمونه دوباره اجرا می‌کنی. شکل‌ها و گشتن‌ها توی نوت‌بوک بمونن.
2.  ببرشون توی یه اسکریپت که اسم یه فایل رو بگیره و یه فایل بنویسه.
3.  اسکریپت رو دستی روی یه نمونه اجرا کن. همون جواب نوت‌بوک اومد؟ خوبه.
4.  حالا [بذارش توی یه قدم](https://arashabadi.github.io/patoq/fa/nextflow-build.html#your-script)، یه آزمون اضافه کن و تازه بعد برو سراغ تکه بعدی.

دستیار کدنویس توی قدم ۲ و ۴ خوبه. قدم ۳ با خودته، چون فقط تو جواب درست رو می‌شناسی. اولش هم [مهارت‌های نکست فلو](https://arashabadi.github.io/patoq/fa/nextflow-intro.html#skills) رو بهش بده.

## می‌شه مدل توی خونه بمونه؟

شاید داده بیمار اجازه نداشته باشه از ساختمونتون بیرون بره. [قدمی که عامل هوش مصنوعیه](https://docs.seqera.io/nextflow/agent) می‌تونه با مدلی حرف بزنه که روی کامپیوتر خودته. فقط یه آدرس عوض می‌شه.

این بخش از نسخه 26.10 اومده و هنوز پیش‌نمایشه، پس ممکنه کلمه‌هاش عوض بشه. مدل روی کامپیوترت هم باید با پروتکل اوپن‌ای‌آی (OpenAI) حرف بزنه.

> **میرزا: بعضی حرف‌ها رو توی آشپزخونه به رفیقت می‌گی، نه بلند توی اتوبوس.**
>
> مدل روی کامپیوتر خودت همون آشپزخونه‌ست. ولی راز مال کیه؟ اول از خودش اجازه بگیر.

``` groovy
// nextflow.config
agent {
    runner = 'langchain4j'
    baseUrl = 'https://api.example.com/v1'
    requestTimeout = 120.s
}
```

این‌ها رو هم امتحان کن: `https://api.example.com/v1` → `http://localhost:8000/v1`

``` groovy
// nextflow.config. The model on your computer must speak the same protocol as OpenAI's
agent {
    runner = 'langchain4j'
    baseUrl = 'http://localhost:8000/v1'
    apiKey = 'not-needed'           // many local servers accept any word here
    requestTimeout = 120.s
}
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-local-model)

## خودت امتحان کن

nf-core/demo رو با پروفایل test اجرا کن. فرمان دقیقی رو پیدا کن که فایل تمیزشده یکی از نمونه‌ها رو ساخته. بدون گشتن توی اینترنت می‌تونی؟

### من کجا رو نگاه می‌کنم

کد داخل کروشه کنار SEQTK_TRIM رو می‌خونم، همون پوشه رو توی `work` باز می‌کنم و `.command.sh` رو می‌خونم.

## این درس از کجا اومده

موضوع‌ها از [استفاده از nf-core](https://training.nextflow.io/latest/nfcore_use/01_run_demo/)، [رفع خطا](https://training.nextflow.io/latest/side_quests/debugging/) و [nf-test](https://training.nextflow.io/latest/side_quests/nf_test/) در آموزش جامعه نکست فلو و مستندات [nf-core/demo](https://nf-co.re/demo/1.2.0/) اومده. ما به زبان خودمون نوشتیم، به فارسی برگردوندیم و تعاملی کردیم. قدم sortReads، موش‌ها و کلاستر رو برای همین صفحه ساختیم. نکست فلو، nf-core و سکویرا (Seqera) این نسخه رو بررسی یا تایید نکردن.

این چهار صفحه نکست فلو با مجوز [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) منتشر می‌شن، همون مجوز نسخه اصلی. می‌تونی اون‌ها رو برای کار غیرتجاری به اشتراک بذاری و تغییر بدی، به شرط ذکر منبع و همین مجوز. بقیه کتاب مجوز خودش رو داره.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **همه رو به‌جای ۱ گیگ، با ۲ گیگ شروع کن.**

  ``` default
  - 1.GB * task.attempt
  + 2.GB * task.attempt
  ```

  نمونه کوچیک و متوسط هم حالا ۲ گیگ می‌گیرن و نمونه غول توی بار دوم ۴ تا می‌خواد.

  روی کلاستر برای هر چی بخوای توی صف می‌مونی. به همه کم بده و بذار فقط اونی که خراب شد بیشتر بخواد.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`4-nextflow-real/code/`](https://github.com/arashabadi/patoq/tree/main/book/3-nextflow/4-nextflow-real/code) هستن. محیطش رو با `tools/envs/nextflow.yml` بساز. با این نسخه‌ها اجراشون کردیم: Bash 3.2، Nextflow 26.10.9، Java 17، nf-test 0.9.5.
