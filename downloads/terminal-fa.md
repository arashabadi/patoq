---
title: "خط فرمان"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/terminal.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/terminal.html>

# توی این دوره کی برای کامپیوتر تایپ می‌کنه؟

چون کلیک یه بار کار می‌کنه، ولی یه جمله روی هزار تا فایل. صفحه این درس یه نمونه امنه. هر چی خواستی بنویس، هیچی خراب نمی‌شه.

## من کجام؟

ترمینال یه پنجره برای نوشتنه. برنامه‌ای که حرفت رو می‌خونه شل (shell) اسم داره، معمولا بش (Bash) یا زی‌شل (Zsh). شل همیشه توی یه پوشه وایساده و `pwd` می‌گه کجاست.

مسیر (path) یعنی آدرس. اگه با `/` شروع بشه کامله، مثل آدرس پستی. اگه نه، از جایی که وایسادی حساب می‌شه، مثل «دو تا در اون‌ورتر». `~` خونه توئه، `.` یعنی همین‌جا و `..` یعنی یه پوشه بالاتر. بیشتر خطاهای اول کار، فرمان درست توی جای اشتباهه.

> **میرزا: «سر نونوایی بپیچ چپ» وقتی به درد می‌خوره که بدونی کجا وایسادی.**
>
> دستور هم همین‌طوره. همون کلمه‌ها توی یه پوشه دیگه، می‌برنت جلوی یه در دیگه. پس اول pwd.

``` bash
pwd
ls
cd data
ls -l
cd ..
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

pwd                 # where am I?
ls                  # what is here?
ls -l data          # sizes and rights
cd data && pwd      # walk in
cd .. && pwd        # one folder up
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
/tmp/tmp.7dwzb1RSqY
data
notes.txt
samples.csv
total 12
-rw-r--r-- 1 mirza staff 62 Dec 27 19:16 mouse_1.fastq
-rw-r--r-- 1 mirza staff 62 Dec 27 19:16 mouse_2.fastq
-rw-r--r-- 1 mirza staff 62 Dec 27 19:16 mouse_3.fastq
/tmp/tmp.7dwzb1RSqY/data
/tmp/tmp.7dwzb1RSqY
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-where-am-i)

## یه نگاه بنداز، نه به همه‌ش.

هر فرمان سه بخش داره: اسم، گزینه‌هایی که با خط تیره شروع می‌شن، و چیزی که روش کار می‌کنه. اینجا `head -4` چهار خط اول یه [فایل FASTQ](https://doi.org/10.1093/nar/gkp1137) رو نشون می‌ده.

این چهار خط یه خوانشه: اسمش بعد از `@`، حرف‌ها، یه خط با `+`، و برای هر حرف یه نشونه کیفیت. نشونه در واقع یه عدده: جاش رو توی جدول ASCII پیدا کن و ۳۳ تا ازش کم کن. `I` یعنی ۴۰، یه اشتباه توی ۱۰ هزار تا. `#` یعنی ۲، تقریبا حدس. برای شمردن خوانش‌ها، تعداد خط‌ها رو تقسیم بر چهار کن. `@` رو نشمر، چون خط کیفیت هم ممکنه با همون شروع بشه.

> **میرزا: برای اینکه بفهمی سوپ نمک می‌خواد یه قاشق می‌چشی، نه کل قابلمه رو!**
>
> head همون قاشقه. فایلت یه میلیارد خط داره؟ چهار خطش هم می‌گه چیه.

``` bash
head -4 data/mouse_1.fastq
tail -4 data/mouse_1.fastq
wc -l data/*.fastq
cat samples.csv
```

**از نشونه کیفیت تا احتمال خطا**

``` math
P = 10^{-\frac{Q}{10}}
```

هر ده امتیاز کیفیت، اشتباه رو ده برابر کمیاب‌تر می‌کنه.

- $`Q`$: کیفیت یه حرف: جای نشونه‌اش توی جدول ASCII منهای ۳۳. مثلا I می‌شه ۴۰.
- $`\frac{Q}{10}`$: ده‌تایی‌ها رو می‌شمره: ۴۰ یعنی چهار تا ده، پس چهار تا صفر.
- $`-\frac{Q}{10}`$: منفی، برعکسش می‌کنه. ده به توان منفی چهار یعنی یکی از ۱۰ هزار، نه خود ۱۰ هزار.
- $`P`$: احتمال اینکه این حرف اشتباه خونده شده باشه.

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

head -4 data/mouse_1.fastq        # the first read
tail -4 data/mouse_1.fastq        # the last one

# Four lines are one read
lines=$(wc -l < data/mouse_1.fastq)
echo "$((lines / 4)) reads"

# What does the quality sign I mean? Its place in the ASCII table minus 33
echo "I is Q$(( $(printf '%d' "'I") - 33 ))"
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
@read1
GCTATAAAGG
+
IIIIIIIIII
@read2
ACGTACGTAC
+
IIIIIIII##
2 reads
I is Q40
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-look-inside)

## خط‌های مهم رو پیدا کن.

`grep` هر خطی رو که یه الگو داره چاپ می‌کنه. با `-c` می‌شمرتشون، با `-v` بقیه خط‌ها رو می‌ده، با `-i` به بزرگی و کوچیکی حرف کاری نداره و با `-n` شماره خط رو هم می‌گه.

الگو می‌تونه بیشتر از یه کلمه بگه: `^` یعنی اول خط، `$` یعنی آخرش و نقطه یعنی هر نشونه‌ای. پس `grep -c '^>' genes.fasta` تعداد توالی‌های یه فایل FASTA رو می‌شمره. علامت نقل قول رو فراموش نکن. بدون اون، شل `>` رو «توی این فایل بنویس» می‌خونه و فایلت خالی می‌شه.

> **میرزا: دنبال یه اسم توی لیست کلاس می‌گردی و انگشتت رو می‌کشی پایین.**
>
> grep یه انگشت خیلی سریعه. با -c فقط می‌گه به چند تا خورد.

``` bash
grep treated samples.csv
grep -c TATAAA data/mouse_1.fastq
grep -v treated samples.csv
grep -n late notes.txt
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

grep treated samples.csv            # every line with this word
grep -c treated samples.csv         # how many
grep -v treated samples.csv         # all the others
grep -n late notes.txt              # with the line number

printf '>gene_1\nATGGCC\n>gene_2\nATGTTT\n' > genes.fasta
grep -c '^>' genes.fasta            # sequences in a FASTA file. Keep the quotes!
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
mouse_1,treated,12
mouse_3,treated,15
2
sample,group,count
mouse_2,control,7
2:Mouse 2 came late.
2
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-find-lines)

## ابزارهای کوچیک رو با لوله وصل کن.

نشونه `|` خروجی یه ابزار رو می‌فرسته توی بعدی. توی هر گروه چند تا موش داریم؟ ستون دوم رو بردار، مرتبش کن و همسایه‌های یکسان رو بشمر. تعداد خط‌ها رو توی هر ایستگاه ببین.

داده از لوله رد می‌شه و جایی انبار نمی‌شه، پس روی فایل ۵۰ گیگی هم با حافظه کم کار می‌کنه. `sort` لازمه، چون `uniq` هر خط رو فقط با خط قبلیش مقایسه می‌کنه. برای جدولی که با تب جدا شده `cut -f2` کافیه. وقتی خواستی روی ستون‌ها حساب کنی، سراغ `awk` برو، یا پایتون و آر.

> **میرزا: یه تسمه نقاله: یکی می‌شوره، بعدی پوست می‌کنه، بعدی خرد می‌کنه. کسی سطل پر رو این‌ور اون‌ور نمی‌بره.**
>
> هر ابزار یه کار کوچیک می‌کنه و فوری می‌ده نفر بعد. برای همین فایل گنده هم ازش رد می‌شه.

``` bash
cut -d, -f2 samples.csv | sort | uniq -c
cut -d, -f2 samples.csv
cut -d, -f2 samples.csv | uniq -c
grep -v sample samples.csv | cut -d, -f2 | sort | uniq -c
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# How many mice are in each group? Leave out the header, take column 2, sort, count
tail -n +2 samples.csv | cut -d, -f2 | sort | uniq -c

# Without sort, uniq only sees neighbours
tail -n +2 samples.csv | cut -d, -f2 | uniq -c
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
      1 control
      2 treated
      1 treated
      1 control
      1 treated
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-join-tools)

## جواب رو توی فایل نگه دار.

یه پیکان `>` خروجی رو توی فایل می‌نویسه. دو تا پیکان `>>` به آخرش اضافه می‌کنه. هر دو رو امتحان کن و ببین دکمه آخر چی کار می‌کنه.

یه پیکان اول فایل رو خالی می‌کنه و اجازه هم نمی‌گیره. هیچ‌وقت توی همون فایلی که داری می‌خونی ننویس: `sort a.txt > a.txt` یه فایل خالی بهت می‌ده. پیام‌های خطا از یه راه دیگه میان؛ با `2> errors.txt` بگیرشون. چون نتیجه و شکایت از هم جدان، جدول عددت آخرش به «warning» ختم نمی‌شه.

> **میرزا: یه فلش، تخته رو پاک می‌کنه و می‌نویسه. دو تا فلش، زیر قبلی‌ها می‌نویسه.**
>
> یکی یه ساعت روی اون تخته نوشته؟ پس فلش‌هات رو دو بار بشمر!

``` bash
grep treated samples.csv > treated.csv
cat treated.csv
echo done >> treated.csv
echo oops > treated.csv
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

grep treated samples.csv > treated.csv      # one arrow: a new file, the old text is lost
echo "checked" >> treated.csv               # two arrows: add at the end
cat treated.csv

# Errors take another road. 2> sends them to their own file
ls no_such_file.txt > list.txt 2> errors.txt || true
cat errors.txt
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
mouse_1,treated,12
mouse_3,treated,15
checked
ls: cannot access 'no_such_file.txt': No such file or directory
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-keep-the-answer)

## یه جمله برای کلی فایل.

ستاره توی `data/*.fastq` یعنی «هر چیزی». حلقه فایل‌ها رو یکی‌یکی برمی‌داره، اسمش رو می‌ذاره توی `f` و هر چی بین `do` و `done` باشه رو اجرا می‌کنه.

اول تمرین کن: قبل از فرمان خطرناک `echo` بذار و بخون قراره چی کار کنه. `"$f"` رو با علامت نقل قول بنویس، وگرنه اسمی که فاصله داره دو تا اسم حساب می‌شه. از اون بهتر، توی اسم فایل اصلا فاصله نذار. حلقه فایل‌ها رو یکی بعد از دیگری انجام می‌ده. وقتی صدها نمونه و چند قدم داری، وقت [نکست فلو](https://arashabadi.github.io/patoq/fa/nextflow-intro.html) رسیده.

> **میرزا: صد تا کارت عروسی داری. متنش یکیه، فقط اسم عوض می‌شه.**
>
> حلقه همه رو می‌نویسه. ولی قبل از چسب زدن صد تا پاکت، دو تاش رو بخون!

``` bash
for f in data/*.fastq; do echo $f; grep -c TATAAA $f; done
ls data/*.fastq
for f in data/*.fastq; do echo gzip $f; done
for f in data/*.fastq; do gzip $f; done
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# First a rehearsal: echo prints the command and does nothing
for f in data/*.fastq; do
    echo gzip "$f"
done

# Then for real: one line for each file
for f in data/*.fastq; do
    name=$(basename "$f" .fastq)
    reads=$(( $(wc -l < "$f") / 4 ))
    echo "$name,$reads"
done > reads.csv
cat reads.csv
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
gzip data/mouse_1.fastq
gzip data/mouse_2.fastq
gzip data/mouse_3.fastq
mouse_1,2
mouse_2,2
mouse_3,2
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-many-files)

## کپی، جابه‌جا، پاک. آروم.

`mkdir` پوشه می‌سازه، `cp` کپی می‌کنه، `mv` جابه‌جا می‌کنه یا اسم رو عوض می‌کنه و `rm` پاک می‌کنه. `&&` یعنی دومی رو فقط وقتی انجام بده که اولی درست تموم شد.

`rm` نه سطل زباله داره نه برگشت. `rm -r` کل یه پوشه رو با هر چی توشه می‌بره. قبل از اینکه با ستاره به کارش ببری، همون کلمه‌ها رو با `ls` اجرا کن و نگاه کن. داده خام رو توی پوشه خودش نگه دار و اجازه نوشتن رو ازش بگیر: `chmod a-w data/*`. اون‌وقت یه شب خستگی نمی‌تونه یک سال توالی‌یابی رو نابود کنه.

> **میرزا: rm سطل آشغال نیست، یه بز خیلی گرسنه‌ست!**
>
> چیزی که خورد دیگه برنمی‌گرده. اول با ls نگاه کن چی جلوش می‌ذاری، بعد rm.

``` bash
mkdir -p results && cp samples.csv results/
mv notes.txt results/
rm results/samples.csv
rm results
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

mkdir -p results
cp samples.csv results/             # a copy, the old one stays
mv notes.txt results/notes_2026.txt # move and rename
ls results

rm -i results/samples.csv < <(echo y)   # -i asks first. There is no bin
rmdir results 2> /dev/null || echo "the folder is not empty, so it stays"
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
notes_2026.txt
samples.csv
rm: remove regular file 'results/samples.csv'? the folder is not empty, so it stays
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-move-and-remove)

## فایل بزرگ رو فشرده نگه دار.

داده توالی‌یابی با پسوند `.fastq.gz` می‌رسه. متن فشرده چند برابر کوچیک‌تره و بیشتر ابزارها همین‌جوری می‌خوننش.

برای دیدن توش، توی لوله بازش کن: `zcat file.gz | head`. روی مک بنویس `gzcat`، یا `gunzip -c` که همه‌جا کار می‌کنه. بعد از یه دانلود بزرگ، اثر انگشت فایل رو با `md5sum` (روی مک `md5`) حساب کن و با چیزی که آزمایشگاه فرستاده مقایسه کن. حتی اگه یه حرفش فرق داشت، دوباره دانلود کن. فایل نصفه خیلی وقت‌ها کاملا عادی به نظر میاد.

> **میرزا: لباس زمستونی رو توی کیسه وکیوم نگه می‌داری و از روی پلاستیک نگاهش می‌کنی.**
>
> zcat همون نگاهه. برای دیدن یه جوراب کل کمد رو باز نمی‌کنن.

``` bash
gzip data/mouse_1.fastq
cat data/mouse_1.fastq.gz
zcat data/mouse_1.fastq.gz | head -4
zcat data/mouse_1.fastq.gz | wc -l
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

gzip data/mouse_1.fastq
ls data

# Unpack into the pipe, not on the disk
gzip -dc data/mouse_1.fastq.gz | head -4
echo "$(( $(gzip -dc data/mouse_1.fastq.gz | wc -l) / 4 )) reads"
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
mouse_1.fastq.gz
mouse_2.fastq
mouse_3.fastq
@read1
GCTATAAAGG
+
IIIIIIIIII
2 reads
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-packed-files)

## فرمان خودت رو بساز.

اسکریپت یه فایل متنیه که توی هر خطش یه فرمانه. فقط وقتی اجرا می‌شه که با `chmod +x` بهش اجازه بدی. چرا `./`؟ چون شل توی پوشه‌ای که وایسادی دنبال فرمان نمی‌گرده، مگه خودت بگی.

هر اسکریپت رو با دو خط شروع کن. `#!/usr/bin/env bash` می‌گه کی باید بخوندش. `set -euo pipefail` محتاطش می‌کنه: با اولین خطا وایسا، از متغیر خالی شکایت کن و خطای وسط لوله رو هم ببین. بدون خط دوم، اسکریپت می‌تونه توی قدم ۲ خراب بشه و باز هم توی قدم ۹ بنویسه «تموم شد».

> **میرزا: توی کافه می‌گی «همون همیشگی»، و چهار تا کار به ترتیب انجام می‌شه.**
>
> اسکریپت، همون همیشگی توئه. یه بار بنویسش، بعدش خسته هم باشی درست درمیاد.

``` bash
./count.sh data/mouse_1.fastq
cat count.sh
chmod +x count.sh
./count.sh data/mouse_1.fastq
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

cat > count.sh <<'EOF'
#!/usr/bin/env bash
# Counts the reads that hold a word.  Usage: ./count.sh file.fastq WORD
set -euo pipefail
file=$1
word=${2:-TATAAA}
found=$(awk -v word="$word" 'NR % 4 == 2 && index($0, word) { n++ } END { print n + 0 }' "$file")
echo "$file,$word,$found"
EOF

chmod +x count.sh                   # now it may run
for f in data/*.fastq; do ./count.sh "$f" TATAAA; done
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
data/mouse_1.fastq,TATAAA,1
data/mouse_2.fastq,TATAAA,1
data/mouse_3.fastq,TATAAA,1
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-your-own-command)

## «فرمان پیدا نشد.»

شل فهرستی از پوشه‌ها داره به اسم `PATH`. ابزار رو به ترتیب توی همه‌شون می‌گرده. اگه توی هیچ‌کدوم نبود، این پیام رو می‌بینی.

سه پیام بیشتر روزهای بد رو پوشش می‌ده. «command not found»: غلط تایپی، یا ابزار اینجا نصب نیست. «No such file or directory»: آدرس غلطه؛ `pwd` و `ls` رو اجرا کن. «Permission denied»: اجازه خوندن، نوشتن یا اجرای اون فایل رو نداری. برای اولی یه راه تمیز برای نصب ابزار لازم داریم: [کاندا و داکر](https://arashabadi.github.io/patoq/fa/conda-docker.html).

> **میرزا: توی خونه‌ای که مریم نداره داد می‌زنی «مریم!». معنی command not found همینه.**
>
> یا اسم رو اشتباه گفتی، یا اون توی خونه دیگه‌ایه. اول املا رو نگاه کن، بعد فهرست آدرس‌ها رو که اسمش PATH هست.

``` bash
samtools --version
wc -l data/mouse_9.fastq
which python
cta notes.txt
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# 1. Is it the tool? Ask where it lives
for tool in grep samtools; do
    command -v "$tool" || echo "$tool: not installed here"
done

# 2. Is it the path? Look before you use it
file=data/mouse_9.fastq
[ -f "$file" ] || { echo "no $file. I have:"; ls data; }

# 3. Every command leaves a number. 0 is fine, 127 is "command not found"
set +e
no_such_tool 2> /dev/null
echo "exit code: $?"
```

وقتی اجراش کردیم این رو چاپ کرد:

``` default
/usr/bin/grep
samtools: not installed here
no data/mouse_9.fastq. I have:
mouse_1.fastq
mouse_2.fastq
mouse_3.fastq
exit code: 127
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-read-the-error)

## روی کامپیوتر خودت

**مک.** برنامه Terminal رو باز کن. **لینوکس.** حتما خودت بلدی. **ویندوز.** [WSL](https://learn.microsoft.com/en-us/windows/wsl/install) رو نصب کن که یه لینوکس واقعی توی ویندوزه: PowerShell رو با دسترسی مدیر باز کن، بنویس `wsl --install` و کامپیوتر رو دوباره روشن کن. بیشتر ابزارهای بیوانفورماتیک لینوکس می‌خوان، پس یه هفته رو با خط فرمان قدیمی ویندوز هدر نده.

چهار تا کلید ساعت‌ها وقتت رو نجات می‌ده: **Tab** اسم رو کامل می‌کنه، **فلش بالا** فرمان‌های قبلی رو میاره، **Ctrl+R** توشون می‌گرده و **Ctrl+C** هر چی در حال اجراست رو متوقف می‌کنه. اگه صفحه پر از متن شد و ولت نکرد، `q` رو بزن.

**کامپیوتری که دوره.** `ssh name@cluster.university.edu` یه ترمینال روی یه کامپیوتر دیگه باز می‌کنه و `rsync -avP results/ name@cluster.university.edu:project/` یه پوشه رو می‌فرسته اونجا و اگه قطع شد ادامه می‌ده. اون کامپیوتری که بهش وصل می‌شی مال همه‌ست، پس کار سنگین روش اجرا نکن. بفرستش توی صف؛ توی [با داده واقعی](https://arashabadi.github.io/patoq/fa/nextflow-real.html#cluster) این کار رو می‌کنیم.

## این برگه رو نگه دار

- `pwd · ls -lh · cd folder`

  کجام، اینجا چی هست، برو اونجا.

- `head -n 4 · tail · less`

  اولش، آخرش، یا صفحه به صفحه.

- `wc -l · grep -c`

  خط‌ها رو بشمر، پیداشده‌ها رو بشمر.

- `cut -f2 · sort · uniq -c`

  یه ستون، مرتب، شمرده‌شده.

- `command > file · >> · 2>`

  بنویس، اضافه کن، خطاها رو بگیر.

- `mkdir -p · cp -r · mv · rm`

  بساز، کپی کن، جابه‌جا کن، برای همیشه پاک کن.

- `du -sh * · df -h`

  پوشه‌هام چقدرن، دیسک چقدر پره.

- `man tool · tool --help`

  از خود ابزار بپرس.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **ستون ۳ رو بردار، عددی مرتبش کن و فقط خط آخر رو نگه دار.**

  ``` default
  - -f2 | sort | uniq -c
  - 
  - 
  + -f3 | sort -n | tail -1
  + 
  + 
  ```

  می‌شه ۱۵، بزرگ‌ترین شمارش جدول.

  ابزارهای کوچیک با ترتیب تازه به سوال تازه جواب می‌دن. اگه بتونی چنین خطی رو بخونی، خطی رو هم که هوش مصنوعی نوشته می‌تونی بررسی کنی.

- **به‌جای نشونه I، نشونه \# رو بپرس.**

  ``` default
  - "'I"
  + "'#"
  ```

  Q2 چاپ می‌کنه: حرفی که تقریبا حدسه. I می‌شد Q40.

  حالا کیفیت یه توالی رو با چشم خودت می‌خونی، قبل از اینکه ابزاری خلاصه‌اش کنه.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/terminal.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`1-terminal/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/1-terminal/code) هستن. با این نسخه‌ها اجراشون کردیم: Bash 3.2.

## خودت امتحان کن

برگرد به اولین صفحه همین درس. فقط با یه خط پیدا کن هر سه فایل موش روی هم چند خوانش دارن. بعد اون عدد رو توی فایلی به اسم `total.txt` بنویس.

یه سرنخ: `cat data/*.fastq` همه خط‌ها رو پشت سر هم می‌ده. ۶۰ خط هم ۶۰ خوانش نیست.

## منبع رو بخون

- [The Unix Shell](https://swcarpentry.github.io/shell-novice/)

  Software Carpentry

  بهترین دوره برای شروع، نصف روز، رایگان.

- [The Linux Command Line](https://linuxcommand.org/tlcl.php)

  William Shotts

  یه کتاب کامل و دوستانه، دانلودش رایگانه.

- [Bash Reference Manual](https://www.gnu.org/software/bash/manual/bash.html)

  GNU

  حرف رسمی، وقتی دو تا جواب با هم نمی‌خونن.

- [A Quick Guide to Organizing Computational Biology Projects](https://doi.org/10.1371/journal.pcbi.1000424)

  Noble. PLOS Computational Biology, 2009

  داده، کد و نتیجه رو کجا بذاری که سال بعد هم پیداشون کنی.
