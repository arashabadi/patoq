---
title: "The terminal"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/terminal.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/terminal.html>

# Why would anybody type to a computer today?

Because a click works once, and a sentence works on a thousand files. The screen on this page is a safe copy. Type anything; nothing can break.

## Where am I?

A terminal is a window for typing. The program that reads your words is called the shell, usually Bash or Zsh. It always stands in one folder, and `pwd` prints that place.

A path is an address. One that starts with `/` is complete, like a postal address. One without it starts from where you stand, like “two doors on”. `~` is your home, `.` is here and `..` is one folder up. Most errors of beginners are a correct command in the wrong place.

> **Mirza: “Turn left at the bakery” helps only if you know where you stand.**
>
> A command is such a direction. The same words in another folder lead to another door. So first: pwd.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-where-am-i)

## Look inside, but not at all of it.

A command has three parts: a name, options that begin with a dash, and what to work on. Here `head -4` shows the first four lines of a [FASTQ file](https://doi.org/10.1093/nar/gkp1137).

Those four lines are one read: its name after `@`, the letters, a line with `+`, and one quality sign for each letter. The sign is a number in disguise: take its place in the ASCII table and subtract 33. `I` is 40, one mistake in 10,000. `#` is 2, almost a guess. To count reads, divide the lines by four. Do not count `@`, because a quality line may also begin with it.

> **Mirza: To know if the soup needs salt, you take one spoon, not the whole pot.**
>
> head is that spoon. A file with a billion lines? Four of them already tell you what it is.

``` bash
head -4 data/mouse_1.fastq
tail -4 data/mouse_1.fastq
wc -l data/*.fastq
cat samples.csv
```

**From a quality sign to a chance of error**

``` math
P = 10^{-\frac{Q}{10}}
```

Every ten points of quality make a mistake ten times rarer.

- $`Q`$: The quality of one letter: the place of its sign in the ASCII table, minus 33. “I” gives 40.
- $`\frac{Q}{10}`$: Counts the tens: 40 is four tens, so four zeros.
- $`-\frac{Q}{10}`$: The minus turns it around. Ten to the minus four is 1 in 10,000, not 10,000.
- $`P`$: The chance that this letter was read wrong.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-look-inside)

## Find the lines that matter.

`grep` prints every line that holds a pattern. With `-c` it counts them, with `-v` it prints all the others, with `-i` it ignores capitals, and with `-n` it adds the line number.

A pattern can say more than a word: `^` is the start of a line, `$` its end, and a dot is any sign. So `grep -c '^>' genes.fasta` counts the sequences in a FASTA file. Keep the quotation marks. Without them the shell reads `>` as “write into this file” and your FASTA becomes empty.

> **Mirza: You look for one name in a class list and run your finger down the page.**
>
> grep is a very fast finger. With -c it only tells you how many it touched.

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

What it printed when we ran it:

``` default
mouse_1,treated,12
mouse_3,treated,15
2
sample,group,count
mouse_2,control,7
2:Mouse 2 came late.
2
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-find-lines)

## Join small tools with a pipe.

The sign `|` sends the output of one tool into the next. How many mice are in each group? Take the second column, sort it, and count equal neighbours. Watch the number of lines at each station.

The data flows through without being stored, so this works on a file of 50 GB with little memory. `sort` is needed because `uniq` compares only a line with the one before it. For cutting columns of tables with tabs, `cut -f2` is enough. When you need to calculate on columns, look at `awk`, or go to Python or R.

> **Mirza: A conveyor belt: one person washes, the next peels, the next cuts. Nobody carries a full bucket back and forth.**
>
> Each tool does one small thing and hands it on at once. That is why even a huge file fits through.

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

What it printed when we ran it:

``` default
      1 control
      2 treated
      1 treated
      1 control
      1 treated
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-join-tools)

## Keep the answer in a file.

One arrow `>` writes the output into a file. Two arrows `>>` add it at the end. Try both, and see what the third button does.

One arrow empties the file first and does not ask. Never write into the file you are reading from: `sort a.txt > a.txt` gives you an empty file. Error messages travel on a second road; catch them with `2> errors.txt`. Keeping results and complaints apart is the reason a table of numbers does not end in “warning”.

> **Mirza: One arrow wipes the blackboard and writes. Two arrows write below what is there.**
>
> Somebody wrote for an hour on that board? Then count your arrows twice.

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

What it printed when we ran it:

``` default
mouse_1,treated,12
mouse_3,treated,15
checked
ls: cannot access 'no_such_file.txt': No such file or directory
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-keep-the-answer)

## One sentence for many files.

The star in `data/*.fastq` stands for “anything”. A loop takes each file in turn, puts its name into `f`, and runs what stands between `do` and `done`.

Rehearse first: put `echo` before the dangerous command and read what it would do. Write `"$f"` with quotation marks, because a name with a space would otherwise become two names. Better still, never put spaces in file names. A loop does one file after the other. When you have hundreds of samples and many steps, that is the moment for [Nextflow](https://arashabadi.github.io/patoq/en/nextflow-intro.html).

> **Mirza: You have a hundred wedding cards. The text is the same, only the name changes.**
>
> A loop writes them all. But read two of them before you lick a hundred envelopes.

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

What it printed when we ran it:

``` default
gzip data/mouse_1.fastq
gzip data/mouse_2.fastq
gzip data/mouse_3.fastq
mouse_1,2
mouse_2,2
mouse_3,2
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-many-files)

## Copy, move, remove. Slowly.

`mkdir` makes a folder, `cp` copies, `mv` moves or renames, `rm` removes. `&&` means: do the second only if the first went well.

`rm` has no bin and no undo. `rm -r` takes a whole folder with everything in it. Before you use it with a star, run `ls` with the same words and look. Keep raw data in its own folder and take away the right to write: `chmod a-w data/*`. Then a tired evening cannot destroy a year of sequencing.

> **Mirza: rm is not a bin. It is a very hungry goat.**
>
> What it has eaten, nobody brings back. First show the goat what it may eat: ls with the same words.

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

What it printed when we ran it:

``` default
notes_2026.txt
samples.csv
rm: remove regular file 'results/samples.csv'? the folder is not empty, so it stays
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-move-and-remove)

## Leave big files packed.

Sequencing data arrives as `.fastq.gz`. Packed text is several times smaller, and most tools read it as it is.

To look inside, unpack into a pipe: `zcat file.gz | head`. On a Mac write `gzcat`, or `gunzip -c`, which works everywhere. After a big download, compare the fingerprint of the file with the one the laboratory sent, with `md5sum` (on a Mac `md5`). If one letter differs, download again. Half a file often looks quite normal.

> **Mirza: You leave the winter clothes in the vacuum bag and look through the plastic.**
>
> zcat is that look. Nobody needs to unpack the whole wardrobe to see one sock.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-packed-files)

## Turn it into your own command.

A script is a text file with commands, one on each line. It may run only after you allow it with `chmod +x`. Why `./`? Because the shell does not look for commands in the folder you stand in, unless you say so.

Begin every script with two lines. `#!/usr/bin/env bash` says who should read it. `set -euo pipefail` makes it careful: stop at the first error, complain about an empty variable, and notice an error in the middle of a pipe. Without the second line a script can fail at step 2 and still print “done” at step 9.

> **Mirza: You say “the usual” in your café, and four things happen in the right order.**
>
> A script is your usual. Write it once, and even a tired you gets it right.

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

What it printed when we ran it:

``` default
data/mouse_1.fastq,TATAAA,1
data/mouse_2.fastq,TATAAA,1
data/mouse_3.fastq,TATAAA,1
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-your-own-command)

## “Command not found.”

The shell keeps a list of folders called `PATH`. It looks for a tool in each of them, in order. If it is in none, you see this message.

Three messages cover most bad days. “command not found”: a typing mistake, or the tool is not installed here. “No such file or directory”: the path is wrong; run `pwd` and `ls`. “Permission denied”: you may not read, write or run that file. For the first one we need a clean way to install tools: [Conda and Docker](https://arashabadi.github.io/patoq/en/conda-docker.html).

> **Mirza: You shout “Maryam!” in a house where no Maryam lives. That is what “command not found” means.**
>
> Either you said the name wrong, or she lives in another house. Check the spelling, then the address list called PATH.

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

What it printed when we ran it:

``` default
/usr/bin/grep
samtools: not installed here
no data/mouse_9.fastq. I have:
mouse_1.fastq
mouse_2.fastq
mouse_3.fastq
exit code: 127
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb#scrollTo=section-read-the-error)

## On your own computer

**Mac.** Open the program Terminal. **Linux.** You surely know it already. **Windows.** Install [WSL](https://learn.microsoft.com/en-us/windows/wsl/install), a real Linux inside Windows: open PowerShell as administrator, type `wsl --install`, and restart. Most tools of bioinformatics expect Linux, so do not lose a week with the old Windows command line.

Four keys save hours: **Tab** completes a name, **the up arrow** brings back old commands, **Ctrl+R** searches them, and **Ctrl+C** stops whatever is running. If the screen fills with a text and will not let you go, press `q`.

**A computer far away.** `ssh name@cluster.university.edu` opens a terminal on another machine, and `rsync -avP results/ name@cluster.university.edu:project/` copies a folder there and continues after a break. The machine you land on is shared by everybody, so do not run heavy work on it. Send it to the queue; we do that in [Real data](https://arashabadi.github.io/patoq/en/nextflow-real.html#cluster).

## Keep this sheet

- `pwd · ls -lh · cd folder`

  Where am I, what is here, go there.

- `head -n 4 · tail · less`

  Look at the start, the end, or page by page.

- `wc -l · grep -c`

  Count lines, count matches.

- `cut -f2 · sort · uniq -c`

  One column, in order, counted.

- `command > file · >> · 2>`

  Write, add, catch the errors.

- `mkdir -p · cp -r · mv · rm`

  Make, copy, move, remove for ever.

- `du -sh * · df -h`

  How big are my folders, how full is the disk.

- `man tool · tool --help`

  Ask the tool itself.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/terminal.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Take column 3, sort it as numbers and keep only the last line.**

  ``` default
  - -f2 | sort | uniq -c
  - 
  - 
  + -f3 | sort -n | tail -1
  + 
  + 
  ```

  You get 15, the largest count in the table.

  Small tools in a new order answer a new question. If you can read such a line, you can also check one that AI wrote.

- **Ask for the sign \# instead of I.**

  ``` default
  - "'I"
  + "'#"
  ```

  It prints Q2: a letter that is almost a guess. I was Q40.

  You can now read the quality of a sequence with your own eyes, before any tool sums it up.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/terminal.ipynb) also runs in Jupyter. The files are in [`1-terminal/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/1-terminal/code). We ran them with Bash 3.2.

## Try it yourself

Go back to the first screen on this page. Find out, with one line, how many reads all three mouse files hold together. Then write that number into a file called `total.txt`.

A hint: `cat data/*.fastq` gives you all the lines, one file after the other. And 60 lines are not 60 reads.

## Read the source

- [The Unix Shell](https://swcarpentry.github.io/shell-novice/)

  Software Carpentry

  The best first course, half a day, free.

- [The Linux Command Line](https://linuxcommand.org/tlcl.php)

  William Shotts

  A whole friendly book, free to download.

- [Bash Reference Manual](https://www.gnu.org/software/bash/manual/bash.html)

  GNU

  The official word, when two answers disagree.

- [A Quick Guide to Organizing Computational Biology Projects](https://doi.org/10.1371/journal.pcbi.1000424)

  Noble. PLOS Computational Biology, 2009

  Where to put data, code and results, so that you find them next year.
