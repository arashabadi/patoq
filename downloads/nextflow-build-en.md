---
title: "Build it"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/nextflow-build.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/nextflow-build.html>

# Build your own pipeline

Six small parts, one growing example. Tap the underlined words in the code and the picture above it answers. If you have never run a pipeline, [begin here](https://arashabadi.github.io/patoq/en/nextflow-run.html).

## Part 1. One step

Script, input, output. That is a [process](https://docs.seqera.io/nextflow/process).

[The original lesson](https://training.nextflow.io/3.8.2/hello_nextflow/01_hello_world/)

## Wrap a command.

The three quotes hold a normal terminal command. Around it you say what file will come out. The workflow at the bottom calls the step.

A process has a fixed shape: first directives such as `cpus 4` or `container '…'`, then `input:`, `output:` and `script:`. The script is normal Bash unless its first line says otherwise, for example `#!/usr/bin/env python3`. The output is a promise. If the file does not exist when the command ends, Nextflow stops with “Missing output file(s)”, even if the tool itself was happy.

> **Mirza: “I will bring a salad.” At the door everybody looks into your bag for a salad.**
>
> output is that promise. Come with a cake, and Nextflow does not let you in, although it is a good cake.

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

Also try: `Hello World!` → `Salam! | Hola!`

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

What it printed when we ran it:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `a-process.nf` [elegant_sinoussi] - revision: efa4d618f2
[cf/0bed87] Submitted process > sayHello
written: ~/nextflow-build/work/cf/0bed87bd63b0cbb3cf4f3742f71a2b/output.txt
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-a-process)

## Leave a gap for the input.

Write greeting where the words were. Its value comes from params, which you can change in the terminal with `--input`.

Two kinds of gaps look alike in the script. `${greeting}` belongs to Nextflow and is filled before the command starts. A variable of Bash itself must be protected with a backslash: `\${HOME}`. When a run stops with “is not defined” (older versions say “No such variable”), this is almost always the reason. [Whose dollar is it?](https://arashabadi.github.io/patoq/en/bash-groovy.html#two-kinds-of-dollar) shows it step by step.

> **Mirza: A birthday card: “Dear \_\_\_\_”. One card for everybody, the name comes later.**
>
> Leave the gap empty, and grandmother gets a card for “greeting”.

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

Also try: `Hola mundo!` → `Salam! | Hello!`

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

What it printed when we ran it:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `an-input.nf` [admiring_faggin] - revision: 7c37589fa5
[7f/19013f] Submitted process > sayHello
Hola mundo!
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-an-input)

## Say what is worth keeping.

publish names a result. output says where it goes. Everything else stays in the work folder.

> **Mirza: After cooking, only the dish goes to the table. The peel stays in the kitchen.**
>
> publish carries the dish. The work folder is full of peel, and that is fine.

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

Also try: `copy` → `symlink`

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

What it printed when we ran it:

``` default
N E X T F L O W  ~  version 26.10.9
Launching `an-output.nf` [extravagant_banach] - revision: 2a8aac6357
[52/ee2ac4] Submitted process > sayHello

Outputs:

  ~/nextflow-build/results

  first_output: hello_world/output.txt
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-an-output)

## Part 2. Channels

How many things travel, and in what packets.

[The original lesson](https://training.nextflow.io/3.8.2/hello_nextflow/02_hello_channels/)

## A queue of things.

Put three things in a [channel](https://docs.seqera.io/nextflow/channel) and the step runs three times. The order is not promised, because they run together.

Give each result its own name, or they will cover each other.

> **Mirza: Three people leave the bakery with a bag each. Nobody promised who gets home first.**
>
> Write a name on every bag, or two families eat the same bread.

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

Also try: `'output.txt'` → `"${greeting}-output.txt"`; `'Hello', 'Bonjour', 'Hola'` → `'Hello'`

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-a-channel)

## A list is one packet.

This is a mistake everybody makes. A whole list goes in as one thing. An operator changes what is in the channel: flatten opens the packet.

Six operators carry you very far. `map` changes each item. `filter` keeps some. `flatten` opens a packet and `collect` closes one. `join` brings two channels together by a shared name, such as the sample. `groupTuple` gathers everything that has the same name. Put `.view()` between any two of them and you see exactly what travels there.

> **Mirza: You send three letters in one envelope and wonder why the postman rang only once.**
>
> flatten opens the envelope, so each letter goes its own way. collect puts them back into one.

``` groovy
workflow {
    greetings_array = ['Hello', 'Bonjour', 'Hola']

    greeting_ch = channel.of(greetings_array)
                         
    sayHello(greeting_ch)
}
```

Also try: `` → `.flatten()`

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-open-the-packet)

## Start from a table.

Real work begins with a sample sheet. Open the file, cut it into rows, pick a column. Turn each line off and see why you need it.

If you are lost, add .view() at the end. It prints what is in the channel.

In real pipelines a name travels with its files, so that they are never mixed up. You will see this everywhere: `tuple val(meta), path(reads)`. Here `meta` is a small card, for example `[id: 'mouse_1', single_end: false]`, and `reads` are the files. Newer code can write the same with records and types, `record(id: String, reads: Path)`, which became stable in version 26.10. Both say: the card and the files stay together.

> **Mirza: You read a shopping list line by line and see only the second word: milk, bread, soap.**
>
> Open, cut into lines, pick a column. Three small moves instead of one clever one.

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

Also try: `.splitCsv()` → `// .splitCsv()`; `.map { line -> line[0] }` → `// .map { line -> line[0] }`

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-from-a-table)

## Part 3. Join the steps

The result of one is the input of the next.

[The original lesson](https://training.nextflow.io/3.8.2/hello_nextflow/03_hello_workflow/)

## Point to the last result.

sayHello.out means: whatever comes out of sayHello. Give it to the next step and they are joined. You never say when to start.

> **Mirza: “I start when you are ready.” Two people who say that need no clock.**
>
> .out is the hand that passes the cup. No cup, no start.

``` groovy
workflow {
    greeting_ch = channel.fromPath('data/greetings.csv')
                         .splitCsv()
                         .map { line -> line[0] }

    sayHello(greeting_ch)
    convertToUpper(sayHello.out)
}
```

Also try: `greetings.csv` → `greetings-extended.csv`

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-next-step)

## Wait for everyone.

Some steps need all the results at once, like an average. collect() gathers them into one packet.

> **Mirza: You cannot say who came first in the race before the last runner is home.**
>
> Every step that compares or counts everybody must wait. collect() is the finish line.

``` groovy
workflow {
    sayHello(greeting_ch)
    convertToUpper(sayHello.out)
    collectGreetings(convertToUpper.out)
}
```

Also try: `` → `.collect()`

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-wait-for-all)

## Two in, two out.

A step may take several inputs, in the same order as you call them. Use emit to give each output a name, then pick it: collectGreetings.out.report.

> **Mirza: Two bags from one shop. “The left one” works until somebody turns around.**
>
> emit writes on the bags: vegetables, eggs. Please do not sit on “eggs”.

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

Also try: `monday` → `tuesday`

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-two-outputs)

## Part 4. Modules

One step, one file.

[The original lesson](https://training.nextflow.io/3.8.2/hello_nextflow/04_hello_modules/)

## Move it, do not copy it.

Put each step in its own file and bring it back with include. Your next pipeline can use the same file. Repair it once, and it is repaired everywhere.

Many modules are already written. Look in [nf-core](https://nf-co.re/modules) before you write a new one.

Since version 26.04 you can also fetch ready modules from a registry: `nextflow module search bwa` looks for them and `nextflow module install nf-core/bwa/mem` puts one into your project. Then you write `include { BWA_MEM } from 'nf-core/bwa/mem'`. Read its small description first: which files it expects, which it gives back, and which version of the tool is inside.

> **Mirza: Salt in its own jar is good for soup and for cake. Salt mixed into the soup is good for soup.**
>
> One step, one file. Then two pipelines can reach for the same jar.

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-one-file-each)

## Part 5. Containers

Bring the tool with the step.

[The original lesson](https://training.nextflow.io/3.8.2/hello_nextflow/05_hello_containers/)

## Error 127.

The pipeline works for its author, and fails for you. The tool cowpy is not on this computer.

One line in the [module](https://docs.seqera.io/nextflow/module) names a box that already has it. One line in the settings lets Nextflow use boxes. It fetches the box, puts your files in, runs the step and leaves.

> **Mirza: You call the dog, and nothing comes. Perhaps you have no dog.**
>
> 127 is a very honest number: I looked in every room, there is no such tool.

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

Also try: `false` → `true`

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

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-command-not-found)

## Part 6. Settings for every place

The pipeline stays. The place changes.

[The original lesson](https://training.nextflow.io/3.8.2/hello_nextflow/06_hello_config/)

## From laptop to cluster.

Change local to slurm. Nextflow now writes the job files for the cluster and sends them. Compare how the five greetings move.

Ask for enough memory, not for all of it. Run once with `-with-report` and read what was really used.

Three lines on a process keep a cluster happy: `cpus 4`, `memory '8 GB'`, `time '2h'`. Use the number in the script as well, `bwa mem -t ${task.cpus}`, or the tool will use one core while you pay for four. To set them for many steps at once, give steps a label and write `withLabel: heavy { memory = '32 GB' }` in the settings file.

> **Mirza: A table for four, please. Ask for forty, and you wait until midnight.**
>
> Ask for two, and somebody sits on the floor. A small test tells you how many you are.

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

Also try: `local` → `slurm`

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-where-to-run)

## Give each place a name.

Now the whole choice is one word. Tap it and go through the three.

> **Mirza: Glasses for reading, glasses for the sun. You do not grind new lenses at the beach.**
>
> One word, and everything fits the place. But look which pair you wear before a long drive.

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

Also try: `my_laptop` → `univ_hpc | test`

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-profiles)

## Now yours

Take one thing you do again and again, and make it a step.

## Your script, inside a step.

Keep your [Python](https://www.python.org/) or R script in a folder called bin, beside main.nf, and make it executable. Every step can then call it by name.

The conda line gives this step its own tools. Your notebook can stay for looking and drawing.

> **Mirza: Try the new lamp on the table before you hang it on the ceiling.**
>
> A script that fails alone also fails in the pipeline, only higher up and with a ladder.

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

Also try: `cell_type` → `sample`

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

What it printed when we ran it:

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

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb#scrollTo=section-your-script)

## With a coding agent beside you

If you use an agent, [give it the Nextflow skills](https://arashabadi.github.io/patoq/en/nextflow-intro.html#skills) first. Then ask for small things, one at a time:

``` text
Turn count_cells.py into one Nextflow module.
Input: a CSV file. Output: a CSV of counts.
Give it a conda line, a small test, and nothing else.
Run the test and show me the result before you go on.
```

Read what it wrote. Run it on three samples that you know well. Commit it to [Git](https://git-scm.com/book/en/v2). Then ask for the next step.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Let the filter keep everything above 5.**

  ``` default
  - n > 10
  + n > 5
  ```

  Mouse 2 with its 7 now passes as well.

  A filter decides which samples you will ever see again. Print what it drops at least once.

- **Replace the tool inside the second step: rev writes a line backwards.**

  ``` default
  - tr '[a-z]' '[A-Z]'
  + rev
  ```

  “olleH” comes out. The first step and the road between them did not change.

  Because each step has a fixed shape, you can exchange one tool and keep the rest. That is what makes a pipeline live for years.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/nextflow-build.ipynb) also runs in Jupyter. The files are in [`3-nextflow-build/code/`](https://github.com/arashabadi/patoq/tree/main/book/3-nextflow/3-nextflow-build/code). To make the room for it, use `tools/envs/nextflow.yml`. We ran them with Bash 3.2, Conda 25.11, Nextflow 26.10.9, Java 17.

## Try it yourself

Write a pipeline with two steps. The first counts the lines of each text file in a folder. The second puts all the counts in one table.

Then add one more file and run it with `-resume`. If only one count is new, you have understood it.

## Where this comes from

The order of the lessons and the greeting example come from [Nextflow Run](https://training.nextflow.io/3.8.2/nextflow_run/) and [Hello Nextflow](https://training.nextflow.io/3.8.2/hello_nextflow/), version 3.8.2, by the Nextflow community. We shortened them, wrote them in our own words, translated them into Persian and made them interactive. Nextflow and Seqera did not check or approve this version.

The four Nextflow pages are shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), the same licence as the original. You may share and change them for non-commercial use, with credit and the same licence. The rest of the book has its own licence.
