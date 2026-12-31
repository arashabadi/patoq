---
title: "Run it"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/nextflow-run.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/nextflow-run.html>

# Run your first pipeline

You do not need to write code here. The screen below is a small safe copy: nothing is installed, nothing can break. Change a command and press Enter.

## Part 1. Run it

Start, look inside, and do not repeat finished work.

[The original lesson](https://training.nextflow.io/3.8.2/nextflow_run/01_run_nextflow/)

## One command.

The file holds one step, sayHello. It writes your words into a file. Two dashes give something to the pipeline.

Change the words between the quotes and press Enter.

> **Mirza: You shout into the well, and your own words come back. Now you know that the well works.**
>
> Every new tool begins with a hello. Mine began with “ouch”.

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

What it printed when we ran it:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `1-hello.nf` [elegant_ramachandran] - revision: 4a94edc447
[57/2939e1] Submitted process > sayHello

Outputs:

  ~/nextflow-run/results

  first_output: 1-hello/output.txt
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-hello)

## Every task has a room.

The code in brackets, like 6d/740edd, is an address. There you find the exact command that ran, its messages, and its result.

When something fails, look here first.

Learn these names, because they answer most questions. `.command.sh` is the exact command after all the gaps were filled. `.command.err` holds the complaints, `.command.out` the normal messages, `.command.log` both together. `.exitcode` holds one number: 0 is fine, 1 a general error, 127 a tool that is not there, and 137 usually a task killed for using too much memory. You can go into the folder and run `bash .command.run` to repeat just this one task.

> **Mirza: Every task cooks in its own small kitchen and leaves everything standing there.**
>
> Something burned? Do not ask the whole restaurant. Go into that one kitchen and read the note on the wall: .command.err.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-work-folder)

## One becomes three.

A small table holds three greetings. The same step runs three times, side by side. You did not write a loop.

> **Mirza: Three letters in the postman’s bag, three doorbells. Nobody tells him to ring three times.**
>
> The table is the bag. One more line, one more doorbell.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-many-inputs)

## Add two, run two.

The new table has five greetings. Three were done before. With `-resume`, only the two new ones run. The gold frames are the ones it remembered.

Delete `-resume` and run again. Watch what it costs.

When it runs again although you changed nothing, look for these: the input file was touched, so its time changed; the work folder was cleaned; you started from another folder, where the diary `.nextflow` is not; or the tool image has a new tag. On some shared disks the times are unreliable. There `process.cache = 'lenient'` compares only path and size. To find the culprit, run twice with `-dump-hashes` and compare the two logs.

> **Mirza: Two more guests arrive. You lay two more plates and do not wash up the whole table.**
>
> But if somebody moves a plate, it counts as new. Nextflow looks very closely.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-resume)

## Four steps in a row.

Write each greeting, turn it into capitals, collect them in one file, and let a small animal say it.

The first two steps run once for each greeting. The last two wait for everyone. Add `--character tux` and run it again.

> **Mirza: Everybody writes a wish, somebody collects the papers, one person reads them aloud.**
>
> Writing happens at the same time. Reading aloud waits for the slowest pen.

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

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-whole-pipeline)

## Part 2. Set it up your way

Settings live in their own file, so nobody has to touch the pipeline.

[The original lesson](https://training.nextflow.io/3.8.2/nextflow_run/02_configure_pipeline/)

## The settings file.

Nextflow reads nextflow.config by itself. The first lines say which box of tools to use and how much room each task gets.

The underlined words can be tapped. Turn [Docker](https://docs.docker.com/get-started/) off and see what happens.

Settings can come from several places, and the closer one wins. From weak to strong: `~/.nextflow/config` for all your runs, `nextflow.config` beside the pipeline, `nextflow.config` in the folder where you start, a file given with `-c`, and last what you type on the command line with two dashes. If a value surprises you, `nextflow config` prints the final mixture before anything runs.

> **Mirza: The lamp does not burn. Before you call the electrician: is the switch on?**
>
> Turn Docker off once on purpose. Next time you know this darkness.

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

Also try: `true` → `false`; `1` → `2`; `turkey` → `tux | stegosaurus | cow`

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

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-settings)

## Defaults save typing.

These values are used when you do not say anything else. Choose another animal.

> **Mirza: In your café you get tea with one sugar if you say nothing.**
>
> Say “two”, and you get two. What you say aloud beats what they think.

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

Also try: `true` → `false`; `1` → `2`; `turkey` → `tux | stegosaurus | cow`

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-defaults)

## One name for many settings.

A profile is a bundle of settings. Most pipelines have one called test, with small data. Always run it first.

> **Mirza: The dishwasher has a button “glasses”. Heat, time and water, all in one word.**
>
> Press “test” first: a small wash with one spoon. If the kitchen floods, only the spoon is wet.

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-profile)

## A machine without Docker.

A second settings file changes only what is different there. This one switches to Conda and gives each task more memory. Pass it with `-c`.

> **Mirza: At grandmother’s the stove is gas. You take a note for that stove, not a new cookbook.**
>
> -c is that note: only what is different there.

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-another-machine)

## Send your exact values to a friend.

Put the inputs in a small file and pass it with `-params-file`. Your friend gets the same run, without a long command.

> **Mirza: “A bit of this, a bit of that” dies with the cook. A list lives on.**
>
> Send your friend the list of all values. Then the soup tastes the same on the other side of the world.

``` bash
nextflow run main.nf -params-file test-params.yaml
```

``` yaml
# Save as test-params.yaml, then: nextflow run main.nf -params-file test-params.yaml
input: data/greetings.csv
batch: yaml
character: stegosaurus
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-share-settings)

## A copy, or only a pointer?

By default the results folder holds pointers to the work folder. That saves space, but if you clean the work folder, the results are gone.

Tap symlink to change it to copy.

> **Mirza: A sign says “cake in the kitchen”. Somebody tidies the kitchen. Now you have a sign.**
>
> symlink is the sign, copy is the cake. Take the cake.

``` groovy
params {
    input = 'data/greetings.csv'
}

workflow.output.mode = 'symlink'
```

Also try: `symlink` → `copy`

``` groovy
// Add this to nextflow.config. It counts where the output block does not name a mode
outputDir = 'results'
workflow.output.mode = 'copy'
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-keep-results)

## Part 3. Look after your runs

See where the time went, find old runs, and clean up safely.

[The original lesson](https://training.nextflow.io/3.8.2/nextflow_run/03_manage_executions/)

## Where did the time go?

Add `-with-timeline` and Nextflow draws every task as a bar. A long lonely bar is where to look first. With `-with-report` you also see memory and errors.

> **Mirza: Six people wait for dinner, and the rice needs an hour. Cutting the salad faster helps nobody.**
>
> Look for the longest bar. That is the rice.

``` bash
nextflow run main.nf --input data/greetings.csv -with-timeline
```

``` bash
nextflow run main.nf -with-timeline timeline.html -with-report report.html -with-trace trace.txt

# The slowest tasks, without opening a browser
column -t -s "$(printf '\t')" trace.txt | head
```

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-timeline)

## It keeps a diary.

nextflow log lists every run, with a name. The folders in the picture are what each run left behind. The last one used `-resume`, so it left nothing new.

> **Mirza: “When did we eat fish last?” The calendar on the fridge knows it. We argue.**
>
> nextflow log is the calendar. Each run even gets a funny name of its own.

``` bash
nextflow log
```

``` bash
nextflow log                        # every run, with its name
nextflow log last                   # the task folders of the last one
nextflow log last -f name,status,duration,peak_rss
```

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-history)

## Rehearse before you delete.

Old work folders fill the disk. With `-n`, Nextflow only shows what it would remove. Nothing happens yet.

> **Mirza: You say aloud what you will throw away, and somebody shouts “not that one!”**
>
> -n is saying it aloud. It costs nothing and has saved many old jackets.

``` bash
nextflow clean -before elegant_panini -n
```

``` bash
nextflow log                        # choose a run name from this list
keep=$(nextflow log -q | tail -1)   # here: the newest run

nextflow clean -before "$keep" -n   # -n only shows what would go
```

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-rehearse)

## Now really delete.

Change `-n` to `-f`. The orange folders go. You cannot resume those runs any more, and results that were only pointers are lost with them.

> **Mirza: The bin lorry does not come back when you wave.**
>
> Take the results out first, real copies. Then -f, and wave.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-clean-up)

## Part 4. Run somebody else’s pipeline

Many tested pipelines are on [GitHub](https://github.com/), ready to use.

[The original lesson](https://training.nextflow.io/3.8.2/nextflow_run/04_remote_repositories/)

## No download button.

Give the address of a repository instead of a file. Nextflow fetches it, keeps a copy, and runs it.

> **Mirza: You order a dish by street and name: that shop, that dish. The first time you wait for the delivery.**
>
> The second time it already stands in your fridge.

``` bash
nextflow run nextflow-io/hello
```

``` bash
nextflow run nextflow-io/hello      # fetch from GitHub and run
nextflow list                       # what has been fetched
nextflow info nextflow-io/hello     # where the copy is, and which versions exist
```

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-from-github)

## Say which version.

Without `-r` you get whatever is newest today. With `-r v1.3` you get the same code next year too. Write it in your paper.

It counts for this one run only. Next time, say it again.

> **Mirza: “The blue bus” is no address, there is a new blue bus every year. “Bus 13” is one.**
>
> -r v1.3 is the number on the bus. Write it down for the people who follow you.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb#scrollTo=section-pin-a-version)

## Now on your own computer

You need Bash and [Java 17](https://dev.java/) or newer, on macOS or Linux. On Windows, use WSL. For the last step you also need Docker or [Conda](https://docs.conda.io/). Then type:

``` bash
curl -s https://get.nextflow.io | bash
chmod +x nextflow
./nextflow info

git clone --depth 1 --branch 3.8.2 https://github.com/nextflow-io/training
cd training/nextflow-run
../../nextflow run 1-hello.nf --input 'Hello World!'
```

If you do not want to install anything, the [official training](https://training.nextflow.io/3.8.2/nextflow_run/) opens a ready computer in your browser. The first real one to try after this is [nf-core/demo](https://nf-co.re/demo).

Ready to make your own? [Build a pipeline](https://arashabadi.github.io/patoq/en/nextflow-build.html).

Or stay with ready pipelines and [bring your own samples](https://arashabadi.github.io/patoq/en/nextflow-real.html).

## Where this comes from

The order of the lessons and the greeting example come from [Nextflow Run](https://training.nextflow.io/3.8.2/nextflow_run/) and [Hello Nextflow](https://training.nextflow.io/3.8.2/hello_nextflow/), version 3.8.2, by the Nextflow community. We shortened them, wrote them in our own words, translated them into Persian and made them interactive. Nextflow and Seqera did not check or approve this version.

The four Nextflow pages are shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), the same licence as the original. You may share and change them for non-commercial use, with credit and the same licence. The rest of the book has its own licence.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Take the second column of the table instead of the first.**

  ``` default
  - line[0]
  + line[1]
  ```

  The files are now called English, French and Spanish. The pipeline finished without a complaint.

  A wrong column gives a clean run and a wrong result. Green does not mean right.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/nextflow-run.ipynb) also runs in Jupyter. The files are in [`2-nextflow-run/code/`](https://github.com/arashabadi/patoq/tree/main/book/3-nextflow/2-nextflow-run/code). To make the room for it, use `tools/envs/nextflow.yml`. We ran them with Bash 3.2, Nextflow 26.10.9, Java 17.
