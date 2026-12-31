---
title: "خودت بساز"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/nextflow-build.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/nextflow-build.html>

# گردش کار (Pipeline) خودت رو با نکست فلو بساز

شش بخش کوچیک و یه مثال که کم‌کم بزرگ می‌شه. روی کلمه‌های خط‌دار کد بزن تا تصویر بالاش جواب بده. اگه تا حالا گردش کاری اجرا نکردی، [از اینجا شروع کن](https://arashabadi.github.io/patoq/fa/nextflow-run.html).

## بخش ۱. یه قدم

اسکریپت، ورودی، خروجی. همین یه [پردازه](https://docs.seqera.io/nextflow/process) هست.

[درس اصلی](https://training.nextflow.io/3.8.2/hello_nextflow/01_hello_world/)

## یه فرمان رو بسته‌بندی کن.

داخل سه نقل‌قول، یه فرمان معمولی ترمیناله. دورش می‌گی چه فایلی بیرون میاد. workflow توی پایین، قدم رو صدا می‌زنه.

هر پروسس (process) شکل ثابتی داره: اول تنظیم‌هایی مثل `cpus 4` یا `container '…'`، بعد `input:` و `output:` و `script:`. اسکریپت همون بش معمولیه، مگه خط اولش چیز دیگه‌ای بگه، مثلا `#!/usr/bin/env python3`. خروجی یه قوله. اگه بعد از تموم شدن فرمان اون فایل نباشه، نکست فلو با «Missing output file(s)» وایمیسته، حتی اگه خود ابزار راضی بوده.

> **میرزا: «من سالاد میارم.» دم در همه توی کیفت دنبال سالاد می‌گردن.**
>
> output همون قوله. با کیک بیای Nextflow راهت نمی‌ده، حتی اگه کیکش خوب باشه!

``` groovy
process sayHello {

    output:
    path 'output.txt'

    script:
    """
    echo 'Hello World!' > output.txt
    """
}

workflow {
    sayHello()
}
```

این‌ها رو هم امتحان کن: `Hello World!` → `Salam! | Hola!`

``` nextflow
// Save as main.nf, then: nextflow run main.nf
process sayHello {
    output:
    path 'output.txt'

    script:
    """
    echo 'Hello World!' > output.txt
    """
}

workflow {
    sayHello()
    sayHello.out.view { file -> "written: ${file}" }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `a-process.nf` [elegant_sinoussi] - revision: efa4d618f2
[cf/0bed87] Submitted process > sayHello
written: ~/nextflow-build/work/cf/0bed87bd63b0cbb3cf4f3742f71a2b/output.txt
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-a-process)

## جای ورودی رو خالی بذار.

به جای کلمه‌ها بنویس greeting. مقدارش از params میاد و توی ترمینال با `--input` عوض می‌شه.

دو جور جای خالی توی اسکریپت شبیه هم دیده می‌شن. `${greeting}` مال نکست فلو هست و قبل از شروع فرمان پر می‌شه. متغیر خود بش رو باید با یه بک‌اسلش محافظت کنی: `\${HOME}`. وقتی اجرا با پیام «is not defined» ایستاد (نسخه‌های قدیمی‌تر می‌گن «No such variable»)، تقریبا همیشه دلیلش همینه. [این دلار مال کیه؟](https://arashabadi.github.io/patoq/fa/bash-groovy.html#two-kinds-of-dollar) قدم به قدم نشونش می‌ده.

> **میرزا: کارت تولد: «\_\_\_\_ عزیز». یه کارت برای همه، اسم بعدا میاد.**
>
> جای خالی رو پر نکنی، مادربزرگ کارتی می‌گیره برای «greeting عزیز»!

``` groovy
params {
    input: String = 'Hola mundo!'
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
    sayHello(params.input)
}
```

این‌ها رو هم امتحان کن: `Hola mundo!` → `Salam! | Hello!`

``` nextflow
// nextflow run main.nf --input 'Salam!'
params {
    input: String = 'Hola mundo!'
}

process sayHello {
    input:
    val greeting

    output:
    path 'output.txt'

    script:
    """
    echo '${greeting}' > output.txt
    echo "written in \${PWD}"       # the backslash leaves this one for Bash
    """
}

workflow {
    sayHello(params.input)
    sayHello.out.view { file -> file.text }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `an-input.nf` [admiring_faggin] - revision: 7c37589fa5
[7f/19013f] Submitted process > sayHello
Hola mundo!
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-an-input)

## بگو چی ارزش نگه داشتن داره.

publish به یه نتیجه اسم می‌ده. output می‌گه کجا بره. بقیه توی پوشه کار (`work`) می‌مونه.

> **میرزا: بعد از آشپزی فقط غذا می‌ره سر سفره. پوست پیاز توی آشپزخونه می‌مونه.**
>
> publish غذا رو می‌بره. پوشه work پر از پوست پیازه و ایرادی هم نداره.

``` groovy
workflow {
    main:
    sayHello(params.input)

    publish:
    first_output = sayHello.out
}

output {
    first_output {
        path 'hello_world'
        mode 'copy'
    }
}
```

این‌ها رو هم امتحان کن: `copy` → `symlink`

``` nextflow
// nextflow run main.nf   The result is copied to results/hello_world
params {
    input: String = 'Hola mundo!'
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
        path 'hello_world'
        mode 'copy'
    }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `an-output.nf` [extravagant_banach] - revision: 2a8aac6357
[52/ee2ac4] Submitted process > sayHello

Outputs:

  ~/nextflow-build/results

  first_output: hello_world/output.txt
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-an-output)

## بخش ۲. کانال‌ها

چند چیز راه می‌افته و توی چه بسته‌هایی.

[درس اصلی](https://training.nextflow.io/3.8.2/hello_nextflow/02_hello_channels/)

## صفی از چیزها.

سه چیز [توی کانال](https://docs.seqera.io/nextflow/channel) بذار و قدم سه بار اجرا می‌شه. ترتیبشون قول داده نمی‌شه، چون با هم اجرا می‌شن.

به هر نتیجه اسم خودش رو بده، وگرنه روی هم می‌افتن.

> **میرزا: سه نفر با یه کیسه نون از نونوایی میان بیرون. کسی قول نداده کی زودتر می‌رسه.**
>
> روی هر کیسه اسم بنویس، وگرنه کیسه‌ها قاطی می‌شن.

``` groovy
process sayHello {
    input:
    val greeting

    output:
    path 'output.txt'
    // ...
}

workflow {
    greeting_ch = channel.of('Hello', 'Bonjour', 'Hola')
    sayHello(greeting_ch)
}
```

این‌ها رو هم امتحان کن: `'output.txt'` → `"${greeting}-output.txt"`; `'Hello', 'Bonjour', 'Hola'` → `'Hello'`

``` nextflow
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
    greeting_ch = channel.of('Hello', 'Bonjour', 'Hola')
    sayHello(greeting_ch)
    sayHello.out.view { file -> file.name }     // the order can change from run to run
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `a-channel.nf` [serene_miescher] - revision: 19edcc6f10
[c0/f8df08] Submitted process > sayHello (1)
[93/fb96c0] Submitted process > sayHello (3)
[46/5c67f1] Submitted process > sayHello (2)
Bonjour-output.txt
Hello-output.txt
Hola-output.txt
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-a-channel)

## فهرست، یه بسته‌ست.

همه این اشتباه رو می‌کنن. کل فهرست مثل یه چیز وارد می‌شه. عملگرها محتوای کانال رو عوض می‌کنن: flatten بسته رو باز می‌کنه.

با شش تا عملگر خیلی جلو می‌ری. `map` هر چیز رو عوض می‌کنه. `filter` بعضی‌ها رو نگه می‌داره. `flatten` بسته رو باز می‌کنه و `collect` می‌بنده. `join` دو کانال رو با یه اسم مشترک، مثلا اسم نمونه، کنار هم می‌ذاره. `groupTuple` همه چیزهای هم‌اسم رو جمع می‌کنه. بین هر دو تاشون `.view()` بذار تا دقیقا ببینی چی داره رد می‌شه.

> **میرزا: سه تا نامه رو توی یه پاکت می‌فرستی و تعجب می‌کنی چرا پستچی فقط یه بار زنگ زد.**
>
> flatten پاکت رو باز می‌کنه تا هر نامه راه خودش رو بره. collect دوباره همه رو می‌ذاره توی یه پاکت.

``` groovy
workflow {
    greetings_array = ['Hello', 'Bonjour', 'Hola']

    greeting_ch = channel.of(greetings_array)
                         
    sayHello(greeting_ch)
}
```

این‌ها رو هم امتحان کن: `` → `.flatten()`

``` nextflow
// No process here: only look at what travels in the channel
workflow {
    greetings_array = ['Hello', 'Bonjour', 'Hola']

    channel.of(greetings_array)
        .view { it -> "one packet: ${it}" }

    channel.of(greetings_array)
        .flatten()
        .view { it -> "opened: ${it}" }

    // The other operators from the text
    counts = channel.of(['mouse_1', 12], ['mouse_2', 7], ['mouse_1', 15])
    groups = channel.of(['mouse_1', 'treated'], ['mouse_2', 'control'])

    counts.filter { name, n -> n > 10 }.view { it -> "filter: ${it}" }
    counts.map { name, n -> n * 2 }.collect().view { it -> "map, then collect: ${it}" }
    counts.groupTuple().view { it -> "groupTuple: ${it}" }
    counts.groupTuple().join(groups).view { it -> "join: ${it}" }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `open-the-packet.nf` [grave_austin] - revision: 249688d17f
one packet: [Hello, Bonjour, Hola]
opened: Hello
opened: Bonjour
opened: Hola
filter: [mouse_1, 12]
filter: [mouse_1, 15]
map, then collect: [24, 14, 30]
join: [mouse_1, [12, 15], treated]
join: [mouse_2, [7], control]
groupTuple: [mouse_1, [12, 15]]
groupTuple: [mouse_2, [7]]
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-open-the-packet)

## از یه جدول شروع کن.

کار واقعی با جدول نمونه‌ها شروع می‌شه. فایل رو باز کن، سطرسطرش کن، یه ستون رو بردار. هر خط رو خاموش کن تا ببینی چرا لازمه.

اگه گم شدی، آخرش .view() بذار. محتوای کانال رو چاپ می‌کنه.

توی گردش کارهای واقعی، اسم همراه فایل‌هاش سفر می‌کنه تا هیچ‌وقت قاطی نشن. این رو همه‌جا می‌بینی: `tuple val(meta), path(reads)`. اینجا `meta` یه کارت کوچیکه، مثلا `[id: 'mouse_1', single_end: false]`، و `reads` فایل‌هان. کدهای جدیدتر همین رو با رکورد و نوع می‌نویسن، `record(id: String, reads: Path)`، که از نسخه 26.10 پایدار شده. حرف هر دو یکیه: کارت و فایل‌ها از هم جدا نمی‌شن.

> **میرزا: لیست خرید رو خط به خط می‌خونی و فقط کلمه دوم رو می‌بینی: شیر، نون، صابون.**
>
> باز کن، خط به خط کن، یه ستون بردار. سه حرکت ساده به جای یه حرکت زرنگ.

``` groovy
workflow {
    greeting_ch = channel.fromPath('data/greetings.csv')
                         .splitCsv()
                         .map { line -> line[0] }
    sayHello(greeting_ch)
}

// data/greetings.csv
// Hello,English,123
// Bonjour,French,456
// Hola,Spanish,789
```

این‌ها رو هم امتحان کن: `.splitCsv()` → `// .splitCsv()`; `.map { line -> line[0] }` → `// .map { line -> line[0] }`

``` nextflow
// Make the table first:  mkdir -p data
//   printf 'Hello,English,123\nBonjour,French,456\nHola,Spanish,789\n' > data/greetings.csv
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
    greeting_ch = channel.fromPath(params.input)
        .splitCsv()                     // cut the file into rows
        .map { line -> line[0] }        // keep the first column
    sayHello(greeting_ch)
    sayHello.out.view { file -> file.name }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `from-a-table.nf` [nostalgic_gates] - revision: 085d11452a
[80/41a98e] Submitted process > sayHello (3)
[46/3c50ab] Submitted process > sayHello (1)
[77/a2b963] Submitted process > sayHello (2)
Hello-output.txt
Hola-output.txt
Bonjour-output.txt
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-from-a-table)

## بخش ۳. قدم‌ها رو وصل کن

نتیجه یکی، ورودی بعدیه.

[درس اصلی](https://training.nextflow.io/3.8.2/hello_nextflow/03_hello_workflow/)

## به نتیجه قبلی اشاره کن.

sayHello.out یعنی هر چیزی که از sayHello بیرون بیاد. اون رو به قدم بعدی بده و وصل شدن. هیچ‌وقت نمی‌گی کی شروع کنه.

> **میرزا: «تو که آماده شدی من شروع می‌کنم.» دو نفر که این رو بگن ساعت لازم ندارن.**
>
> ‎.out دستیه که فنجون رو می‌ده. فنجون نیومده، شروعی هم نیست.

``` groovy
workflow {
    greeting_ch = channel.fromPath('data/greetings.csv')
                         .splitCsv()
                         .map { line -> line[0] }

    sayHello(greeting_ch)
    convertToUpper(sayHello.out)
}
```

این‌ها رو هم امتحان کن: `greetings.csv` → `greetings-extended.csv`

``` nextflow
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

workflow {
    greeting_ch = channel.fromPath(params.input)
        .splitCsv()
        .map { line -> line[0] }
    sayHello(greeting_ch)
    convertToUpper(sayHello.out)        // the result of one is the input of the next
    convertToUpper.out.view { file -> file.text.trim() }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `next-step.nf` [condescending_wing] - revision: 18d6d51573
[ef/989419] Submitted process > sayHello (1)
[88/bfe606] Submitted process > sayHello (3)
[b5/2cee76] Submitted process > sayHello (2)
[a0/1c4be7] Submitted process > convertToUpper (2)
[5d/63c977] Submitted process > convertToUpper (1)
[79/b68684] Submitted process > convertToUpper (3)
BONJOUR
HELLO
HOLA
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-next-step)

## منتظر همه بمون.

بعضی قدم‌ها همه نتیجه‌ها رو با هم می‌خوان، مثل گرفتن میانگین. collect() همه رو توی یه بسته جمع می‌کنه.

> **میرزا: تا آخرین دونده نرسه نمی‌تونی بگی کی اول شد.**
>
> هر قدمی که همه رو با هم مقایسه می‌کنه یا می‌شمره باید صبر کنه. collect() همون خط پایانه.

``` groovy
workflow {
    sayHello(greeting_ch)
    convertToUpper(sayHello.out)
    collectGreetings(convertToUpper.out)
}
```

این‌ها رو هم امتحان کن: `` → `.collect()`

``` nextflow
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

    output:
    path 'COLLECTED-output.txt'

    script:
    """
    cat ${input_files} > COLLECTED-output.txt
    """
}

workflow {
    greeting_ch = channel.fromPath(params.input)
        .splitCsv()
        .map { line -> line[0] }
    sayHello(greeting_ch)
    convertToUpper(sayHello.out)
    collectGreetings(convertToUpper.out.collect())      // wait for everyone, then run once
    collectGreetings.out.view { file -> file.text }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `wait-for-all.nf` [lonely_fourier] - revision: ed6ade5c9b
[22/c4349b] Submitted process > sayHello (3)
[ac/9bfe6d] Submitted process > sayHello (1)
[41/7ac43c] Submitted process > sayHello (2)
[44/08542a] Submitted process > convertToUpper (3)
[9d/fea1c8] Submitted process > convertToUpper (1)
[ca/8b0a6c] Submitted process > convertToUpper (2)
[bc/2b4fa8] Submitted process > collectGreetings
HELLO
BONJOUR
HOLA
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-wait-for-all)

## دو ورودی، دو خروجی.

یه قدم می‌تونه چند ورودی بگیره، به همون ترتیبی که صداش می‌زنی. با emit به هر خروجی اسم بده و بعد انتخابش کن: collectGreetings.out.report

> **میرزا: از یه مغازه دو تا کیسه گرفتی. «سمت چپیه» تا وقتی جواب می‌ده که کسی نچرخه.**
>
> emit روی کیسه‌ها می‌نویسه: سبزی، تخم‌مرغ. لطفا روی «تخم‌مرغ» نشین!

``` groovy
process collectGreetings {
    input:
    path input_files
    val batch_name

    output:
    path "COLLECTED-${batch_name}-output.txt", emit: outfile
    path "${batch_name}-report.txt", emit: report
    // ...
}

workflow {
    // ...
    collectGreetings(convertToUpper.out.collect(), 'monday')
}
```

این‌ها رو هم امتحان کن: `monday` → `tuesday`

``` nextflow
params {
    input: Path = 'data/greetings.csv'
    batch: String = 'monday'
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

workflow {
    main:
    greeting_ch = channel.fromPath(params.input)
        .splitCsv()
        .map { line -> line[0] }
    sayHello(greeting_ch)
    convertToUpper(sayHello.out)
    collectGreetings(convertToUpper.out.collect(), params.batch)

    publish:
    collected = collectGreetings.out.outfile
    report = collectGreetings.out.report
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
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `two-outputs.nf` [distracted_sammet] - revision: 56a6ab96ee
[1a/abb44e] Submitted process > sayHello (2)
[03/657197] Submitted process > sayHello (1)
[25/2d7e07] Submitted process > sayHello (3)
[5c/4a228f] Submitted process > convertToUpper (2)
[b5/911ba4] Submitted process > convertToUpper (1)
[d1/dbfbe7] Submitted process > convertToUpper (3)
[b7/439a90] Submitted process > collectGreetings

Outputs:

  ~/nextflow-build/results

  collected: hello/COLLECTED-monday-output.txt

  report: hello/monday-report.txt
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-two-outputs)

## بخش ۴. ماژول‌ها

هر قدم، یه فایل.

[درس اصلی](https://training.nextflow.io/3.8.2/hello_nextflow/04_hello_modules/)

## جابه‌جاش کن، کپی نکن.

هر قدم رو توی فایل خودش بذار و با include برش گردون. گردش کار بعدی‌ات هم می‌تونه از همون فایل استفاده کنه. یه بار درستش کن، همه‌جا درست می‌شه.

ماژول‌های زیادی از قبل نوشته شدن. قبل از نوشتن یکی تازه، [ان‌اف کور (nf-core)](https://nf-co.re/modules) رو نگاه کن.

از نسخه 26.04 می‌تونی ماژول آماده رو هم از یه مخزن بگیری: `nextflow module search bwa` دنبالش می‌گرده و `nextflow module install nf-core/bwa/mem` می‌ذارتش توی پروژه‌ات. بعد می‌نویسی `include { BWA_MEM } from 'nf-core/bwa/mem'`. اول توضیح کوتاهش رو بخون: چه فایل‌هایی می‌خواد، چی پس می‌ده و کدوم نسخه ابزار توشه.

> **میرزا: نمک توی شیشه خودش هم به درد سوپ می‌خوره هم کیک. نمکی که قاطی سوپه فقط مال سوپه.**
>
> یه قدم، یه فایل. اون‌وقت دو تا پایپ‌لاین می‌تونن از یه شیشه بردارن.

``` groovy
// main.nf
include { sayHello } from './modules/sayHello.nf'
include { convertToUpper } from './modules/convertToUpper.nf'
include { collectGreetings } from './modules/collectGreetings.nf'

workflow {
    // the same as before
}

// modules/sayHello.nf
process sayHello {
    input:
    val greeting
    // ...
}
```

``` bash
# This writes the whole project: three modules, main.nf and the table
mkdir -p hello-modules/modules hello-modules/data && cd hello-modules
printf 'Hello,English,123\nBonjour,French,456\nHola,Spanish,789\n' > data/greetings.csv

cat > modules/sayHello.nf <<'EOF'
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
EOF

cat > modules/convertToUpper.nf <<'EOF'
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
EOF

cat > modules/collectGreetings.nf <<'EOF'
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
EOF

cat > main.nf <<'EOF'
include { sayHello } from './modules/sayHello.nf'
include { convertToUpper } from './modules/convertToUpper.nf'
include { collectGreetings } from './modules/collectGreetings.nf'

params {
    input: Path = 'data/greetings.csv'
    batch: String = 'monday'
}

workflow {
    main:
    greeting_ch = channel.fromPath(params.input)
        .splitCsv()
        .map { line -> line[0] }
    sayHello(greeting_ch)
    convertToUpper(sayHello.out)
    collectGreetings(convertToUpper.out.collect(), params.batch)

    publish:
    collected = collectGreetings.out.outfile
}

output {
    collected {
        path 'hello'
        mode 'copy'
    }
}
EOF

nextflow run main.nf
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `main.nf` [amazing_nobel] - revision: b9f096f22e
[f7/0d1c17] Submitted process > sayHello (2)
[5e/32203d] Submitted process > sayHello (3)
[c5/2311cb] Submitted process > sayHello (1)
[32/fdd238] Submitted process > convertToUpper (2)
[ca/e547fc] Submitted process > convertToUpper (1)
[2c/fc517f] Submitted process > convertToUpper (3)
[f6/4678f9] Submitted process > collectGreetings

Outputs:

  ~/nextflow-build/hello-modules/results

  collected: hello/COLLECTED-monday-output.txt
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-one-file-each)

## بخش ۵. کانتینرها

ابزار رو همراه قدم بیاور.

[درس اصلی](https://training.nextflow.io/3.8.2/hello_nextflow/05_hello_containers/)

## خطای ۱۲۷.

گردش کار برای نویسنده‌اش کار می‌کنه و برای تو نه. ابزار cowpy روی این کامپیوتر نیست.

یه خط توی [ماژول](https://docs.seqera.io/nextflow/module)، جعبه‌ای رو اسم می‌بره که این ابزار رو داره. یه خط توی تنظیمات به نکست فلو اجازه استفاده از جعبه می‌ده. جعبه رو میاره، فایل‌هات رو داخلش می‌ذاره، قدم رو اجرا می‌کنه و می‌ره.

> **میرزا: سگت رو صدا می‌زنی و هیچی نمیاد. شاید اصلا سگ نداری!**
>
> ۱۲۷ عدد خیلی صادقیه: همه اتاق‌ها رو گشتم، چنین ابزاری نیست.

``` groovy
// modules/cowpy.nf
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

// nextflow.config
docker.enabled = false
```

این‌ها رو هم امتحان کن: `false` → `true`

``` groovy
// Or save this as nextflow.config, and leave out -with-docker
docker.enabled = true
```

``` nextflow
// Save as main.nf. Start Docker, then: nextflow run main.nf -with-docker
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
    words = channel.of('Hello from a box!').collectFile(name: 'words.txt', newLine: true)
    cowpy(words, 'turkey')
    cowpy.out.view { file -> file.text }
}
```

این یکی رو خودمون اجرا نکردیم، چون داکر می‌خواد.

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-command-not-found)

## بخش ۶. تنظیمات برای هر جا

گردش کار می‌مونه. جا عوض می‌شه.

[درس اصلی](https://training.nextflow.io/3.8.2/hello_nextflow/06_hello_config/)

## از لپ‌تاپ به کلاستر.

local رو به slurm عوض کن. حالا نکست فلو فایل‌های کار رو برای کلاستر می‌نویسه و می‌فرسته. ببین پنج سلام چطور فرق می‌کنن.

حافظه کافی بخواه، نه همه‌اش رو. یه بار با `-with-report` اجرا کن و ببین واقعا چقدر مصرف شده.

سه خط روی هر پروسس، کلاستر رو راضی نگه می‌داره: `cpus 4`، `memory '8 GB'` و `time '2h'`. عدد رو توی خود اسکریپت هم به کار ببر، `bwa mem -t ${task.cpus}`، وگرنه ابزار با یه هسته کار می‌کنه و تو پول چهار تا رو می‌دی. برای تنظیم چند قدم با هم، بهشون برچسب بزن و توی فایل تنظیمات بنویس `withLabel: heavy { memory = '32 GB' }`.

> **میرزا: «یه میز چهارنفره لطفا.» چهل‌نفره بخوای تا نصف شب منتظری.**
>
> دونفره بخوای، یکی روی زمین می‌شینه. یه آزمایش کوچیک می‌گه چند نفرین.

``` groovy
process {
    executor = 'local'
    cpus = 1
    memory = 1.GB

    withName: 'cowpy' {
        memory = 2.GB
    }
}
```

این‌ها رو هم امتحان کن: `local` → `slurm`

``` groovy
// nextflow.config for a cluster with Slurm. For your laptop, write 'local'
process {
    executor = 'slurm'
    queue = 'short'                 // ask your own cluster for its queue names
    cpus = 1
    memory = 1.GB
    time = 1.h

    withName: 'cowpy' {
        memory = 2.GB
    }
    withLabel: 'heavy' {            // for every process that says: label 'heavy'
        cpus = 4
        memory = 32.GB
    }
}

executor {
    queueSize = 50                  // at most 50 jobs in the queue at once
}
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-where-to-run)

## به هر جا یه اسم بده.

حالا کل انتخاب، یه کلمه‌ست. روش بزن و هر سه رو ببین.

> **میرزا: یه عینک مطالعه، یه عینک آفتابی. لب دریا که شیشه نو نمی‌تراشی.**
>
> یه کلمه، و همه چیز با اونجا جوره. ولی قبل از رانندگی طولانی ببین کدوم روی چشمته!

``` groovy
profiles {
    my_laptop {
        process.executor = 'local'
        docker.enabled = true
    }
    univ_hpc {
        process.executor = 'slurm'
        conda.enabled = true
        process.resourceLimits = [ memory: 750.GB, cpus: 200, time: 30.d ]
    }
    test {
        params.batch = 'test'
        params.character = 'tux'
    }
}

// nextflow run main.nf -profile my_laptop
```

این‌ها رو هم امتحان کن: `my_laptop` → `univ_hpc | test`

``` groovy
// nextflow.config, then: nextflow run main.nf -profile my_laptop,test
profiles {
    my_laptop {
        process.executor = 'local'
        docker.enabled = true
    }
    univ_hpc {
        process.executor = 'slurm'
        conda.enabled = true
        process.resourceLimits = [ memory: 750.GB, cpus: 200, time: 30.d ]
    }
    test {
        params.input = 'data/greetings.csv'
        params.batch = 'test'
        params.character = 'tux'
    }
}
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-profiles)

## حالا مال خودت

یه کار تکراری‌ات رو بردار و به یه قدم تبدیل کن.

## اسکریپت تو، داخل یه قدم.

اسکریپت [پایتون](https://www.python.org/) (Python) یا آر (R) خودت رو توی پوشه‌ای به اسم bin کنار main.nf بذار و قابل اجراش کن. بعد هر قدم می‌تونه با اسم صداش بزنه.

خط conda ابزارهای این قدم رو فراهم می‌کنه. نوت‌بوکت می‌تونه برای نگاه کردن و کشیدن شکل بمونه.

> **میرزا: چراغ نو رو اول روی میز روشن کن، بعد از سقف آویزونش کن.**
>
> اسکریپتی که تنها کار نکنه، توی پایپ‌لاین هم نمی‌کنه، فقط بالاتره و نردبون می‌خواد!

``` groovy
// modules/countCells.nf
process countCells {
    conda 'conda-forge::pandas=2.2'

    input:
    path table

    output:
    path "${table.baseName}-counts.csv"

    script:
    """
    count_cells.py ${table} > ${table.baseName}-counts.csv
    """
}

// bin/count_cells.py  (your own script)
#!/usr/bin/env python3
import sys, pandas as pd
print(pd.read_csv(sys.argv[1]).groupby('cell_type').size().to_csv())
```

این‌ها رو هم امتحان کن: `cell_type` → `sample`

``` bash
# The whole project: your script in bin, one module-like step, three small tables
mkdir -p count-cells/bin count-cells/data && cd count-cells
for i in 1 2 3; do
    printf 'cell,cell_type\nc1,T\nc2,B\nc3,T\n' > "data/mouse_$i.csv"
done

cat > bin/count_cells.py <<'EOF'
#!/usr/bin/env python3
import sys

import pandas as pd

table = pd.read_csv(sys.argv[1])
print(table.groupby("cell_type").size().rename("cells").to_csv(), end="")
EOF
chmod +x bin/count_cells.py

cat > main.nf <<'EOF'
params {
    input: String = 'data/*.csv'
}

process countCells {
    conda 'conda-forge::python=3.12 conda-forge::pandas=2.2.3'

    input:
    path table

    output:
    path "${table.baseName}-counts.csv"

    script:
    """
    count_cells.py ${table} > ${table.baseName}-counts.csv
    """
}

workflow {
    main:
    countCells(channel.fromPath(params.input))

    publish:
    counts = countCells.out
}

output {
    counts {
        path 'counts'
        mode 'copy'
    }
}
EOF

nextflow run main.nf -with-conda   # Nextflow builds the room from the conda line
head results/counts/*
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `main.nf` [gloomy_kirch] - revision: 1db103dd2f
Creating env using conda: conda-forge::python=3.12 conda-forge::pandas=2.2.3 [cache ~/nextflow-build/count-cells/work/conda/env-72cdd7b3e224c3ab8ed44cf72cfde1ef]
[5f/b20162] Submitted process > countCells (2)
[33/74eaea] Submitted process > countCells (1)
[ba/75a7d6] Submitted process > countCells (3)

Outputs:

  ~/nextflow-build/count-cells/results

  counts:
    - counts/mouse_1-counts.csv
    - counts/mouse_2-counts.csv
    - counts/mouse_3-counts.csv
==> results/counts/mouse_1-counts.csv <==
cell_type,cells
B,1
T,2

==> results/counts/mouse_2-counts.csv <==
cell_type,cells
B,1
T,2

==> results/counts/mouse_3-counts.csv <==
cell_type,cells
B,1
T,2
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-your-script)

## با یه دستیار کدنویس کنارت

اگه از دستیار استفاده می‌کنی، اول [مهارت‌های نکست فلو رو به اون بده](https://arashabadi.github.io/patoq/fa/nextflow-intro.html#skills). بعد چیزهای کوچیک بخواه، یکی‌یکی:

``` text
Turn count_cells.py into one Nextflow module.
Input: a CSV file. Output: a CSV of counts.
Give it a conda line, a small test, and nothing else.
Run the test and show me the result before you go on.
```

چیزی رو که نوشته بخون. روی سه نمونه‌ای که خوب می‌شناسی اجراش کن. توی [گیت](https://git-scm.com/book/en/v2) (Git) ثبتش کن. بعد قدم بعدی رو بخواه.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **بذار صافی هر چی بالای ۵ هست نگه داره.**

  ``` default
  - n > 10
  + n > 5
  ```

  موش ۲ هم با عدد ۷ حالا رد می‌شه.

  صافی تعیین می‌کنه کدوم نمونه‌ها رو دیگه هیچ‌وقت نبینی. دست‌کم یه بار چیزهایی رو که دور می‌ریزه چاپ کن.

- **ابزار داخل قدم دوم رو عوض کن: rev خط رو برعکس می‌نویسه.**

  ``` default
  - tr '[a-z]' '[A-Z]'
  + rev
  ```

  «olleH» بیرون میاد. قدم اول و راه بینشون عوض نشدن.

  چون هر قدم شکل ثابتی داره، می‌تونی یه ابزار رو عوض کنی و بقیه رو نگه داری. همین باعث می‌شه یه گردش کار سال‌ها زنده بمونه.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`3-nextflow-build/code/`](https://github.com/arashabadi/patoq/tree/main/book/3-nextflow/3-nextflow-build/code) هستن. محیطش رو با `tools/envs/nextflow.yml` بساز. با این نسخه‌ها اجراشون کردیم: Bash 3.2، Conda 25.11، Nextflow 26.10.9، Java 17.

## خودت امتحان کن

گردش کاری با دو قدم بنویس. اولی خط‌های هر فایل متنی یه پوشه رو می‌شماره. دومی همه عددها رو توی یه جدول می‌ذاره.

بعد یه فایل دیگه اضافه کن و با `-resume` اجراش کن. اگه فقط یه شمارش تازه انجام شد، موضوع رو گرفتی.

## این درس از کجا اومده

ترتیب درس‌ها و مثال سلام از [اجرای نکست فلو (Nextflow Run)](https://training.nextflow.io/3.8.2/nextflow_run/) و [سلام نکست فلو (Hello Nextflow)](https://training.nextflow.io/3.8.2/hello_nextflow/) نسخه 3.8.2 از جامعه نکست فلو اومده. ما اون‌ها رو کوتاه کردیم، به زبان خودمون نوشتیم، به فارسی برگردوندیم و تعاملی کردیم. نکست فلو و سکویرا (Seqera) این نسخه رو بررسی یا تایید نکردن.

این چهار صفحه نکست فلو با مجوز [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) منتشر می‌شن، همون مجوز نسخه اصلی. می‌تونی اون‌ها رو برای کار غیرتجاری به اشتراک بذاری و تغییر بدی، به شرط ذکر منبع و همین مجوز. بقیه کتاب مجوز خودش رو داره.
