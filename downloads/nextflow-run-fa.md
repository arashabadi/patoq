---
title: "اجراش کن"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/nextflow-run.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/nextflow-run.html>

# اولین گردش کارت (Pipeline) رو با نکست فلو اجرا کن

اینجا لازم نیست کد بنویسی. صفحه پایین یه نمونه کوچیک و امنه: چیزی نصب نمی‌شه و چیزی خراب نمی‌شه. فرمان رو عوض کن و اینتر (Enter) بزن.

## بخش ۱. اجراش کن

شروع کن، داخلش رو ببین و کار تموم‌شده رو تکرار نکن.

[درس اصلی](https://training.nextflow.io/3.8.2/nextflow_run/01_run_nextflow/)

## یه فرمان.

این فایل یه قدم داره: sayHello. کلمه‌های تو رو توی یه فایل می‌نویسه. دو خط تیره یعنی چیزی رو به گردش کار می‌دی.

کلمه‌های بین دو نقل‌قول رو عوض کن و اینتر بزن.

> **میرزا: توی چاه داد می‌زنی و صدای خودت برمی‌گرده. حالا می‌دونی چاه کار می‌کنه.**
>
> هر ابزار تازه با یه سلام شروع می‌شه. مال من با «آخ» شروع شد!

``` bash
nextflow run 1-hello.nf --input 'Hello World!'
```

``` nextflow
// Save as 1-hello.nf, then: nextflow run 1-hello.nf --input 'Hello World!'
params {
    input: String = 'Hello World!'
}

process sayHello {
    input:
    val greeting

    output:
    path 'output.txt'

    script:
    """
    echo '${greeting}' > output.txt
    """
}

workflow {
    main:
    sayHello(params.input)

    publish:
    first_output = sayHello.out
}

output {
    first_output {
        path '1-hello'
        mode 'copy'
    }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `1-hello.nf` [elegant_ramachandran] - revision: 4a94edc447
[57/2939e1] Submitted process > sayHello

Outputs:

  ~/nextflow-run/results

  first_output: 1-hello/output.txt
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-hello)

## هر کار یه اتاق داره.

کد داخل کروشه، مثل 6d/740edd، یه نشانیه. اونجا همون فرمانی که اجرا شد، پیام‌هاش و نتیجه‌ش رو پیدا می‌کنی.

وقتی چیزی خراب شد، اول اینجا رو نگاه کن.

این اسم‌ها رو یاد بگیر، چون جواب بیشتر سوال‌ها همین‌جاست. `.command.sh` همون فرمان دقیقه، بعد از پر شدن همه جاهای خالی. `.command.err` شکایت‌ها، `.command.out` پیام‌های معمولی و `.command.log` هر دو با هم. `.exitcode` یه عدد داره: ۰ یعنی خوبه، ۱ یه خطای کلی، ۱۲۷ یعنی ابزار نیست، و ۱۳۷ معمولا یعنی کار به خاطر حافظه زیاد کشته شده. می‌تونی بری توی پوشه و با `bash .command.run` فقط همون یه کار رو تکرار کنی.

> **میرزا: هر کار توی آشپزخونه کوچیک خودش می‌پزه و همه‌چیز رو همون‌جا ول می‌کنه.**
>
> چیزی سوخته؟ از کل رستوران نپرس. برو توی همون آشپزخونه و یادداشت روی دیوار رو بخون: ‎.command.err

``` bash
ls -a work
```

``` bash
nextflow run 1-hello.nf --input 'Hello World!'

# Go to the folder of the newest task and look at everything in it
task=$(ls -td work/*/*/ | head -1)
ls -a "$task"
cat "$task/.command.sh"             # the exact command
cat "$task/.command.err"            # its complaints
cat "$task/.exitcode"               # 0 is fine

# Ask Nextflow for the folder of every task in the last run
nextflow log last -f name,status,exit,workdir
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `1-hello.nf` [high_maxwell] - revision: 4a94edc447
[09/7db451] Submitted process > sayHello

Outputs:

  ~/nextflow-run/results

  first_output: 1-hello/output.txt
.
..
.command.begin
.command.err
.command.log
.command.out
.command.run
.command.sh
.exitcode
output.txt
#!/bin/bash -ue
echo 'Hello World!' > output.txt
0sayHello   COMPLETED   0   ~/nextflow-run/work/09/7db451616b9e2e801c30417c8ccc9d
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-work-folder)

## یکی می‌شه سه‌تا.

یه جدول کوچیک سه سلام داره. همون قدم سه بار، کنار هم اجرا می‌شه. تو هیچ حلقه‌ای ننوشتی.

> **میرزا: سه تا نامه توی کیف پستچی، سه تا زنگ. کسی بهش نمی‌گه سه بار زنگ بزن.**
>
> جدول همون کیفه. یه خط بیشتر، یه زنگ بیشتر.

``` bash
nextflow run 2-inputs.nf --input data/greetings.csv
```

``` nextflow
// Save as 2-inputs.nf, then: nextflow run 2-inputs.nf --input data/greetings.csv
params {
    input: Path = 'data/greetings.csv'
}

process sayHello {
    input:
    val greeting

    output:
    path "${greeting}-output.txt"

    script:
    """
    echo '${greeting}' > '${greeting}-output.txt'
    """
}

workflow {
    main:
    greeting_ch = channel.fromPath(params.input)
        .splitCsv()
        .map { line -> line[0] }
    sayHello(greeting_ch)

    publish:
    first_output = sayHello.out
}

output {
    first_output {
        path '2-inputs'
        mode 'copy'
    }
}
```

``` bash
# The table that the pipeline reads
mkdir -p data
printf 'Hello,English,123\nBonjour,French,456\nHola,Spanish,789\n' > data/greetings.csv

nextflow run 2-inputs.nf --input data/greetings.csv
ls results/2-inputs
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `2-inputs.nf` [shrivelled_engelbart] - revision: 95b2435a9b
[ba/fa33cd] Submitted process > sayHello (2)
[cf/80edc7] Submitted process > sayHello (1)
[06/6d0622] Submitted process > sayHello (3)

Outputs:

  ~/nextflow-run/results

  first_output:
    - 2-inputs/Hello-output.txt
    - 2-inputs/Bonjour-output.txt
    - 2-inputs/Hola-output.txt
Bonjour-output.txt
Hello-output.txt
Hola-output.txt
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-many-inputs)

## دوتا اضافه کن، دوتا اجرا بشه.

جدول تازه پنج سلام داره. سه‌تایش قبلا انجام شده بود. با `-resume` فقط دوتای تازه اجرا می‌شن. اون‌هایی که قاب طلایی دارن، به یاد مونده بودن.

`-resume` رو پاک کن و دوباره اجرا کن. ببین چقدر خرج برمی‌داره.

وقتی چیزی رو عوض نکردی ولی دوباره اجرا می‌شه، دنبال این‌ها بگرد: به فایل ورودی دست خورده و زمانش عوض شده؛ پوشه work پاک شده؛ از یه پوشه دیگه شروع کردی که دفتر `.nextflow` اونجا نیست؛ یا ایمیج ابزار برچسب تازه داره. روی بعضی دیسک‌های مشترک زمان‌ها قابل اعتماد نیستن. اونجا `process.cache = 'lenient'` فقط آدرس و اندازه رو مقایسه می‌کنه. برای پیدا کردن مقصر، دو بار با `-dump-hashes` اجرا کن و دو گزارش رو کنار هم بذار.

> **میرزا: دو تا مهمون دیگه رسیدن. دو تا بشقاب اضافه می‌کنی، کل میز رو از نو نمی‌چینی.**
>
> ولی اگه کسی به یه بشقاب دست بزنه، تازه حساب می‌شه. Nextflow خیلی دقیق نگاه می‌کنه.

``` bash
nextflow run 2-inputs.nf --input data/greetings-extended.csv -resume
```

``` bash
# Two more greetings. The first three lines are the same
cp data/greetings.csv data/greetings-extended.csv
printf 'Ciao,Italian,234\nOla,Portuguese,567\n' >> data/greetings-extended.csv

nextflow run 2-inputs.nf --input data/greetings.csv
nextflow run 2-inputs.nf --input data/greetings-extended.csv -resume    # cached: 3

# Something ran again and you do not know why? Compare the fingerprints of two runs
nextflow -log one.log run 2-inputs.nf -resume -dump-hashes
nextflow -log two.log run 2-inputs.nf -resume -dump-hashes
hashes() { grep -o 'cache hash: [0-9a-f]*' "$1" | sort; }
diff <(hashes one.log) <(hashes two.log) && echo "the same fingerprints, so nothing runs again"
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `2-inputs.nf` [romantic_carlsson] - revision: 95b2435a9b
[4e/3152a9] Submitted process > sayHello (3)
[89/3a283d] Submitted process > sayHello (2)
[55/061fb8] Submitted process > sayHello (1)

Outputs:

  ~/nextflow-run/results

  first_output:
    - 2-inputs/Bonjour-output.txt
    - 2-inputs/Hola-output.txt
    - 2-inputs/Hello-output.txt
N E X T F L O W  ~  version 26.10.9
Launching `2-inputs.nf` [confident_celsius] - revision: 95b2435a9b
[4e/3152a9] Cached process > sayHello (3)
[89/3a283d] Cached process > sayHello (2)
[55/061fb8] Cached process > sayHello (1)
[8a/48ae33] Submitted process > sayHello (4)
[0a/406ce2] Submitted process > sayHello (5)

Outputs:

  ~/nextflow-run/results

…

  first_output:
    - 2-inputs/Hello-output.txt
    - 2-inputs/Hola-output.txt
    - 2-inputs/Bonjour-output.txt
the same fingerprints, so nothing runs again
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-resume)

## چهار قدم پشت سر هم.

هر سلام رو بنویس، حروفش رو بزرگ کن، همه رو توی یه فایل جمع کن و بذار یه حیوون کوچیک همه رو داد بزنه.

دو قدم اول برای هر سلام یه بار اجرا می‌شن. دو قدم آخر منتظر همه می‌مونن. `--character tux` رو اضافه کن و دوباره اجرا کن.

> **میرزا: هر کی یه آرزو می‌نویسه، یکی کاغذها رو جمع می‌کنه، یکی بلند می‌خونه.**
>
> نوشتن هم‌زمانه. ولی بلند خوندن منتظر کندترین خودکار می‌مونه.

``` bash
nextflow run main.nf --input data/greetings.csv
```

``` nextflow
// Save as main.nf, then: nextflow run main.nf --input data/greetings.csv --character tux
// It needs Docker for the last step, and the settings file from the next part
params {
    input: Path = 'data/greetings.csv'
    batch: String = 'batch'
    character: String = 'turkey'
}

process sayHello {
    input:
    val greeting

    output:
    path "${greeting}-output.txt"

    script:
    """
    echo '${greeting}' > '${greeting}-output.txt'
    """
}

process convertToUpper {
    input:
    path input_file

    output:
    path "UPPER-${input_file}"

    script:
    """
    cat '${input_file}' | tr '[a-z]' '[A-Z]' > 'UPPER-${input_file}'
    """
}

process collectGreetings {
    input:
    path input_files
    val batch_name

    output:
    path "COLLECTED-${batch_name}-output.txt", emit: outfile
    path "${batch_name}-report.txt", emit: report

    script:
    """
    cat ${input_files} > 'COLLECTED-${batch_name}-output.txt'
    echo "\$(cat ${input_files} | wc -l) greetings in this batch" > '${batch_name}-report.txt'
    """
}

process cowpy {
    container 'community.wave.seqera.io/library/cowpy:1.1.5--3db457ae1977a273'

    input:
    path input_file
    val character

    output:
    path "cowpy-${input_file}"

    script:
    """
    cat ${input_file} | cowpy -c "${character}" > cowpy-${input_file}
    """
}

workflow {
    main:
    greeting_ch = channel.fromPath(params.input)
        .splitCsv()
        .map { line -> line[0] }
    sayHello(greeting_ch)
    convertToUpper(sayHello.out)
    collectGreetings(convertToUpper.out.collect(), params.batch)
    cowpy(collectGreetings.out.outfile, params.character)

    publish:
    collected = collectGreetings.out.outfile
    report = collectGreetings.out.report
    animal = cowpy.out
}

output {
    collected {
        path 'hello'
        mode 'copy'
    }
    report {
        path 'hello'
        mode 'copy'
    }
    animal {
        path 'hello'
        mode 'copy'
    }
}
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-whole-pipeline)

## بخش ۲. به دلخواه خودت تنظیمش کن

تنظیمات فایل خودش رو داره، پس لازم نیست کسی به گردش کار دست بزنه.

[درس اصلی](https://training.nextflow.io/3.8.2/nextflow_run/02_configure_pipeline/)

## فایل تنظیمات.

نکست فلو خودش nextflow.config رو می‌خونه. خط‌های اول می‌گن از کدوم جعبه ابزار استفاده بشه و هر کار چقدر جا بگیره.

روی کلمه‌هایی که زیرشون خط داره می‌تونی بزنی. [داکر (Docker)](https://docs.docker.com/get-started/) رو خاموش کن و ببین چی می‌شه.

تنظیم‌ها از چند جا میان و نزدیک‌تر برنده‌ست. از ضعیف به قوی: `~/.nextflow/config` برای همه اجراهات، `nextflow.config` کنار گردش کار، `nextflow.config` توی پوشه‌ای که از اونجا شروع می‌کنی، فایلی که با `-c` می‌دی، و آخر از همه چیزی که با دو خط تیره توی فرمان می‌نویسی. اگه مقداری غافلگیرت کرد، `nextflow config` قبل از هر اجرایی مخلوط نهایی رو نشون می‌ده.

> **میرزا: چراغ روشن نمی‌شه. قبل از زنگ زدن به برقکار: کلیدش رو زدی؟**
>
> یه بار عمدا Docker رو خاموش کن. دفعه بعد این تاریکی رو می‌شناسی.

``` groovy
docker.enabled = true

process {
    cpus = 1
    memory = 1.GB
}

params {
    input = 'data/greetings.csv'
    batch = 'batch'
    character = 'turkey'
}
```

این‌ها رو هم امتحان کن: `true` → `false`; `1` → `2`; `turkey` → `tux | stegosaurus | cow`

``` groovy
// Save as nextflow.config beside main.nf
docker.enabled = true

process {
    cpus = 1
    memory = 1.GB
}
```

``` bash
nextflow config                     # the final mixture of all settings, before anything runs
nextflow run main.nf
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-settings)

## پیش‌فرض، تایپ رو کم می‌کنه.

وقتی چیز دیگه‌ای نگی، همین‌ها استفاده می‌شن. یه حیوون دیگه انتخاب کن.

> **میرزا: توی کافه همیشگیت، چیزی نگی چایی رو با یه قند میارن.**
>
> بگی «دو تا»، دو تا میارن. حرفی که بلند می‌زنی، از عادت اون‌ها زورش بیشتره.

``` groovy
docker.enabled = true

process {
    cpus = 1
    memory = 1.GB
}

params {
    input = 'data/greetings.csv'
    batch = 'batch'
    character = 'turkey'
}
```

این‌ها رو هم امتحان کن: `true` → `false`; `1` → `2`; `turkey` → `tux | stegosaurus | cow`

``` groovy
// nextflow.config with your own defaults. What you type after -- still wins
docker.enabled = true

process {
    cpus = 1
    memory = 1.GB
}

params {
    input = 'data/greetings.csv'
    batch = 'monday'
    character = 'stegosaurus'
}
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-defaults)

## یه اسم برای چند تنظیم.

پروفایل یه بسته از تنظیماته. بیشتر گردش کارها یکی به اسم test دارن با داده کوچیک. همیشه اول همون رو اجرا کن.

> **میرزا: ماشین ظرف‌شویی یه دکمه داره: «لیوان». دما و زمان و آب، همه توی یه کلمه.**
>
> اول «test» رو بزن: یه شست‌وشوی کوچیک با یه قاشق. اگه آشپزخونه رو آب برد، فقط یه قاشق خیس شده!

``` bash
nextflow run main.nf -profile test
```

``` groovy
// Add this to nextflow.config, then: nextflow run main.nf -profile test
profiles {
    test {
        params.input = 'data/greetings.csv'
        params.batch = 'test'
        params.character = 'tux'
    }
}
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-profile)

## کامپیوتری بدون Docker.

یه فایل تنظیمات دوم فقط چیزهایی رو عوض می‌کنه که اونجا فرق دارن. این یکی به کاندا (Conda) می‌ره و به هر کار حافظه بیشتری می‌ده. با `-c` معرفی‌اش کن.

> **میرزا: خونه مادربزرگ اجاق گازه. یه یادداشت برای اون اجاق می‌بری، نه یه کتاب آشپزی نو.**
>
> ‎-c همون یادداشته: فقط چیزی که اونجا فرق داره.

``` bash
nextflow run main.nf -c custom.config
```

``` groovy
// Save as custom.config, then: nextflow run main.nf -c custom.config
docker.enabled = false
conda.enabled = true

process {
    memory = 2.GB
    withName: 'cowpy' {
        conda = 'conda-forge::cowpy==1.1.5'
    }
}
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-another-machine)

## مقدارهای دقیقت رو برای دوستت بفرست.

ورودی‌ها رو توی یه فایل کوچیک بذار و با `-params-file` بده. دوستت همون اجرا رو می‌گیره، بدون یه فرمان دور و دراز.

> **میرزا: «یه کم از این، یه کم از اون» با آشپز می‌ره. لیست می‌مونه.**
>
> لیست همه مقدارها رو برای رفیقت بفرست. اون‌ور دنیا هم سوپ همون مزه رو می‌ده.

``` bash
nextflow run main.nf -params-file test-params.yaml
```

``` yaml
# Save as test-params.yaml, then: nextflow run main.nf -params-file test-params.yaml
input: data/greetings.csv
batch: yaml
character: stegosaurus
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-share-settings)

## یه نسخه، یا فقط یه آدرس؟

توی حالت عادی، پوشه نتیجه‌ها فقط به پوشه کار (`work`) اشاره می‌کنه. جا کمتر می‌گیره، ولی اگه work رو پاک کنی، نتیجه‌ها هم رفتن.

روی symlink بزن تا به copy عوض بشه.

> **میرزا: یه تابلو می‌گه «کیک توی آشپزخونه‌ست». یکی آشپزخونه رو تمیز می‌کنه. حالا یه تابلو داری!**
>
> symlink همون تابلوئه، copy خود کیکه. کیک رو بردار.

``` groovy
params {
    input = 'data/greetings.csv'
}

workflow.output.mode = 'symlink'
```

این‌ها رو هم امتحان کن: `symlink` → `copy`

``` groovy
// Add this to nextflow.config. It counts where the output block does not name a mode
outputDir = 'results'
workflow.output.mode = 'copy'
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-keep-results)

## بخش ۳. از اجراهات مراقبت کن

ببین زمان کجا رفته، اجراهای قدیمی رو پیدا کن و بی‌خطر پاک‌سازی کن.

[درس اصلی](https://training.nextflow.io/3.8.2/nextflow_run/03_manage_executions/)

## زمان کجا رفت؟

`-with-timeline` رو اضافه کن تا نکست فلو هر کار رو یه نوار بکشه. اول سراغ نوار بلند و تنها برو. با `-with-report` حافظه و خطاها رو هم می‌بینی.

> **میرزا: شیش نفر منتظر شامن و برنج یه ساعت وقت می‌خواد. تندتر سالاد خرد کردن به درد هیچ‌کس نمی‌خوره.**
>
> دنبال بلندترین نوار بگرد. برنج همونه.

``` bash
nextflow run main.nf --input data/greetings.csv -with-timeline
```

``` bash
nextflow run main.nf -with-timeline timeline.html -with-report report.html -with-trace trace.txt

# The slowest tasks, without opening a browser
column -t -s "$(printf '\t')" trace.txt | head
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-timeline)

## دفتر خاطرات داره.

nextflow log همه اجراها رو با اسم نشون می‌ده. پوشه‌های تصویر، چیزهاییه که هر اجرا به جا گذاشته. آخری از `-resume` استفاده کرده، پس چیز تازه‌ای نداره.

> **میرزا: «آخرین بار کی ماهی خوردیم؟» تقویم روی یخچال می‌دونه. ما دعوا می‌کنیم.**
>
> nextflow log همون تقویمه. هر اجرا یه اسم بامزه هم برای خودش داره.

``` bash
nextflow log
```

``` bash
nextflow log                        # every run, with its name
nextflow log last                   # the task folders of the last one
nextflow log last -f name,status,duration,peak_rss
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
TIMESTAMP           DURATION    RUN NAME                STATUS  REVISION ID SESSION ID                              COMMAND
2026-12-27 19:15:42 1.3s        elegant_ramachandran    OK      4a94edc447  efb0c8c8-c364-409b-9fb7-e91c424d140c    nextflow run 1-hello.nf
2026-12-27 19:15:44 1.3s        high_maxwell            OK      4a94edc447  1e4fd1e0-206e-4b67-b07c-aaede795488d    nextflow run 1-hello.nf --input 'Hello World!'
2026-12-27 19:15:47 1.5s        shrivelled_engelbart    OK      95b2435a9b  33633406-94d6-400f-8a68-b85db4347793    nextflow run 2-inputs.nf --input data/greetings.csv
2026-12-27 19:15:49 1.5s        romantic_carlsson       OK      95b2435a9b  8bc1b1e0-7567-420b-82c6-72a026aed1ef    nextflow run 2-inputs.nf --input data/greetings.csv
2026-12-27 19:15:51 1.5s        confident_celsius       OK      95b2435a9b  8bc1b1e0-7567-420b-82c6-72a026aed1ef    nextflow run 2-inputs.nf --input data/greetings-extended.csv -resume
2026-12-27 19:15:53 1.6s        wise_wilson             OK      95b2435a9b  8bc1b1e0-7567-420b-82c6-72a026aed1ef    nextflow -log one.log run 2-inputs.nf -resume -dump-hashes
2026-12-27 19:15:55 1.7s        peaceful_ramanujan      OK      95b2435a9b  8bc1b1e0-7567-420b-82c6-72a026aed1ef    nextflow -log two.log run 2-inputs.nf -resume -dump-hashes
~/nextflow-run/work/4e/3152a94ee32b2a279752315aa3c3e4
~/nextflow-run/work/89/3a283d9cb2d8b41da1db3b90918015
~/nextflow-run/work/55/061fb86b95174e437465a12227f478
sayHello (3)    CACHED  29ms    -
sayHello (2)    CACHED  26ms    -
sayHello (1)    CACHED  23ms    -
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-history)

## قبل از پاک کردن، تمرین کن.

پوشه‌های قدیمی دیسک رو پر می‌کنن. با `-n` فقط نشون می‌ده چه چیزهایی رو پاک می‌کنه. هنوز اتفاقی نمی‌افته.

> **میرزا: بلند می‌گی چی رو می‌خوای دور بریزی، یکی داد می‌زنه «اون نه!»**
>
> ‎-n همون بلند گفتنه. خرجی نداره و کلی کت قدیمی رو نجات داده.

``` bash
nextflow clean -before elegant_panini -n
```

``` bash
nextflow log                        # choose a run name from this list
keep=$(nextflow log -q | tail -1)   # here: the newest run

nextflow clean -before "$keep" -n   # -n only shows what would go
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
TIMESTAMP           DURATION    RUN NAME                STATUS  REVISION ID SESSION ID                              COMMAND
2026-12-27 19:15:42 1.3s        elegant_ramachandran    OK      4a94edc447  efb0c8c8-c364-409b-9fb7-e91c424d140c    nextflow run 1-hello.nf
2026-12-27 19:15:44 1.3s        high_maxwell            OK      4a94edc447  1e4fd1e0-206e-4b67-b07c-aaede795488d    nextflow run 1-hello.nf --input 'Hello World!'
2026-12-27 19:15:47 1.5s        shrivelled_engelbart    OK      95b2435a9b  33633406-94d6-400f-8a68-b85db4347793    nextflow run 2-inputs.nf --input data/greetings.csv
2026-12-27 19:15:49 1.5s        romantic_carlsson       OK      95b2435a9b  8bc1b1e0-7567-420b-82c6-72a026aed1ef    nextflow run 2-inputs.nf --input data/greetings.csv
2026-12-27 19:15:51 1.5s        confident_celsius       OK      95b2435a9b  8bc1b1e0-7567-420b-82c6-72a026aed1ef    nextflow run 2-inputs.nf --input data/greetings-extended.csv -resume
2026-12-27 19:15:53 1.6s        wise_wilson             OK      95b2435a9b  8bc1b1e0-7567-420b-82c6-72a026aed1ef    nextflow -log one.log run 2-inputs.nf -resume -dump-hashes
2026-12-27 19:15:55 1.7s        peaceful_ramanujan      OK      95b2435a9b  8bc1b1e0-7567-420b-82c6-72a026aed1ef    nextflow -log two.log run 2-inputs.nf -resume -dump-hashes
Would remove ~/nextflow-run/work/57/2939e15bee0c69ac4b2afc018db869
Would remove ~/nextflow-run/work/09/7db451616b9e2e801c30417c8ccc9d
Would remove ~/nextflow-run/work/ba/fa33cd6309f8ba9557cd072d2f658b
Would remove ~/nextflow-run/work/cf/80edc72812efb70cc42031d5c7b6d2
Would remove ~/nextflow-run/work/06/6d06222b5f70009b1a23ff4b1c65ac
Would remove ~/nextflow-run/work/8a/48ae339bedbd41aef57e989c27d4c6
Would remove ~/nextflow-run/work/0a/406ce22e60a68a8358f1928a2fc154
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-rehearse)

## حالا واقعا پاک کن.

`-n` رو به `-f` تغییر بده. پوشه‌های نارنجی می‌رن. اون اجراها رو دیگه نمی‌شه ادامه داد و نتیجه‌هایی که فقط آدرس بودن هم با اون‌ها از دست می‌رن.

> **میرزا: ماشین زباله با دست تکون دادن برنمی‌گرده!**
>
> اول نتیجه‌ها رو دربیار، کپی واقعی. بعد ‎-f بزن و دست تکون بده.

``` bash
nextflow clean -before elegant_panini -f
```

``` bash
keep=$(nextflow log -q | tail -1)

du -sh work                         # how much is there now?
nextflow clean -before "$keep" -n   # look first
nextflow clean -before "$keep" -f   # then delete. Those runs cannot be resumed
du -sh work
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
160K    work
Would remove ~/nextflow-run/work/57/2939e15bee0c69ac4b2afc018db869
Would remove ~/nextflow-run/work/09/7db451616b9e2e801c30417c8ccc9d
Would remove ~/nextflow-run/work/ba/fa33cd6309f8ba9557cd072d2f658b
Would remove ~/nextflow-run/work/cf/80edc72812efb70cc42031d5c7b6d2
Would remove ~/nextflow-run/work/06/6d06222b5f70009b1a23ff4b1c65ac
Would remove ~/nextflow-run/work/8a/48ae339bedbd41aef57e989c27d4c6
Would remove ~/nextflow-run/work/0a/406ce22e60a68a8358f1928a2fc154
Removed ~/nextflow-run/work/57/2939e15bee0c69ac4b2afc018db869
Removed ~/nextflow-run/work/09/7db451616b9e2e801c30417c8ccc9d
Removed ~/nextflow-run/work/ba/fa33cd6309f8ba9557cd072d2f658b
Removed ~/nextflow-run/work/cf/80edc72812efb70cc42031d5c7b6d2
Removed ~/nextflow-run/work/06/6d06222b5f70009b1a23ff4b1c65ac
Removed ~/nextflow-run/work/8a/48ae339bedbd41aef57e989c27d4c6
Removed ~/nextflow-run/work/0a/406ce22e60a68a8358f1928a2fc154
48K work
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-clean-up)

## بخش ۴. گردش کار یه نفر دیگه رو اجرا کن

گردش کارهای آزموده‌شده زیادی روی [گیت‌هاب (GitHub)](https://github.com/) آماده‌ان.

[درس اصلی](https://training.nextflow.io/3.8.2/nextflow_run/04_remote_repositories/)

## دکمه دانلود لازم نیست.

به جای فایل، آدرس یه مخزن رو بده. نکست فلو اون رو میاره، یه نسخه نگه می‌داره و اجرا می‌کنه.

> **میرزا: غذا رو با اسم مغازه و اسم غذا سفارش می‌دی. بار اول منتظر پیک می‌مونی.**
>
> بار دوم دیگه توی یخچالته.

``` bash
nextflow run nextflow-io/hello
```

``` bash
nextflow run nextflow-io/hello      # fetch from GitHub and run
nextflow list                       # what has been fetched
nextflow info nextflow-io/hello     # where the copy is, and which versions exist
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `https://github.com/nextflow-io/hello` [intergalactic_thompson] - revision: 3c2cdc9823 [master]
[2a/54128d] Submitted process > sayHello (1)
[ea/8a6d6e] Submitted process > sayHello (4)
[d4/8f6ef2] Submitted process > sayHello (2)
[d3/052439] Submitted process > sayHello (3)
Bonjour world!

Hola world!

Ciao world!

Hello world!

nextflow-io/hello
 project name: nextflow-io/hello
 repository  : https://github.com/nextflow-io/hello
 main script : main.nf
 revisions   :
 > master (default)
   mybranch
   testing
   toy
   v1.1 [t]
   v1.2 [t]
 > v1.3 [t]
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-from-github)

## بگو کدوم نسخه.

بدون `-r` هر چیزی رو که امروز تازه‌تره می‌گیری. با `-r v1.3` سال بعد هم همون کد رو می‌گیری. اون رو توی مقاله‌ات بنویس.

فقط برای همین یه اجرا حسابه. دفعه بعد دوباره بگو.

> **میرزا: «اتوبوس آبیه» نشونی نیست، هر سال یه آبی تازه میاد. «خط ۱۳» نشونیه.**
>
> ‎-r v1.3 همون شماره خطه. برای کسایی که پشت سرت میان بنویسش.

``` bash
nextflow run nextflow-io/hello -r v1.3
```

``` bash
nextflow run nextflow-io/hello -r v1.3

# For a paper: write the version of the pipeline and of Nextflow itself
export NXF_VER=26.10.9               # Nextflow fetches and uses exactly this version
nextflow -version
nextflow run nextflow-io/hello -r v1.3
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `https://github.com/nextflow-io/hello` [cranky_keller] - revision: 2ce0b0e294 [v1.3]
[03/262e64] Submitted process > sayHello (4)
[cc/e7279d] Submitted process > sayHello (2)
[de/64c2c2] Submitted process > sayHello (3)
[05/909949] Submitted process > sayHello (1)
Hola world!

Bonjour world!

Ciao world!

Hello world!

      N E X T F L O W
      version 26.10.9 build 15737
      created 21-12-2026 16:00 UTC
      cite doi:10.1038/nbt.3820
      http://nextflow.io

N E X T F L O W  ~  version 26.10.9
Launching `https://github.com/nextflow-io/hello` [distraught_neumann] - revision: 2ce0b0e294 [v1.3]
[b4/43f6ee] Submitted process > sayHello (1)
[30/d9b3cf] Submitted process > sayHello (3)
[a2/8b7ec3] Submitted process > sayHello (2)
[da/f9fba9] Submitted process > sayHello (4)
Bonjour world!

Hello world!

Ciao world!

Hola world!
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-pin-a-version)

## حالا روی کامپیوتر خودت

به بش (Bash) و [جاوای ۱۷](https://dev.java/) یا جدیدتر روی مک‌او‌اس (macOS) یا لینوکس (Linux) نیاز داری. توی ویندوز از زیرسیستم لینوکس ویندوز (WSL) استفاده کن. برای قدم آخر داکر یا [کاندا](https://docs.conda.io/) هم لازمه. بعد بنویس:

``` bash
curl -s https://get.nextflow.io | bash
chmod +x nextflow
./nextflow info

git clone --depth 1 --branch 3.8.2 https://github.com/nextflow-io/training
cd training/nextflow-run
../../nextflow run 1-hello.nf --input 'Hello World!'
```

اگه نمی‌خوای چیزی نصب کنی، [آموزش رسمی](https://training.nextflow.io/3.8.2/nextflow_run/) یه کامپیوتر آماده توی مرورگرت باز می‌کنه. اولین گردش کار واقعی برای بعد از این، [nf-core/demo](https://nf-co.re/demo) هست.

آماده‌ای خودت بسازی؟ [یه گردش کار بساز](https://arashabadi.github.io/patoq/fa/nextflow-build.html).

یا با همون گردش کارهای آماده بمون و [نمونه‌های خودت رو بیار](https://arashabadi.github.io/patoq/fa/nextflow-real.html).

## این درس از کجا اومده

ترتیب درس‌ها و مثال سلام از [اجرای نکست فلو (Nextflow Run)](https://training.nextflow.io/3.8.2/nextflow_run/) و [سلام نکست فلو (Hello Nextflow)](https://training.nextflow.io/3.8.2/hello_nextflow/) نسخه 3.8.2 از جامعه نکست فلو اومده. ما اون‌ها رو کوتاه کردیم، به زبان خودمون نوشتیم، به فارسی برگردوندیم و تعاملی کردیم. نکست فلو و سکویرا (Seqera) این نسخه رو بررسی یا تایید نکردن.

این چهار صفحه نکست فلو با مجوز [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) منتشر می‌شن، همون مجوز نسخه اصلی. می‌تونی اون‌ها رو برای کار غیرتجاری به اشتراک بذاری و تغییر بدی، به شرط ذکر منبع و همین مجوز. بقیه کتاب مجوز خودش رو داره.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **به‌جای ستون اول، ستون دوم جدول رو بردار.**

  ``` default
  - line[0]
  + line[1]
  ```

  اسم فایل‌ها حالا انگلیسی، فرانسوی و اسپانیاییه (English, French, Spanish). گردش کار بدون هیچ غری تموم شد.

  ستون اشتباه، اجرای تمیز می‌ده با نتیجه غلط. سبز بودن یعنی اجرا شد، نه اینکه درسته.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`2-nextflow-run/code/`](https://github.com/arashabadi/patoq/tree/main/book/3-nextflow/2-nextflow-run/code) هستن. محیطش رو با `tools/envs/nextflow.yml` بساز. با این نسخه‌ها اجراشون کردیم: Bash 3.2، Nextflow 26.10.9، Java 17.
