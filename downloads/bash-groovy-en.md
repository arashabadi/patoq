---
title: "Read Bash and Groovy"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/bash-groovy.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/bash-groovy.html>

# Why are there two kinds of dollar sign?

Python and R calculate. Bash starts the big tools and moves files, and Groovy is the language in which Nextflow is written. AI mixes the two in one file, and that is where most of the strange mistakes live. If the black window is new to you, begin with [the terminal](https://arashabadi.github.io/patoq/en/terminal.html).

## One word, or two?

In Bash `sample="mouse 1"` gives a name, without spaces around the `=`. The dollar asks for the value: `$sample`. Bash then cuts the line at every space. So `ls $sample.txt` looks for two files, `mouse` and `1.txt`, that nobody made.

Double quotes hold it together: `"$sample.txt"`. Single quotes go further: nothing inside is replaced, so `'$sample'` stays a dollar and a word.

> **Mirza: “Bring salt and pepper mill.” One thing or two?**
>
> A person guesses. Bash never guesses: it cuts at each space. Quotes are a bag around the words. What is in one bag is one thing.

Three short forms are in nearly every script. `${name%_R1.fastq.gz}` cuts an ending off. `${name/_R1/_R2}` changes one part for another. `$(command)` runs a command and puts its answer there. Paste any script into [ShellCheck](https://www.shellcheck.net/) and it shows you the missing quotes.

<img src="figures/sh-words-en.svg" style="width:62.0%" alt="One word, or two?" />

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

What it printed when we ran it:

``` default
with quotes:    1 file
without quotes: 2 files that nobody made
$sample mouse 1
mouse_1
mouse_1_R2.fastq.gz
5 signs
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-one-word-or-two)

## A script that stops in time.

Bash has a bad habit: when a command fails, it goes on with the next one. `set -euo pipefail` at the top changes that. `-e` stops at an error, `-u` stops at a name that nobody gave, and `pipefail` also notices an error in the middle of a pipe.

Without it, our script counted the lines of a file that does not exist, printed 0 and went on. A zero that looks like a result.

> **Mirza: A worker finds no bricks and still paints the wall that is not there.**
>
> In the evening he reports: finished. With set -euo pipefail he calls you at the first missing brick.

`$1` is the first word after the name of the script, `${2:-1}` the second one or else 1. Inside `[ ]` stands a question: `-s` asks if a file has something in it, `-f` if it exists. Every program ends with a number: 0 is good, anything else is trouble. `&&` goes on after a 0, `||` after trouble. So `|| true` at the end of a line means: I do not want to hear about it. Ask why.

<img src="figures/sh-careful-en.svg" style="width:62.0%" alt="A script that stops in time" />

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-a-careful-script)

## The same work for every sample.

This loop is in thousands of scripts. The star finds every file that ends in `_R1.fastq.gz`. The name of the sample is what remains when you cut the ending off, and the name of the second file is built from it.

> **Mirza: Before the bride comes, somebody walks the way once with a chair in his arms instead.**
>
> echo is the chair. The whole walk is tried, and nobody falls down the stairs.

Mouse 2 has no partner. A careful loop says so and goes on with the next one. A careless one starts the tool with a file that is not there.

Before you run a loop that AI wrote, put `echo` in front of the real command. Then it only prints what it would do. Read two of the lines, and take `echo` away. Do this always when you see `rm`.

<img src="figures/sh-loop-en.svg" style="width:62.0%" alt="The same work for every sample" />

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

What it printed when we ran it:

``` default
bwa mem -t 4 genome.fa mouse_1_R1.fastq.gz mouse_1_R2.fastq.gz | samtools sort -o mouse_1.bam -
mouse_2: no partner, left out
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-a-loop-over-samples)

## Braces that hold a small recipe.

Groovy looks new and is mostly familiar. `def` gives a name. `['CD3E', 'LYZ']` is a list and counts from 0. `[id: 'mouse_1', paired: true]` is a map, the dictionary of Python, and `sample.id` asks it.

New is the closure: `{ gene -> gene.toLowerCase() }`. A small recipe in braces. What goes in stands before the arrow, what comes out stands after it. `.collect { … }` does it to each one, and `.findAll { … }` keeps those that say yes.

> **Mirza: “Whatever you give me, I peel it.” A small promise. You can hand over one potato or a hundred.**
>
> Left of the arrow: what I get. Right of it: what I give back.

Two short forms: `a ? b : c` means “if a, then b, or else c”, and `a ?: b` means “a, or else b”. Careful with the second: for Groovy, 0 and an empty text also count as no. So `reads ?: 'unknown'` turns a sample with 0 reads into an unknown one.

In a Nextflow file you see closures after `.map`, `.filter` and `.branch`. They work on what flows through a [channel](https://arashabadi.github.io/patoq/en/nextflow-intro.html#a-channel).

<img src="figures/nf-braces-en.svg" style="width:62.0%" alt="A small recipe in braces" />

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-a-small-recipe-in-braces)

## Whose dollar is it?

Between the three quotes of a Nextflow process stands a Bash script. But Nextflow reads it first and fills in its own names. `${sample}` belongs to Nextflow: it is replaced before Bash starts. `\${part}` has a backslash. It says “not yours”, and Nextflow leaves it for Bash.

> **Mirza: You send a letter through a secretary. He fills in every blank that he can.**
>
> If a blank is meant for the person who gets the letter, write “leave this open” on it. The backslash is that remark.

Forget the backslash and Nextflow stops with `part is not defined`. That is the good case. If both languages know the name, nobody complains and you get the wrong value.

To see what Bash really got, open `.command.sh` in the [folder of the task](https://arashabadi.github.io/patoq/en/nextflow-build.html). There all gaps are filled. It is the best place to look when a process fails.

<img src="figures/nf-dollar-en.svg" style="width:62.0%" alt="Whose dollar is it?" />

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

What it printed when we ran it:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `two-kinds-of-dollar.nf` [mighty_mestorf] - revision: c0b41f4a3f
[1a/7e7756] Submitted process > countReads (1)
mouse_1 part 1
mouse_1 part 2
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-two-kinds-of-dollar)

## Repair what AI wrote.

Read a process from outside to inside. `input:` says what goes in, `output:` what comes out, `script:` how. In the first version every sample wrote a file called `counts.txt`. With one sample that worked. With two, Nextflow stopped at the next step: `input file name collision`.

> **Mirza: Everybody brings a pot to the party, and on every pot stands “food”.**
>
> With one guest that is fine. With two, somebody eats the wrong soup. Write the name on the lid.

The repair is two words in two places: the name of the sample goes into the output and into the script. The two must agree, letter by letter. A small map called `meta` travels with each file and remembers whose it is. The community pipelines of [nf-core](https://nf-co.re/docs/) do it in the same way.

So test a pipeline from an AI with two samples, never with one.

<img src="figures/nf-repair-en.svg" style="width:62.0%" alt="Repair a process" />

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

What it printed when we ran it:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `repair-a-process.nf` [romantic_mcnulty] - revision: 1983ac52bb
[09/b6485d] Submitted process > countGenes (mouse_1)
[aa/e0e847] Submitted process > countGenes (mouse_2)
[5d/5e094b] Submitted process > oneTable
mouse_1.counts.txt 2
mouse_2.counts.txt 3
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb#scrollTo=section-repair-a-process)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **In the last line, take pipefail away: only set -eu.**

  ``` default
  - bash -c 'set -euo pipefail; cat
  + bash -c 'set -eu; cat
  ```

  It prints 0 and goes on, although the file does not exist.

  A pipe reports only its last program. AI often writes set -e alone, and that does not see a broken first step.

- **Take .collect() away before the last step.**

  ``` default
  - file -> file }.collect())
  + file -> file })
  ```

  oneTable now runs twice, once for each file, and not once for both.

  Nothing is red, and a summary has become many small ones. Count how often a step ran: it must fit your idea.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/bash-groovy.ipynb) also runs in Jupyter. The files are in [`7-bash-groovy/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/7-bash-groovy/code). To make the room for it, use `tools/envs/nextflow.yml`. We ran them with Bash 3.2, Nextflow 26.10.9, Java 17.

## Which language is this?

|  | Signs | How it looks |
|----|----|----|
| Python | `def f(x):`, `import`, `None` | Colons, and space at the start of a line |
| R | `<-`, `library()`, `$`, `~` | Arrows and a dollar inside a name |
| Bash | `$name`, `fi`, `done` | A dollar in front, blocks end with a word |
| Groovy | `{ x -> … }`, `def`, `[id: 1]` | Braces with an arrow |
| Nextflow | `process`, `workflow`, `channel` | Groovy outside, Bash between three quotes |

Now open any script an AI gave you and find one line that you do not understand. Ask it: “What does this line do, what goes in, what comes out, and what happens if I remove it?” Then remove it and see.

## Read the source

- [The Missing Semester: Shell tools and scripting](https://missing.csail.mit.edu/2020/shell-tools/)

  MIT

  One lecture with everything a working person needs from Bash.

- [ShellCheck](https://www.shellcheck.net/)

  ShellCheck

  Paste a script and see its mistakes explained.

- [Closures](https://groovy-lang.org/closures.html)

  Apache Groovy documentation

  Long and exact. The first two parts are enough.

- [Nextflow scripts](https://docs.seqera.io/nextflow/script)

  Nextflow documentation

  What Nextflow takes from Groovy, and what it does in its own way.
