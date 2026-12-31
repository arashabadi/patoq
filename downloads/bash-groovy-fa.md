---
title: "بش و گرووی رو بخون"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/bash-groovy.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/bash-groovy.html>

# چرا دو جور علامت دلار داریم؟

پایتون و R حساب می‌کنن. بش ابزارهای بزرگ رو راه می‌اندازه و فایل‌ها رو جابه‌جا می‌کنه، و گرووی زبانیه که نکست فلو باهاش نوشته می‌شه. هوش مصنوعی این دو تا رو توی یه فایل قاطی می‌کنه و بیشتر اشتباه‌های عجیب همون‌جان. اگه پنجره سیاه برات تازه‌ست، از [ترمینال](https://arashabadi.github.io/patoq/fa/terminal.html) شروع کن.

## یه کلمه، یا دو تا؟

توی بش `sample="mouse 1"` اسم می‌ذاره، بدون فاصله دور `=`. دلار مقدار رو می‌خواد: `$sample`. بعد بش خط رو سر هر فاصله می‌بره. پس `ls $sample.txt` دنبال دو تا فایل می‌گرده، `mouse` و `1.txt`، که هیچ‌کس نساخته.

نقل قول دوتایی کنار هم نگهش می‌داره: `"$sample.txt"`. نقل قول تکی جلوتر می‌ره: هیچی داخلش عوض نمی‌شه، پس `'$sample'` همون دلار و کلمه می‌مونه.

> **میرزا: «نمک و فلفل ساب رو بیار.» یه چیزه یا دو تا؟**
>
> آدم حدس می‌زنه. بش هیچ‌وقت حدس نمی‌زنه: سر هر فاصله می‌بره. نقل قول یه کیسه دور کلمه‌هاست. هر چی توی یه کیسه باشه، یه چیزه.

سه تا شکل کوتاه تقریبا توی هر اسکریپتی هست. `${name%_R1.fastq.gz}` یه ته رو می‌بره. `${name/_R1/_R2}` یه تکه رو با یکی دیگه عوض می‌کنه. `$(command)` یه دستور رو اجرا می‌کنه و جوابش رو همون‌جا می‌ذاره. هر اسکریپتی رو توی [ShellCheck](https://www.shellcheck.net/) بچسبون، نقل قول‌های جاافتاده رو نشونت می‌ده.

<img src="figures/sh-words-fa.svg" style="width:62.0%" alt="یه کلمه، یا دو تا؟" />

``` bash
cd "$(mktemp -d)"
sample="mouse 1"                    # no space around the = sign
touch "$sample.txt"                 # one file, with a space in its name

echo "with quotes:    $(ls "$sample.txt" | wc -l | tr -d ' ') file"
echo "without quotes: $(ls $sample.txt 2>&1 | grep -c 'No such file') files that nobody made"

echo '$sample' "$sample"            # single quotes: letter by letter. Double quotes: the value
name=mouse_1_R1.fastq.gz
echo "${name%_R1.fastq.gz}"         # cut this ending off
echo "${name/_R1/_R2}"              # change one part for another
echo "$(date +%Y | wc -c | tr -d ' ') signs"     # $( ) runs a command and takes its answer
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
with quotes:    1 file
without quotes: 2 files that nobody made
$sample mouse 1
mouse_1
mouse_1_R2.fastq.gz
5 signs
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-one-word-or-two)

## اسکریپتی که به‌موقع می‌ایسته.

بش یه عادت بد داره: وقتی یه دستور خراب می‌شه، می‌ره سراغ بعدی. `set -euo pipefail` اول فایل این رو عوض می‌کنه. `-e` سر خطا می‌ایسته، `-u` سر اسمی که کسی نذاشته، و `pipefail` خطای وسط لوله رو هم می‌بینه.

بدون اون، اسکریپت ما خط‌های فایلی رو شمرد که وجود نداره، چاپ کرد ۰ و رفت جلو. صفری که شبیه نتیجه‌ست.

> **میرزا: کارگری آجر پیدا نمی‌کنه و باز هم دیواری رو که نیست رنگ می‌زنه.**
>
> عصر هم گزارش می‌ده: تموم شد. با set -euo pipefail سر اولین آجری که نیست بهت زنگ می‌زنه.

`$1` اولین کلمه بعد از اسم اسکریپته، `${2:-1}` دومی یا اگه نبود ۱. داخل `[ ]` یه سوال هست: `-s` می‌پرسه فایل چیزی توش داره، `-f` می‌پرسه اصلا هست. هر برنامه با یه عدد تموم می‌شه: ۰ یعنی خوب، هر چیز دیگه یعنی دردسر. `&&` بعد از ۰ می‌ره جلو و `||` بعد از دردسر. پس `|| true` ته یه خط یعنی: نمی‌خوام چیزی درباره‌اش بشنوم. بپرس چرا.

<img src="figures/sh-careful-fa.svg" style="width:62.0%" alt="اسکریپتی که به‌موقع می‌ایسته" />

``` bash
cd "$(mktemp -d)"
cat > count.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail                   # stop at an error, at an unknown name, and inside a pipe
file=${1:?give me a FASTQ file}     # the first word after the name of the script
least=${2:-1}                       # the second one, or 1

if [ ! -s "$file" ]; then           # -s: it exists and is not empty
    echo "nothing in $file" >&2     # complaints take the second road
    exit 1
fi
reads=$(( $(wc -l < "$file") / 4 ))
[ "$reads" -ge "$least" ] && echo "$file: $reads reads"
EOF
printf '@r1\nACGT\n+\nIIII\n' > good.fastq
touch empty.fastq

bash count.sh good.fastq
bash count.sh empty.fastq 2>&1 || echo "it stopped with number $?"
bash count.sh 2>&1 || echo "it stopped with number $?"

echo "--- the same mistake with and without care"
bash -c 'cat no_such_file 2>/dev/null | wc -l; echo "goes on, number $?"'
bash -c 'set -euo pipefail; cat no_such_file 2>/dev/null | wc -l; echo "goes on"' || echo "stopped, number $?"
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
good.fastq: 1 reads
nothing in empty.fastq
it stopped with number 1
count.sh: line 3: 1: give me a FASTQ file
it stopped with number 1
--- the same mistake with and without care
0
goes on, number 0
0
stopped, number 1
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-a-careful-script)

## همون کار برای همه نمونه‌ها.

این حلقه توی هزاران اسکریپته. ستاره همه فایل‌هایی رو پیدا می‌کنه که آخرشون `_R1.fastq.gz` هست. اسم نمونه همونه که بعد از بریدن ته می‌مونه و اسم فایل دوم از روی اون ساخته می‌شه.

> **میرزا: قبل از اومدن عروس، یکی مسیر رو یه بار با صندلی توی بغلش تمرین می‌کنه!**
>
> echo همون صندلیه. کل مسیر امتحان می‌شه و کسی از پله نمیفته.

موش ۲ جفت نداره. حلقه با دقت این رو می‌گه و می‌ره سراغ بعدی. حلقه بی‌دقت ابزار رو با فایلی راه می‌اندازه که وجود نداره.

قبل از اجرای حلقه‌ای که هوش مصنوعی نوشته، جلوی دستور اصلی `echo` بذار. اون‌وقت فقط چاپ می‌کنه چی کار می‌خواد بکنه. دو تا از خط‌ها رو بخون و بعد `echo` رو بردار. هر وقت `rm` دیدی، همیشه همین کار رو بکن.

<img src="figures/sh-loop-fa.svg" style="width:62.0%" alt="همون کار برای همه نمونه‌ها" />

``` bash
cd "$(mktemp -d)"
touch mouse_1_R1.fastq.gz mouse_1_R2.fastq.gz mouse_2_R1.fastq.gz

for r1 in *_R1.fastq.gz; do
    sample=${r1%_R1.fastq.gz}
    r2=${sample}_R2.fastq.gz
    if [ ! -f "$r2" ]; then
        echo "$sample: no partner, left out" >&2
        continue                                    # go on with the next one
    fi
    # echo first: it shows the command and does not run it
    echo bwa mem -t 4 genome.fa "$r1" "$r2" "|" samtools sort -o "$sample.bam" -
done
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
bwa mem -t 4 genome.fa mouse_1_R1.fastq.gz mouse_1_R2.fastq.gz | samtools sort -o mouse_1.bam -
mouse_2: no partner, left out
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-a-loop-over-samples)

## آکولادی که یه دستور پخت کوچیک توشه.

گرووی تازه به نظر میاد ولی بیشترش آشناست. `def` اسم می‌ذاره. `['CD3E', 'LYZ']` یه فهرسته و از صفر می‌شمره. `[id: 'mouse_1', paired: true]` یه map هست، همون دیکشنری پایتون، و `sample.id` ازش می‌پرسه.

چیز تازه‌اش closure هست: `{ gene -> gene.toLowerCase() }`. یه دستور پخت کوچیک توی آکولاد. چیزی که می‌ره تو قبل از فلشه و چیزی که درمیاد بعدش. `.collect { … }` روی هرکدوم انجامش می‌ده و `.findAll { … }` اونایی رو نگه می‌داره که می‌گن بله.

> **میرزا: «هر چی بدی دستم، پوستش رو می‌کنم.» یه قول کوچیک. یه سیب‌زمینی بدی یا صد تا.**
>
> سمت چپ فلش: چیزی که می‌گیرم. سمت راستش: چیزی که پس می‌دم.

دو تا شکل کوتاه: `a ? b : c` یعنی «اگه a، پس b، وگرنه c» و `a ?: b` یعنی «a، وگرنه b». مواظب دومی باش: برای گرووی صفر و متن خالی هم یعنی نه. پس `reads ?: 'unknown'` نمونه‌ای رو که ۰ خوانش داره می‌کنه نامعلوم.

توی فایل نکست فلو، closure رو بعد از `.map`، `.filter` و `.branch` می‌بینی. روی چیزی کار می‌کنن که توی [کانال](https://arashabadi.github.io/patoq/fa/nextflow-intro.html#a-channel) جریان داره.

<img src="figures/nf-braces-fa.svg" style="width:62.0%" alt="یه دستور پخت توی آکولاد" />

``` nextflow
// Groovy, the language under Nextflow. Braces hold a small recipe, the arrow says what goes in
workflow {
    def genes = ['CD3E', 'MS4A1', 'LYZ']
    println genes[0] + ' and ' + genes.size() + ' genes'

    println genes.collect { gene -> gene.toLowerCase() }         // do it to each one
    println genes.findAll { gene -> gene.length() > 3 }          // keep those that answer yes

    def sample = [id: 'mouse_1', paired: true]                   // a map: names and values
    println sample.id + ', paired: ' + sample.paired
    println(sample + [group: 'treated'])                         // a new map, with one thing more

    def reads = 0
    println reads ?: 'zero counts as no'                         // ?: means "or else"
    println sample.paired ? 'two files' : 'one file'             // question ? yes : no
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `a-small-recipe-in-braces.nf` [romantic_shaw] - revision: 743a4d05ff
CD3E and 3 genes
[cd3e, ms4a1, lyz]
[CD3E, MS4A1]
mouse_1, paired: true
[id:mouse_1, paired:true, group:treated]
zero counts as no
two files
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-a-small-recipe-in-braces)

## این دلار مال کیه؟

بین سه تا نقل قول یه process توی نکست فلو، یه اسکریپت بش هست. ولی اول نکست فلو می‌خوندش و اسم‌های خودش رو پر می‌کنه. `${sample}` مال نکست فلوئه: قبل از شروع بش جاش پر می‌شه. `\${part}` یه بک‌اسلش داره. می‌گه «مال تو نیست» و نکست فلو برای بش نگهش می‌داره.

> **میرزا: نامه‌ای رو از طریق منشی می‌فرستی. هر جای خالی رو که بتونه پر می‌کنه.**
>
> اگه یه جای خالی مال گیرنده نامه‌ست، روش بنویس «این رو خالی بذار». بک‌اسلش همون یادداشته.

بک‌اسلش رو یادت بره، نکست فلو می‌ایسته و می‌گه `part is not defined`. این حالت خوبشه. اگه هر دو زبان اون اسم رو بشناسن، کسی غر نمی‌زنه و مقدار اشتباه می‌گیری.

برای دیدن اینکه بش واقعا چی گرفته، `.command.sh` رو توی [پوشه همون کار](https://arashabadi.github.io/patoq/fa/nextflow-build.html) باز کن. اونجا همه جاهای خالی پر شدن. وقتی یه process خراب می‌شه، بهترین جا برای نگاه کردنه.

<img src="figures/nf-dollar-fa.svg" style="width:62.0%" alt="این دلار مال کیه؟" />

``` nextflow
// One file, two languages. Who fills the gap, and when?
process countReads {
    input:
    val sample

    output:
    stdout

    script:
    """
    for part in 1 2; do
        echo "${sample} part \${part}"
    done
    """
}

workflow {
    countReads(channel.of('mouse_1'))
    countReads.out.view { text -> text.trim() }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `two-kinds-of-dollar.nf` [mighty_mestorf] - revision: c0b41f4a3f
[1a/7e7756] Submitted process > countReads (1)
mouse_1 part 1
mouse_1 part 2
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-two-kinds-of-dollar)

## چیزی رو که هوش مصنوعی نوشته درست کن.

یه process رو از بیرون به داخل بخون. `input:` می‌گه چی می‌ره تو، `output:` چی درمیاد و `script:` چطوری. توی نسخه اول هر نمونه فایلی به اسم `counts.txt` می‌نوشت. با یه نمونه کار می‌کرد. با دو تا، نکست فلو سر قدم بعدی ایستاد: `input file name collision`.

> **میرزا: همه برای مهمونی قابلمه میارن و روی همه نوشته «غذا»!**
>
> با یه مهمون مشکلی نیست. با دو تا، یکی سوپ اشتباهی می‌خوره. اسم رو روی درش بنویس.

تعمیرش یه تغییر کوچیک توی دو جاست: اسم نمونه می‌ره توی output و توی script. این دو باید حرف به حرف یکی باشن. یه map کوچیک به اسم `meta` همراه هر فایل سفر می‌کنه و یادشه مال کیه. پایپ‌لاین‌های [nf-core](https://nf-co.re/docs/) هم همین کار رو می‌کنن.

پس پایپ‌لاینی رو که هوش مصنوعی ساخته با دو تا نمونه امتحان کن، هیچ‌وقت با یکی.

<img src="figures/nf-repair-fa.svg" style="width:62.0%" alt="یه process رو درست کن" />

``` nextflow
// An agent wrote countGenes. The first version called every output "counts.txt"
process countGenes {
    tag "${meta.id}"                                  // the name you see on the screen

    input:
    tuple val(meta), val(genes)

    output:
    tuple val(meta), path("${meta.id}.counts.txt")    // now each file carries the name of its sample

    script:
    """
    echo "${genes.size()}" > ${meta.id}.counts.txt
    """
}

process oneTable {
    input:
    path files

    output:
    stdout

    script:
    """
    for f in *.counts.txt; do echo "\$f \$(cat \$f)"; done
    """
}

workflow {
    samples = channel.of(
        [[id: 'mouse_1'], ['CD3E', 'LYZ']],
        [[id: 'mouse_2'], ['CD3E', 'LYZ', 'NKG7']]
    )
    countGenes(samples)
    oneTable(countGenes.out.map { meta, file -> file }.collect())
    oneTable.out.view { text -> text.trim() }
}
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `repair-a-process.nf` [romantic_mcnulty] - revision: 1983ac52bb
[09/b6485d] Submitted process > countGenes (mouse_1)
[aa/e0e847] Submitted process > countGenes (mouse_2)
[5d/5e094b] Submitted process > oneTable
mouse_1.counts.txt 2
mouse_2.counts.txt 3
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-repair-a-process)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **توی خط آخر pipefail رو بردار: فقط set -eu.**

  ``` default
  - bash -c 'set -euo pipefail; cat
  + bash -c 'set -eu; cat
  ```

  چاپ می‌کنه ۰ و می‌ره جلو، با اینکه فایل وجود نداره.

  لوله فقط از آخرین برنامه‌اش خبر می‌ده. هوش مصنوعی خیلی وقت‌ها فقط set -e می‌نویسه و اون، خرابی قدم اول رو نمی‌بینه.

- **قبل از قدم آخر .collect() رو بردار.**

  ``` default
  - file -> file }.collect())
  + file -> file })
  ```

  oneTable حالا دو بار اجرا می‌شه، برای هر فایل یه بار، نه یه بار برای هر دو.

  هیچی قرمز نیست، ولی یه خلاصه شده چند تا خلاصه کوچیک. بشمار هر قدم چند بار اجرا شده: باید با فکر تو بخونه.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`7-bash-groovy/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/7-bash-groovy/code) هستن. محیطش رو با `tools/envs/nextflow.yml` بساز. با این نسخه‌ها اجراشون کردیم: Bash 3.2، Nextflow 26.10.9، Java 17.

## این کدوم زبانه؟

|  | نشونه‌ها | قیافه‌اش |
|----|----|----|
| Python | `def f(x):`, `import`, `None` | دو نقطه، و فاصله اول خط |
| R | `<-`, `library()`, `$`, `~` | فلش، و دلار وسط اسم |
| Bash | `$name`, `fi`, `done` | دلار اول اسم، بسته شدن با یه کلمه |
| Groovy | `{ x -> … }`, `def`, `[id: 1]` | آکولاد با یه فلش |
| Nextflow | `process`, `workflow`, `channel` | بیرونش گرووی، بین سه تا نقل قول بش |

حالا یکی از اسکریپت‌هایی رو که هوش مصنوعی بهت داده باز کن و یه خط پیدا کن که نمی‌فهمی. ازش بپرس: «این خط چی کار می‌کنه، چی می‌ره تو، چی درمیاد و اگه برش دارم چی می‌شه؟» بعد برش دار و ببین.

## منبع رو بخون

- [The Missing Semester: Shell tools and scripting](https://missing.csail.mit.edu/2020/shell-tools/)

  MIT

  یه جلسه، با هر چیزی که یه آدم اهل کار از بش لازم داره.

- [ShellCheck](https://www.shellcheck.net/)

  ShellCheck

  اسکریپت رو بچسبون و اشتباه‌هاش رو با توضیح ببین.

- [Closures](https://groovy-lang.org/closures.html)

  Apache Groovy documentation

  بلند و دقیق. دو بخش اولش کافیه.

- [Nextflow scripts](https://docs.seqera.io/nextflow/script)

  Nextflow documentation

  اینکه نکست فلو چی رو از گرووی گرفته و چی رو به سبک خودش انجام می‌ده.
