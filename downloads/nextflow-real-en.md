---
title: "Real data"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/nextflow-real.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/nextflow-real.html>

# Now with real data

Hello was practice. Here you run a pipeline that scientists share, fix it when it breaks, and learn when to trust it.

## Part 1. Borrow a good pipeline

[nf-core](https://nf-co.re/) is a shared shelf of pipelines that people build and review together. We start with its smallest one, [nf-core/demo](https://nf-co.re/demo/1.2.0/).

[The original lesson](https://training.nextflow.io/latest/nfcore_use/01_run_demo/)

## Your samples go in a table.

One row for each pair of files from the sequencer. The first column says which sample they came from. I check this column twice, because the computer will believe whatever I write.

If a sample was sequenced from one side only, leave the last column empty.

What do the two files hold? A sequencer can read a DNA piece from both ends, so `R1` is the first end and `R2` the second. Read number 500 in one file belongs to number 500 in the other. If one file is sorted or cut without its partner, the pairs are wrong and few tools will tell you. Use full paths, no spaces, and one name style for all samples.

> **Mirza: Two coats with the same name tag, and the cloakroom hangs them on one hook.**
>
> The machine believes the tag, not the coat. Read the first column twice, once aloud.

``` groovy
// samplesheet.csv
sample,fastq_1,fastq_2
mouse_1,m1_R1.fastq.gz,m1_R2.fastq.gz
mouse_2,m2_R1.fastq.gz,m2_R2.fastq.gz
mouse_3,m3_R1.fastq.gz,m3_R2.fastq.gz
```

Also try: `mouse_3` → `mouse_1`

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

What it printed when we ran it:

``` default
no partner for fastq/mouse_2_R1.fastq.gz
sample,fastq_1,fastq_2
mouse_1,~/nextflow-real/fastq/mouse_1_R1.fastq.gz,~/nextflow-real/fastq/mouse_1_R2.fastq.gz
mouse_2,~/nextflow-real/fastq/mouse_2_R1.fastq.gz,
names that come twice (their reads would be joined):
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-samplesheet)

## First, their data. Then yours.

The word `test` brings a tiny dataset along. If that fails, the problem is your computer, not your samples. Good to know early.

`-r 1.2.0` fixes the version. Write it in your methods section.

> **Mirza: The new oven burns the toast. Was it the oven or your bread? Try their bread first.**
>
> If the test also burns, it is the oven. Do not blame your samples.

``` groovy
nextflow run nf-core/demo \
    -r 1.2.0 \
    -profile test,docker \
    --outdir demo-results
```

Also try: `test,docker` → `docker`

``` bash
# 1. The small dataset that comes with the pipeline. Needs Docker
nextflow run nf-core/demo -r 1.2.0 -profile test,docker --outdir demo-results

# 2. The same with your own table
nextflow run nf-core/demo -r 1.2.0 -profile docker \
    --input samplesheet.csv --outdir my-results -resume
```

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-test-profile)

## What did I get?

Open the results folder in this order:

1.  `multiqc/multiqc_report.html`: one page about the quality of every sample. Look for the one that is not like the others.
2.  `pipeline_info/`: what ran, how long it took, and the version of every tool. Keep it with your results.
3.  `fq/`: the trimmed reads, ready for the next analysis.

A green finish means the commands ran. It does not mean the biology is right. That question is still yours.

``` bash
# Run the pipeline first; it needs Docker
ls demo-results
ls demo-results/multiqc             # open the HTML report here first
ls demo-results/pipeline_info       # versions, times, memory: keep this folder for your paper
```

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-results)

## Part 2. When it breaks

It will. This is the order I follow, from the cheapest look to the most expensive one.

1.  Read the first error, not the last. The others are often just its echo.
2.  Go to the `work` folder in the message. `.command.sh` is what really ran. `.command.err` is what the tool complained about.
3.  Look at `.exitcode`. 0 is fine. 127: the tool is not there. 137: the system stopped the task with a kill signal, and on a cluster that is usually the memory limit.
4.  Something odd in a channel? Put `.view()` after it and see what is really inside.
5.  Try the plan without the work: `-preview` checks the wiring, `-stub-run` makes quick fake files.
6.  Fix one thing. Run again with `-resume`.

[The original lesson](https://training.nextflow.io/latest/side_quests/debugging/)

## One sample is too big.

Two samples finish, the huge one is killed. You could give everyone more memory, but then the small ones waste it.

`task.attempt` is the number of the try. Multiply by it, and only the one that failed asks for more.

The full recipe has three lines. `errorStrategy` says what to do: `'retry'` tries again, `'finish'` lets running tasks end and then stops, `'ignore'` goes on without this sample. `maxRetries 3` sets the limit. And `memory { 8.GB * task.attempt }` asks for 8, then 16, then 24. Retry only when the reason can change, such as memory. A typing mistake fails three times just as well as once.

> **Mirza: Do not rent a lorry for every parcel because one of them was a sofa.**
>
> Send everybody with a bicycle. Only the one that comes back with “too heavy” gets a van the second time.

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

Also try: `2.GB` → `{ 2.GB * task.attempt }`; `terminate` → `retry`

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-memory)

## Ask the cluster politely.

A cluster is shared, so you say what you need before you start: how many processors, how much memory, how long. Then you wait in a queue.

`resourceLimits` is the ceiling. However many times a task tries again, it never asks for more than that.

> **Mirza: A shared washing machine in the cellar. You write your name and one hour, not the whole week.**
>
> Who writes “all day” gets looks on the stairs. And waits longest.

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

Also try: `short` → `long`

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-cluster)

## Part 3. How do you know it still works?

You changed one line, or your coding agent changed twenty. A test is a small question with a known answer that you can ask again in a minute.

[The original lesson](https://training.nextflow.io/latest/side_quests/nf_test/)

## Ask a question you can answer.

[nf-test](https://www.nf-test.com/) runs one step alone, gives it a known input, and checks what comes out. Biologists know this well. It is a positive control.

> **Mirza: A smoke alarm that never beeps is either lucky or broken. Hold a match under it.**
>
> Break the step on purpose once. If the test stays silent, throw the test away.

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

Also try: `hello` → `goodbye`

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-nf-test)

## Take a photograph of the answer.

A snapshot remembers the first output and compares every later one with it. So look carefully at that first one: a wrong photograph protects a wrong answer.

> **Mirza: A photo of your tidy room shows later what somebody moved. A photo of a messy room protects the mess.**
>
> Look carefully before you press the button the first time. After that the photo is the law.

``` groovy
script:
"""
echo '${greeting}'  > '${greeting}-output.txt'
"""

// and in the test:
assert snapshot(process.out).match()
```

Also try: `` → ` |  tr a-z A-Z`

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-snapshot)

On your computer, inside the pipeline folder:

``` bash
nf-test init
nf-test generate process main.nf
nf-test test
```

Each generated test is an empty frame. The question inside is your job.

## Part 4. Bring your own work

You probably have a notebook that works, if you run the cells in the right order. Here is how it becomes a pipeline, one small piece at a time:

1.  Find the cells you run again for every sample. Leave the plots and the exploring in the notebook.
2.  Move them to one script that takes a file name and writes a file.
3.  Run that script by hand on one sample. Same answer as the notebook? Good.
4.  Now [wrap it in one step](https://arashabadi.github.io/patoq/en/nextflow-build.html#your-script), add a test, and only then ask for the next piece.

A coding agent is good at steps 2 and 4. Step 3 is yours, because only you know the right answer. Give it the [Nextflow skills](https://arashabadi.github.io/patoq/en/nextflow-intro.html#skills) first.

## Can the model stay at home?

Patient data may not be allowed to leave your building. An [agent step](https://docs.seqera.io/nextflow/agent) can talk to a model that runs on your own machine. One address changes.

Agents are still a preview from version 26.10, so the words may change. The model on your machine must speak the same protocol as OpenAI’s.

> **Mirza: There are things you tell the friend in your kitchen and not the whole bus.**
>
> A model on your own machine is the kitchen. But whose secret is it? Ask that person first.

``` groovy
// nextflow.config
agent {
    runner = 'langchain4j'
    baseUrl = 'https://api.example.com/v1'
    requestTimeout = 120.s
}
```

Also try: `https://api.example.com/v1` → `http://localhost:8000/v1`

``` groovy
// nextflow.config. The model on your computer must speak the same protocol as OpenAI's
agent {
    runner = 'langchain4j'
    baseUrl = 'http://localhost:8000/v1'
    apiKey = 'not-needed'           // many local servers accept any word here
    requestTimeout = 120.s
}
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb#scrollTo=section-local-model)

## Your turn

Run nf-core/demo with the test profile. Find the exact command that made the trimmed file of one sample. Can you do it without searching the internet?

### Where I would look

Read the code in brackets beside SEQTK_TRIM, open that folder inside `work`, and read `.command.sh`.

## Where this comes from

The topics follow [Use nf-core](https://training.nextflow.io/latest/nfcore_use/01_run_demo/), [Debugging](https://training.nextflow.io/latest/side_quests/debugging/) and [nf-test](https://training.nextflow.io/latest/side_quests/nf_test/) from the Nextflow community training, and the [nf-core/demo](https://nf-co.re/demo/1.2.0/) documentation. We wrote them in our own words, translated them into Persian and made them interactive. The step sortReads, the mice and the cluster are invented for this page. Nextflow, nf-core and Seqera did not check or approve this version.

The four Nextflow pages are shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), the same licence as the original. You may share and change them for non-commercial use, with credit and the same licence. The rest of the book has its own licence.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Start everybody with 2 GB instead of 1.**

  ``` default
  - 1.GB * task.attempt
  + 2.GB * task.attempt
  ```

  The small and the medium sample now also get 2 GB, and the huge one asks for 4 on its second try.

  On a cluster you wait for what you ask. Give everybody a little and let only the failing one ask for more.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/nextflow-real.ipynb) also runs in Jupyter. The files are in [`4-nextflow-real/code/`](https://github.com/arashabadi/patoq/tree/main/book/3-nextflow/4-nextflow-real/code). To make the room for it, use `tools/envs/nextflow.yml`. We ran them with Bash 3.2, Nextflow 26.10.9, Java 17, nf-test 0.9.5.
