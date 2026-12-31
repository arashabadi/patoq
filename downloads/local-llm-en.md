---
title: "A model of your own"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/local-llm.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/local-llm.html>

# Can an AI live in my laptop, without the internet?

Yes. A language model is a file, and some of these files are free. This page shows what fits, why it gets slow, why it forgets, and which work you may give it. You need no maths, only a little patience and some free gigabytes.

## Why keep one at home?

Most days a large model on somebody’s server is better and faster. A garden does not replace the market either. Still, there are good reasons to grow something at home.

- **Nothing leaves the house.** Patient data, an unpublished table, a review you promised to keep secret: with a model on your own computer the text stays there. First ask if the rules of your hospital or university allow even that.
- **It works without the internet,** on a train, in a village, or on a day when the net is down.
- **It does not change overnight.** A service can be replaced or closed. The file on your disk is the same next year, so an analysis can be repeated.
- **You learn how it works.** That helps with every other model too.

And reasons against it: a weak computer, a hard task, a deadline. A small model writes a clean short script, sorts notes and explains an error. It gets lost in a large project, and it tells you so with full confidence.

## Will it fit?

A model is a very long list of numbers, called weights. “9B” means nine billion of them. To answer you, the computer must hold the whole list in its memory, beside the system, the browser and your talk.

With 16 bits for each number, nine billion of them need 18 GB. That does not go into a computer with 16.

> **Mirza: A piano fits through the door only without its legs. You screw them off, and it still plays.**
>
> Weights times bits, divided by eight. Do this sum before you download for two hours.

Write each number with about 5 bits, and the file shrinks to 5.5 GB. Now there is room. If your computer has a graphics card, its own memory counts, because that is where the work is fast. On a Mac with an M chip both share one memory.

Never fill it to the edge. When memory runs out, the computer writes to the disk, everything crawls, and the disk wears.

<img src="figures/own-fit-en.svg" style="width:62.0%" alt="A model, a talk and a browser share the memory" />

**How large is the file?**

``` math
G = \frac{n \times b}{8}
```

Billions of weights, times the bits of each. Eight bits are one byte, so divide by eight.

- $`n`$: How many billion weights. The “9” in 9B.
- $`b`$: How many bits each weight may use.
- $`8`$: Eight bits make a byte. It was always so.
- $`G`$: The size in gigabytes. Compare it with your memory!

``` python
memory = 16
others = 5
talk = 1.5
models = [("9 billion, 16 bits each", 9, 16), ("9 billion, about 5 bits", 9, 4.9),
          ("27 billion, about 5 bits", 27, 4.9), ("4 billion, about 5 bits", 4, 4.9)]


def size(billions, bits):
    return billions * bits / 8


assert size(8, 8) == 8
for name, billions, bits in models:
    need = size(billions, bits) + talk + others
    print(f"{name}: file {size(billions, bits):.1f} GB, all together {need:.1f} of {memory}:", "fits" if need <= memory else "too large")
```

What it printed when we ran it:

``` default
9 billion, 16 bits each: file 18.0 GB, all together 24.5 of 16: too large
9 billion, about 5 bits: file 5.5 GB, all together 12.0 of 16: fits
27 billion, about 5 bits: file 16.5 GB, all together 23.0 of 16: too large
4 billion, about 5 bits: file 2.5 GB, all together 8.9 of 16: fits
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-will-it-fit)

## The same numbers, with a coarser ruler.

Making the numbers shorter is called quantization. Think of a ruler. With many lines on it you read 7.3 centimetres, with few lines you say “about 7”. Each weight jumps to the nearest line.

> **Mirza: “About two spoons of sugar” still makes good tea. “Some white powder” does not.**
>
> Rounding is fine until the recipe falls apart. For most models that is below 4 bits.

With 4 bits there are only 15 lines. The numbers in our code are then wrong by about 9%, and the model still speaks well, because the small mistakes go in all directions. Each little group of weights gets a ruler of its own, so one giant does not spoil the rest. File names tell you all this: [`Q4_K_M`](https://huggingface.co/docs/hub/en/gguf) means about 4 to 5 bits in such groups, and it is a good first choice.

With 2 bits, three lines are left, and it begins to talk nonsense. So if you must choose: a smaller model with good numbers is better than a large one with ruined numbers. The use of tools and strict forms breaks first.

<img src="figures/own-bits-en.svg" style="width:62.0%" alt="Weights rounded to fewer steps" />

``` python
import numpy as np

rng = np.random.default_rng(0)
weights = rng.normal(0, 0.02, (128, 32))


def pack(numbers, bits):
    top = 2 ** (bits - 1) - 1
    # Each small group gets its own ruler, so one large weight does not spoil all others
    ruler = np.abs(numbers).max(axis=1, keepdims=True) / top
    return np.round(numbers / ruler) * ruler


def error(bits):
    return np.sqrt(np.mean((pack(weights, bits) - weights) ** 2)) / weights.std()


assert error(8) < error(4) < error(2)
for bits in (8, 4, 2):
    print(f"{bits} bits: file {bits / 16:.0%} of the size, numbers off by {error(bits):.1%}")
```

What it printed when we ran it:

``` default
8 bits: file 50% of the size, numbers off by 0.5%
4 bits: file 25% of the size, numbers off by 9.5%
2 bits: file 12% of the size, numbers off by 64.6%
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-fewer-bits)

## A small desk, and everything on it.

Here is the greatest surprise: the model remembers nothing. For every answer the program lays the whole talk in front of it again: the instructions, your files, all that you both said. This is the context, and it lies on a desk of a fixed size.

> **Mirza: A brilliant clerk with no memory. Every morning you put the whole file on his desk again.**
>
> If the desk is full, the first pages lie on the floor. He does not mention it.

The desk costs memory. For each piece of a word (a token, about three quarters of an English word, and often less in Persian) the model keeps notes in every layer. In a well-known model with 8 billion weights this is 128 KB for one token. A talk of 32,768 tokens takes 4.3 GB, on top of the model.

So programs keep the desk small unless you ask. [Ollama gives only 4,000 tokens](https://docs.ollama.com/context-length) when the graphics memory is small. Put a long paper in, and its beginning falls off without a word. You then get a fine summary of the last pages.

<img src="figures/own-desk-en.svg" style="width:62.0%" alt="A talk that fills the desk" />

**What a long talk costs**

``` math
K = \frac{2 \times l \times h \times d \times c \times t}{10^{9}}
```

For each token two notes, in every layer and every head. Then times the length of the talk.

- $`t`$: How many tokens lie on the desk.
- $`l`$: The layers of the model. The text goes through all of them.
- $`h`$: The heads in each layer. Each one watches for something else.
- $`d`$: How many numbers one note has.
- $`2`$: A key and a value: what is it about, and what does it say.
- $`c`$: How many bytes each number takes.
- $`10^{9}`$: A billion bytes make one gigabyte.
- $`K`$: The memory for the talk, in gigabytes. It comes on top of the model.

``` python
# Llama 3.1 with 8 billion weights, from its public settings
layers, heads, width = 32, 8, 128
each_number = 2

# A key and a value for every layer: that is the 2 in front
one_token = 2 * layers * heads * width * each_number
assert one_token == 131_072

for tokens in (4_096, 32_768, 131_072):
    print(f"{tokens:>7,} tokens on the desk: {tokens * one_token / 1e9:.1f} GB")
```

What it printed when we ran it:

``` default
  4,096 tokens on the desk: 0.5 GB
 32,768 tokens on the desk: 4.3 GB
131,072 tokens on the desk: 17.2 GB
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-the-desk)

## Why do I wait?

Two things take time. First it reads all that lies on the desk, then it writes, one token after the other. Reading is quick, writing is slow. In our example it reads 300 and writes 30 in a second.

> **Mirza: A letter takes long because of three things: reading the old ones, thinking, and slow handwriting.**
>
> See which of the three it is. A faster pen does not help somebody who thinks for an hour.

Many models think before they answer. That is writing too, only hidden. Two thousand tokens of thinking cost more than a minute. For small tasks choose “low” or “off”, and test if the answers stay good.

> **Mirza: “Let me think about it,” says the waiter, and comes back after a minute with your water.**
>
> For water nobody has to think. Switch it off for small things.

And a long file in front costs time before the first word. Good programs remember what they have read, as long as you only add at the end. Change something at the beginning, and it reads everything again.

One more riddle: a model with 35 billion weights can be faster than one with 27. In the first, a “mixture of experts”, only about 3 billion work on each token, and the others have a day off. For each token all working weights must travel through the memory, and that road is the narrow place. So a big file is not always a slow one, but it always needs its room.

<img src="figures/own-time-en.svg" style="width:62.0%" alt="Where the seconds go" />

``` python
reading, writing = 300, 30


def seconds(read, thought, answer):
    return read / reading + (thought + answer) / writing


print(f"short question, short answer: {seconds(200, 0, 300):.0f} s")
print(f"the same, but it thinks first: {seconds(200, 2000, 300):.0f} s")
print(f"with a long file in front: {seconds(12000, 0, 300):.0f} s")

# For each piece it must carry all working weights through the memory once
road = 120
for name, working in {"all 27 billion weights work": 16.5, "35 billion, but 3 of them work": 1.8}.items():
    assert working < road
    print(f"{name}: at most {road / working:.0f} pieces a second")
```

What it printed when we ran it:

``` default
short question, short answer: 11 s
the same, but it thinks first: 77 s
with a long file in front: 50 s
all 27 billion weights work: at most 7 pieces a second
35 billion, but 3 of them work: at most 67 pieces a second
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-where-the-time-goes)

## Now ask it something.

The easiest way in is a program with a window: [LM Studio](https://lmstudio.ai/) or [Ollama](https://ollama.com/). You choose a model, wait for the download, switch the internet off and talk. If you like the [terminal](https://arashabadi.github.io/patoq/en/terminal.html), these lines do the same.

The last command matters for research. A program sends the question and gets a fixed form back, without a chat window. The temperature is 0, so the model takes its best guess each time, and `num_ctx` sets the size of the desk. The address is `localhost`: your own computer.

``` bash
# This needs Ollama: https://ollama.com. It downloads 3.3 GB, once
ollama pull qwen3.5:4b
ollama run qwen3.5:4b "Explain in one sentence what a UMI is."

# The same from a program: a fixed form, no luck, and enough room for the text
curl -s http://localhost:11434/api/generate -d '{
  "model": "qwen3.5:4b",
  "prompt": "Markers: CD3D, CD3E. Which cell type? Answer as JSON with the key cell_type.",
  "format": "json", "stream": false,
  "options": {"temperature": 0, "seed": 0, "num_ctx": 8192}
}'
```

We have not run this one: it needs a model on your own computer.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-ask-it)

## Which one shall I take?

This table gets old quickly. We read the sizes on 28 December 2026 in the [library of Ollama](https://ollama.com/library). “Memory” is our own estimate: the file, a talk of middle length and a little air.

| Model | File | Memory | For |
|----|----|----|----|
| `qwen3.5:4b` | 3.3 GB | 8 GB | A first try, short texts |
| `gemma4:e4b` | 6.6 GB | 12 GB | Text and pictures |
| `qwen3.5:9b` | 6.6 GB | 16 GB | Small scripts, notes, forms |
| `gemma4:26b` | 16 GB | 32 GB | Longer work, only some weights active |
| `medgemma2:e4b` | 6.6 GB | 12 GB | Medical text and pictures, for research and never for a diagnosis |
| `embeddinggemma` | 0.6 GB | 2 GB | Writes nothing. Finds texts with the same meaning |

Do not choose by the points on a poster. Take ten small tasks from your own week, with answers you know, and let two models do them. In Persian test more: many small models understand it better than they write it. And read the licence, because “free to download” does not always mean free for every use.

## “But I told you that!”

You begin with a rule: install nothing without asking me. Then you work for two hours.

> **Mirza: Grandpa tells the whole story of his journey. Where he put the keys, he does not know.**
>
> A summary is Grandpa. Keep the keys on a hook: a file that is read every time.

The desk fills up. Now the program either drops the oldest lines or lets the model write a summary of them ([OpenCode does this](https://opencode.ai/docs/compaction/), others too). In a summary the big picture stays and the small print goes. Your rule was small print.

Three things help, and none needs a larger model. Write rules and decisions into a file that is read at every start, such as `AGENTS.md` or `NOTES.md`. Begin a new talk for every task. And if everything was kept somewhere, the old lines can be searched and laid on the desk again. Our code looks for shared words. An embedding model also finds lines that mean the same with other words, and across two languages.

<img src="figures/own-forget-en.svg" style="width:62.0%" alt="Old lines fall off a small desk" />

``` python
import re

talk = ["Never install a package without asking me.", "The raw samples are in the folder raw.",
        "Keep cells with at least 200 genes.", "Figure 5 shows the lungs.",
        "Make the title larger.", "Now make it blue.", "Thanks, that looks good."]
room = 3
small = {"the", "a", "is", "in", "me", "it", "to", "now", "may", "i", "with", "at", "of"}


def words(line):
    return set(re.findall(r"[a-z]+", line.lower())) - small


question = "May I install a package to read the samples?"
desk = talk[-room:]
archive = sorted(talk, key=lambda line: len(words(line) & words(question)), reverse=True)

assert talk[0] not in desk
print("on the desk:", desk)
print("from the archive:", archive[:2])
```

What it printed when we ran it:

``` default
on the desk: ['Make the title larger.', 'Now make it blue.', 'Thanks, that looks good.']
from the archive: ['Never install a package without asking me.', 'The raw samples are in the folder raw.']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-it-forgets)

## Ten good steps make one bad day.

Give it tools, so that it can read files and run commands, and the chat becomes an agent. The program around the model that holds the tools, asks for permission and runs the tests is called a harness.

> **Mirza: Whisper a message through ten friends. Each one is careful, and the end is about a goat.**
>
> Let each friend repeat it aloud before he passes it on. That is a test after every step.

Say each step goes well in 95 of 100 cases. That sounds fine. After ten steps only 60% of the jobs are still without a mistake, after thirty 21%.

Now let every step be checked by something that is not the model, and let it try once more. Thirty steps then hold in 93%. A test, a type check, a look at `git diff`: these small things do more than a cleverer model. In one [experiment by its maker](https://itayinbarr.substack.com/p/honey-i-shrunk-the-coding-agent), the same small model solved 19% of the exercises in an ordinary harness and 46% in one built for small models.

So give small jobs: the goal, the files it may touch, and the command that proves it is done. Let it ask before it changes or installs something, and forbid what cannot be undone. And read “done” as “please check”.

<img src="figures/own-chain-en.svg" style="width:62.0%" alt="A chain of steps, with and without a check" />

**Will the whole chain hold?**

``` math
P = p^{n}
```

Every step must go well, so multiply the chances with each other.

- $`p`$: The chance that one step goes well.
- $`n`$: How many steps the job has.
- $`p^{n}`$: p times p times p, once for each step.
- $`P`$: The chance that nothing went wrong at all.

``` python
right = 0.95


def all_right(steps, tries=1):
    one = 1 - (1 - right) ** tries
    return one**steps


assert all_right(1) == right
for steps in (1, 10, 30):
    print(f"{steps:>2} steps: {all_right(steps):.0%} go through without a mistake,",
          f"{all_right(steps, tries=2):.0%} if each step is checked and may try once more")
```

What it printed when we ran it:

``` default
 1 steps: 95% go through without a mistake, 100% if each step is checked and may try once more
10 steps: 60% go through without a mistake, 98% if each step is checked and may try once more
30 steps: 21% go through without a mistake, 93% if each step is checked and may try once more
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-ten-steps)

## Always the same answer is not the right answer.

Say you let the model name two hundred groups of cells. Before you trust it, take twenty that an expert has named, ask five times each, and count three things: does it keep to the form, does it say the same every time, and is it right?

Look at the third line of the output. Five times “monocyte”, perfectly steady, perfectly wrong. Temperature 0 makes a model repeat itself. It does not make it wise.

For a paper there is a better rule still: [keep the model off the road that your data take](https://doi.org/10.1016/j.patter.2026.101644). Let it help you write code, read that code, and let the code make the numbers. If the model itself must decide something, use one with open weights, write down its name, version and settings, and keep every answer.

``` python
allowed = {"T cell", "B cell", "monocyte", "unknown"}
# What the model said in five runs, and what an expert says. Invented
answers = {"CD3D CD3E": (["T cell"] * 5, "T cell"),
           "MS4A1 CD79A": (["B cell", "B cell", "B lymphocyte", "B cell", "B-cell"], "B cell"),
           "PECAM1 VWF": (["monocyte"] * 5, "unknown"),
           "LYZ S100A8": (["monocyte", "monocyte", "T cell", "monocyte", "unknown"], "monocyte")}

for markers, (said, truth) in answers.items():
    valid = [a for a in said if a in allowed]
    steady = max(said.count(a) for a in set(said)) / len(said)
    correct = said.count(truth) / len(said)
    assert 0 < steady <= 1
    print(f"{markers}: on the form {len(valid)} of 5, steady {steady:.0%}, right {correct:.0%}")
```

What it printed when we ran it:

``` default
CD3D CD3E: on the form 5 of 5, steady 100%, right 100%
MS4A1 CD79A: on the form 3 of 5, steady 60%, right 60%
PECAM1 VWF: on the form 5 of 5, steady 100%, right 0%
LYZ S100A8: on the form 5 of 5, steady 60%, right 60%
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb#scrollTo=section-check-the-answer)

## The programs, and a few cares.

| Program | What it is | Take it if |
|----|----|----|
| [`Ollama`](https://ollama.com/) | Downloads and runs models, with a small window | You want to start in five minutes |
| [`LM Studio`](https://lmstudio.ai/) | The same with more buttons | You like to see every setting |
| [`llama.cpp`](https://github.com/ggml-org/llama.cpp) | The engine inside many of them | You want full control |
| [`OpenCode`](https://opencode.ai/) | An agent for files and code. It can use a local model | You want more than a chat |
| [`Colab`](https://arashabadi.github.io/patoq/en/colab.html) | A borrowed graphics card | Your computer is too small, and the text is not secret |

- **“Local” ends where a tool begins.** A web search, a plugin or an account can send your text away. Look at what is switched on, and try once with the net off.
- **Heat.** Long answers and long thinking keep the chip busy. A saving mode of the battery, less thinking and shorter talks help the most. Let the model leave the memory when nobody asks.
- **One at a time.** Three agents on one small computer do not work three times as fast. They stand in a queue.
- **Change one thing.** Another model, other settings, another harness: never all on one evening, or you will not know what helped.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Try the sum for a computer with 8 GB of memory.**

  ``` default
  - memory = 16
  + memory = 8
  ```

  Even the small model with 4 billion weights needs 8.9 GB with everything around it. Close the browser, and it fits.

  An AI that recommends a model does not know what else is open on your computer. Do the sum yourself.

- **Take a better model: each step goes well 99 times in 100.**

  ``` default
  - right = 0.95
  + right = 0.99
  ```

  Thirty steps now hold in 74% of the cases. The weaker model with a check held in 93%.

  A check beats a better model. So before you ask for a stronger AI, ask what tests its work.

- **Ask the same thing with other words: “Am I allowed to add new software?”**

  ``` default
  - question = "May I install a package to read the samples?"
  + question = "Am I allowed to add new software?"
  ```

  No word is shared now. The rule comes back only because it stands first in the list, by luck. Every line has zero points.

  A search for words misses the same meaning in other words. That is what embedding models are for. Ask your tool which of the two it uses.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/local-llm.ipynb) also runs in Jupyter. The files are in [`10-local-llm/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/10-local-llm/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4, Bash 3.2.

## Try it yourself

Take ten small jobs from your last week, with answers you know. Give them to a model on your computer and to a large one outside. Only use texts that may leave the house. Count: how many were right, how long you waited, and how many of the wrong ones sounded right. Would you give it the eleventh job?

## Read the source

- [Designing reproducible large-language-model-assisted scientific analyses](https://doi.org/10.1016/j.patter.2026.101644)

  Dunn, Schultz and Musser. Patterns, 2026

  Six short rules for science with a model. The first one: keep it off the road of the data.

- [Harness engineering for coding agent users](https://martinfowler.com/articles/harness-engineering.html)

  Birgitta Böckeler. martinfowler.com, 2026

  Guides before the work, sensors after it. A calm text about the program around the model.

- [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

  Anthropic

  Why a list of tasks in a file helps more than a longer memory.

- [GGUF](https://huggingface.co/docs/hub/en/gguf)

  Hugging Face documentation

  What the letters in the names of the files mean.

- [Context length](https://docs.ollama.com/context-length)

  Ollama documentation

  How large the desk is, and how to make it larger.
