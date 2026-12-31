---
title: "What it is"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/nextflow-intro.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/nextflow-intro.html>

# A thousand samples. Ten steps each. Who keeps them in order?

That is the job [Nextflow](https://www.nextflow.io/) was made for. You bring the tools. It decides what runs, when, and where.

## First, a channel.

Let me show you a [qanat](https://www.waterhistory.org/histories/qanats/), a gently sloping underground tunnel that carries groundwater downhill in Iran. Drag the gold handle. See those vertical shafts? Think of access points along a water main.

> **Mirza: A blocked sink. You do not break the wall, you open the pipe at the nearest screw.**
>
> Between two steps you can look into the pipe: .view(). Mostly it is hair.

I’ve blocked one stretch. Where would you go down to clear it?

I’d use the nearest shaft. Now look at Nextflow. Each step passes its output through a [channel](https://docs.seqera.io/nextflow/channel). The channel carries data. The access points are my way of picturing where to look when something breaks.

A channel is a queue. Things enter one by one, and the next step takes each of them as soon as it arrives. So sample 7 may be finished with step three while sample 2 is still in step one. Nobody waits without a reason. There is also a second kind that holds one single value, such as the path of a genome, and can be read again and again without being used up.

<img src="figures/qanat-en.svg" style="width:62.0%" alt="A qanat bringing water from the mountain to a village" />

``` nextflow
// Look inside the channel at every step: nextflow run main.nf
workflow {
    channel.of(3, 1, 2)
        .view { n -> "enters: ${n}" }
        .map { n -> n * 10 }
        .view { n -> "after map: ${n}" }
}
```

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb#scrollTo=section-a-channel)

## Hour nine. It stops.

Before tools like this, many labs joined their steps with long scripts. If step nine failed, you often started again from step one.

> **Mirza: The ninth plate falls. Do you wash the first eight again? Of course not.**
>
> -resume looks at the clean plates and goes on with the ninth.

After fixing the error, I use [`-resume`](https://www.nextflow.io/docs/latest/cache-and-resume.html). Nextflow can reuse a matching cached task if its required outputs are still there.

How does it know what is finished? For every task Nextflow computes a fingerprint, a hash, from the script, the inputs and the box of tools. For an input file it looks at the full path, the size and the time of the last change. If the same fingerprint exists and the results are still in the work folder, the task is skipped. Change one letter in the script and that step runs again, with everything after it that receives new results. [The official page](https://docs.seqera.io/nextflow/cache-and-resume) lists every ingredient.

> **Mirza: You leave a bookmark. After the phone call you do not start the book again.**
>
> -resume is that bookmark. But if somebody changed page 40, you read again from page 40.

<img src="figures/restart-en.svg" style="width:62.0%" alt="Ten steps that stop in the middle" />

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb#scrollTo=section-the-old-pain)

## How it began.

[Paolo Di Tommaso](https://github.com/pditommaso) worked in [Cédric Notredame’s](https://cedricnotredame.blogspot.com/2021/09/nextflow-flowing-in-love-with-data.html) [lab](https://tcoffee.org/) at the [Centre for Genomic Regulation](https://www.crg.eu/en) in Barcelona. His colleagues were trying to run each other’s scripts. [Here’s how Paolo tells the story](https://elifesciences.org/labs/d193babe/the-story-of-nextflow-building-a-modern-pipeline-orchestrator).

> **Mirza: Most good kitchen tools were invented by somebody who was tired of peeling.**
>
> Nextflow began in the same way: with colleagues who wanted their nights back.

The [Nextflow paper](https://doi.org/10.1038/nbt.3820) came out in 2017. Today you can explore workflows that people build and review together at [nf-core](https://nf-co.re/).

By 2026 the newest version can hold [an AI agent](https://seqera.io/blog/agentic-nextflow/) as one step. We will come to that.

<img src="figures/story-en.svg" style="width:62.0%" alt="The story of Nextflow from 2013 to 2026" />

## It does not play. It conducts.

Nextflow does not analyse your data. Your tools do that, in Python, R, Bash or anything else.

> **Mirza: The conductor makes no sound. But take him away, and the trumpet starts during the lullaby.**
>
> If the violin is out of tune, he does not repair it. That is still your job.

Its job is orchestration: who starts first, who waits, what can run together, and what to do when something fails. Pull the samples up to a thousand.

You never write “do these at the same time”. You only say that one step needs what another makes. From that Nextflow sees which tasks do not depend on each other and starts as many as your machine can carry. This is why the order of the lines on the screen changes from run to run. If your result depends on that order, the pipeline has a bug.

> **Mirza: In a good kitchen nobody says “chop now”. Everybody starts as soon as their ingredients are on the table.**
>
> The cook of the sauce waits for the tomatoes, not for a bell. Nextflow looks at who needs what and lets the rest run.

<img src="figures/hands-en.svg" style="width:62.0%" alt="Commands typed by hand and with Nextflow" />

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb#scrollTo=section-orchestration)

## A small language for one job.

You describe the steps in a small language made only for this. Such a language is called a DSL. It grew out of [Groovy](https://groovy-lang.org/), a relative of Java.

So one file speaks two languages. Outside it is Groovy: what goes in, what comes out, who waits for whom. Inside `script:` it is Bash: the command that does the work. Most of the strange mistakes live on the border between them, where `${x}` belongs to Nextflow and `\${x}` to Bash. That is why our lesson [Read Bash and Groovy](https://arashabadi.github.io/patoq/en/bash-groovy.html) teaches the two together, and only as much as you need to read a pipeline.

> **Mirza: On a building site they say “two up, one left”, and it is enough.**
>
> A small language for one job. Nobody writes love letters in it. I have tried.

[Java](https://dev.java/) has an old promise: write once, run anywhere. Any computer with a recent Java can run Nextflow. That is one reason it travels so well.

But this covers only Nextflow itself. Your own tools still have to be there. For them we use [Conda](https://docs.conda.io/) or [Docker](https://docs.docker.com/get-started/).

<img src="figures/jvm-en.svg" style="width:62.0%" alt="One program running on different machines" />

## Same page, three machines.

Start on your laptop with three samples.

> **Mirza: The same song at home, on the bus, in a stadium. You change the loudspeaker, not the song.**
>
> The pipeline is the song. The config is the loudspeaker.

Move the same file to a cluster when three become three hundred.

Or to the cloud. What you do stays in one file. Where it runs stays in another. That separation is the heart of the design.

<img src="figures/anywhere-en.svg" style="width:62.0%" alt="The same pipeline on a laptop, a cluster and the cloud" />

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb#scrollTo=section-one-pipeline-many-places)

## Five words are enough to start

**[Process](https://docs.seqera.io/nextflow/process)** One step. It has an input, an output and a script.

**[Channel](https://docs.seqera.io/nextflow/channel)** The road between two steps. Things travel through it one by one.

**[Workflow](https://docs.seqera.io/nextflow/workflow)** The drawing that says which step is joined to which.

**[Config](https://docs.seqera.io/nextflow/config)** The settings: where to run, how much memory, which box of tools.

**Work folder.** Every task gets its own small folder there. When something breaks, you look inside it.

## Learn these four beside it.

**Conda** first. Two projects often need two versions of the same tool. On one shared shelf, they fight.

> **Mirza: One brings the tools, one the box, one the diary, one the post office.**
>
> Conda, Docker, Git, GitHub. Do not invite all four on the first evening.

Conda gives each project its own room. One line makes a room, one line goes in.

**Docker** goes further and packs the whole room into a [box you can send](https://arashabadi.github.io/patoq/en/integrated-platforms.html#devops-for-bioinformatics). **Git** [remembers every version](https://arashabadi.github.io/patoq/en/computer_science_fundamentals.html#git) of your code. **GitHub** keeps a copy online, so others can use it.

Each of these four has its own place in this book now: [the terminal](https://arashabadi.github.io/patoq/en/terminal.html), [Git and GitHub](https://arashabadi.github.io/patoq/en/git-github.html), and [Conda and Docker](https://arashabadi.github.io/patoq/en/conda-docker.html). If a word on this page feels new, spend half an hour there first. Nextflow stands on all of them.

<img src="figures/rooms-en.svg" style="width:62.0%" alt="Two projects sharing one shelf or having their own rooms" />

## The first lines to type

``` bash
# a room for one project
conda create -n cells python=3.12
conda activate cells

# remember this version
git init
git add .
git commit -m "First version"
```

## A way of working we suggest.

Ask your question in plain words. A coding agent such as OpenCode, Codex or Claude Code turns it into small Nextflow modules. The model behind it may be online, or run on your own computer, so private data can stay at home.

> **Mirza: A very fast kitchen help. It cuts everything you point at. Also your sleeve.**
>
> So point well, stay beside it, and taste with a dish whose taste you know.

The agent does not run your study from its memory. It writes files into a [Git repository](https://git-scm.com/book/en/v2), where you can read every line.

Then come the checks: a small test, a small dataset, and you. If something is wrong, it goes back.

Only then does Nextflow run it, on a laptop or on a cluster. A notebook is still the best place to explore. When a cell of the notebook becomes something you repeat, move it into a module.

<img src="figures/layers-en.svg" style="width:62.0%" alt="From a question to a run, layer by layer" />

## An agent as one step.

Since version 26.10, a step may also be an agent. A normal step follows your script. An agent reads an instruction and decides how to do it.

It may only use the tools you list, and its answer must have the shape you ask for. With `-resume`, old answers are replayed and the model is not asked again.

This is still a preview and may change. Use an agent only where judgement is needed. For everything else a plain script is cheaper and gives the same answer every time. [Read the guide](https://docs.seqera.io/nextflow/agent).

> **Mirza: You let the new colleague sort the post, but not sign the contracts.**
>
> A list of what he may touch, a form for the answer, and for “I am not sure” a person.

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

Also try: `` → `-resume`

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

We have not run this one: it needs a model and its key.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb#scrollTo=section-agents)

## Teach your coding agent Nextflow

The makers of Nextflow share 28 [skills](https://github.com/seqeralabs/nextflow-plugin): short guides that a coding agent reads before it works. They cover building, testing, repairing and moving old pipelines. They are open source (Apache 2.0) and work with Claude Code, Codex, Cursor and OpenCode.

``` bash
npx skills add seqeralabs/nextflow-plugin
```

Seqera also has its own assistant, [Co-Scientist](https://docs.seqera.io/platform-cloud/seqera-ai/), in the terminal and on its website. It needs an account.

Now [run your first pipeline](https://arashabadi.github.io/patoq/en/nextflow-run.html).

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Allow only one task at a time.**

  ``` default
  - process work {
  - 
  + process work {
  +     maxForks 1
  + 
  ```

  The same ten lines come, but it takes about ten seconds of waiting, one after the other.

  Nextflow ran things side by side without being asked. Knowing what may run together is your part of the design.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/nextflow-intro.ipynb) also runs in Jupyter. The files are in [`1-nextflow-intro/code/`](https://github.com/arashabadi/patoq/tree/main/book/3-nextflow/1-nextflow-intro/code). To make the room for it, use `tools/envs/nextflow.yml`. We ran them with Nextflow 26.10.9, Java 17.

## Read the source

- [Nextflow enables reproducible computational workflows](https://doi.org/10.1038/nbt.3820)

  Di Tommaso and others. Nature Biotechnology, 2017

  The original paper. Short.

- [The nf-core framework for community-curated bioinformatics pipelines](https://doi.org/10.1038/s41587-020-0439-x)

  Ewels and others. Nature Biotechnology, 2020

  How people build pipelines together.

- [The story of Nextflow: Building a modern pipeline orchestrator](https://elifesciences.org/labs/d193babe/the-story-of-nextflow-building-a-modern-pipeline-orchestrator)

  Paolo Di Tommaso. eLife Labs, 2021

  The story, told by the person who started it.

- [Making Agentic Data Analysis Reproducible and Scalable with Nextflow](https://seqera.io/blog/agentic-nextflow/)

  Paolo Di Tommaso. Seqera, 2026

  Why agents became a step in the pipeline.

## Where this comes from

The order of the lessons and the greeting example come from [Nextflow Run](https://training.nextflow.io/3.8.2/nextflow_run/) and [Hello Nextflow](https://training.nextflow.io/3.8.2/hello_nextflow/), version 3.8.2, by the Nextflow community. We shortened them, wrote them in our own words, translated them into Persian and made them interactive. Nextflow and Seqera did not check or approve this version.

The four Nextflow pages are shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), the same licence as the original. You may share and change them for non-commercial use, with credit and the same licence. The rest of the book has its own licence.
