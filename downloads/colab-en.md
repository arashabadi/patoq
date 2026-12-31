---
title: "Google Colab"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/colab.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/colab.html>

# A computer that you borrow, and a paper that calculates.

Every lesson of this book ends with a notebook that opens in Colab. This page says what such a file is, where it came from, whose computer does the work, what is free today, and what is gone tomorrow. A phone and a Google account are enough.

## A page that remembers in which order you pressed.

A notebook is a page made of boxes, the cells. Some hold words, some hold code, and under each code cell stands its answer. It is like a cookbook that also cooks: you read a step, press, and see the soup.

> **Mirza: You salt the soup, forget it, and salt it again. The recipe still says “salt once”.**
>
> Start again with a clean pot, and follow the page from the top. Then the soup tells the truth.

Behind the page sits one worker, the kernel. All cells share its memory, and it does not care where a cell stands on the page. It only knows in which order you pressed.

Press the second cell twice, and the result is another one: 41 instead of 21. The page looks exactly the same. That is the famous illness of notebooks. One study tried to run thousands of [Python notebooks behind biomedical papers](https://doi.org/10.1093/gigascience/giad113) again: where everything could be installed, 1,203 of 10,388 ran to the end, and 879 gave the same results.

The cure costs one press. Before you believe a result or send it to somebody: Runtime, “Restart session and run all”. What still stands then is true for the page.

<img src="figures/nb-order-en.svg" style="width:62.0%" alt="Three cells, and the order in which they are pressed" />

``` python
notebook = {1: "count = 10", 2: "count = count * 2", 3: "result = count + 1"}


def run(order):
    memory = {}
    for number in order:
        exec(notebook[number], memory)
    return memory["result"]


assert run([1, 2, 3]) == run([1, 2, 3])
print("from top to bottom:", run([1, 2, 3]))
print("cell 2 pressed twice:", run([1, 2, 2, 3]))
print("cell 2 forgotten:", run([1, 3]))
```

What it printed when we ran it:

``` default
from top to bottom: 21
cell 2 pressed twice: 41
cell 2 forgotten: 11
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-run-in-order)

## What is inside an .ipynb?

Open the file with a plain editor and you see no page, only text with many brackets. This form is called JSON. A program turns it into the page you know. The name comes from its first life: IPython NoteBook.

> **Mirza: You lend a friend your cookbook, and your shopping lists and a doctor’s letter are still in it.**
>
> The answers travel with the notebook. Shake it out before you lend it.

There are only [three things in it](https://nbformat.readthedocs.io/en/latest/format_description.html): which edition of the rules, who should run it, and the list of cells. Each cell knows its kind and its text.

And the answers are in the file as well, pictures too, written as very long words. This has two results. The file grows, and Git shows a thousand changed lines although you touched one. And whoever gets the file gets the answers: a table with patients, a path with your name, a key that you once printed.

So before you share: Edit, “Clear all outputs”. In Colab you can also tell a notebook never to save them (Edit, Notebook settings).

<img src="figures/nb-file-en.svg" style="width:62.0%" alt="A notebook file, seen from inside" />

``` python
import json

text = """{
 "nbformat": 4, "nbformat_minor": 5,
 "metadata": {"kernelspec": {"name": "python3", "display_name": "Python 3"}},
 "cells": [
  {"cell_type": "markdown", "id": "a1", "metadata": {}, "source": "# My first question"},
  {"cell_type": "code", "id": "b2", "metadata": {}, "execution_count": 7,
   "source": "print(len(patients))",
   "outputs": [{"output_type": "stream", "name": "stdout", "text": "12"}]}
 ]
}"""
notebook = json.loads(text)

for cell in notebook["cells"]:
    print(cell["cell_type"], "|", cell["source"], "|", len(cell.get("outputs", [])), "output")
for cell in notebook["cells"]:
    if cell["cell_type"] == "code":
        cell["outputs"], cell["execution_count"] = [], None
assert "12" not in json.dumps(notebook)
print("safe to share:", len(json.dumps(notebook)), "letters")
```

What it printed when we ran it:

``` default
markdown | # My first question | 0 output
code | print(len(patients)) | 1 output
safe to share: 337 letters
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-inside-the-file)

## From a student’s evening to the moons of Jupiter.

- **2001.** Fernando Pérez, a physics student in Colorado, wants a nicer place to try Python than the bare prompt. In his evenings he writes [IPython](https://ipython.readthedocs.io/en/1.x/about/history.html), with an I for interactive.
- **2011.** The [IPython Notebook](https://cs-newsarchive.lbl.gov/news/2021/project-jupyter-a-computer-code-that-transformed-science/) appears: code, answers, pictures and words on one page in the browser. The idea is older. Mathematica had notebooks since the 1980s, but they were not free. This is where the ending `.ipynb` comes from.
- **2014.** The page no longer cares about the language, so it gets a new name: [Jupyter](https://en.wikipedia.org/wiki/Project_Jupyter), from Julia, Python and R. It also bows to Galileo, who drew the moons of Jupiter into his notebook, night after night.
- **2017.** Google opens its own version to everybody and calls it Colaboratory, short Colab. You need no installation, and several people can write on one notebook.
- **2018.** JupyterLab becomes stable: notebooks, files and a terminal side by side.
- **Today.** Notebooks also open in editors such as VS Code, and an AI model sits beside the page. In Colab it can write and run whole cells. Read them as you would read a stranger’s recipe.

So Jupyter is the free program and the format. Colab is one service that uses them. The same file opens in both, and that is worth a lot: your work does not belong to one company.

## Whose computer is this?

Jupyter usually runs on your own machine. Colab does not. The page on your phone is only a window. The work happens on a computer in a hall of Google, which you got a moment ago and which nobody else sees.

> **Mirza: A hotel room: clean, ready, and tomorrow somebody else sleeps in it. Your suitcase does not stay.**
>
> The machine is the room, the Drive is your home. Carry the souvenirs home the same evening.

On this machine live your variables, the packages you installed and the files you made. The notebook itself lives in your Google Drive. These are two different places, and most tears in Colab come from mixing them up.

Close the page for a while, or work too long, and the machine is [deleted](https://research.google.com/colaboratory/faq.html). The words and the code are still there, and so are the old answers. But `count` is not defined any more. So save what took long into the Drive, at once and not “at the end”.

Look at the memory before you load data, not after. The code reads the note in which every Linux computer describes itself.

<img src="figures/lab-where-en.svg" style="width:62.0%" alt="Your screen, the machine of Google and your Drive" />

``` python
import re

# In Colab, read the real one with: report = open("/proc/meminfo").read()
report = """MemTotal:       13286956 kB
MemFree:         8210764 kB
MemAvailable:   12101408 kB"""


def gigabytes(name):
    kilobytes = int(re.search(rf"{name}:\s+(\d+)", report)[1])
    return kilobytes / 1024**2


table = 100_000 * 30_000 * 8 / 1024**3
assert gigabytes("MemAvailable") < gigabytes("MemTotal")
print(f"memory: {gigabytes('MemTotal'):.1f} GB, still free to use: {gigabytes('MemAvailable'):.1f}")
print(f"the table needs {table:.1f} GB:", "it fits" if table < gigabytes("MemAvailable") else "the session will crash")
```

What it printed when we ran it:

``` default
memory: 12.7 GB, still free to use: 11.5
the table needs 22.4 GB: the session will crash
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-whose-computer)

## What is free today?

Google promises little, and says so: the limits [are not published and change](https://research.google.com/colaboratory/faq.html). This is what we could read on 28 December 2026. The numbers without a promise come from people who looked.

| Thing | Free of charge | Who says so |
|----|----|----|
| Time for one session | At most 12 hours, often less. Idle pages are closed earlier | [Google](https://research.google.com/colaboratory/faq.html) |
| Memory | About 12 to 13 GB | users, look yourself |
| Graphics card | NVIDIA T4 with 16 GB, when one is free | [a guide of 25 December](https://fastero.com/blog/google-colab-gpu) |
| TPU | `v5e-1` | the same |
| Hours with a GPU | Not told. After heavy use you wait, perhaps a day | [Google](https://research.google.com/colaboratory/faq.html) |
| Inside | Ubuntu 24.04, Python 3.13, R 4.6, Julia 1.12 | [the list of Google](https://github.com/googlecolab/backend-info) |

Paid plans give stronger cards and more memory, but even they promise no certain card. Not allowed, even for a moment: mining coins, sharing files for others, or several accounts to get around the limits.

Take the graphics card only when your program uses it. The usual Scanpy or Seurat steps do not, and you lose your free hours for nothing. This cell tells you which card you have and how much of it works.

``` python
import shutil
import subprocess

tool = shutil.which("nvidia-smi")
if tool:
    ask = [tool, "--query-gpu=name,memory.total,memory.used", "--format=csv,noheader"]
    print(subprocess.run(ask, capture_output=True, text=True).stdout.strip())
else:
    print("No GPU here. In Colab: Runtime, Change runtime type, T4 GPU.")
```

What it printed when we ran it:

``` default
No GPU here. In Colab: Runtime, Change runtime type, T4 GPU.
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-free-today)

## Bring it home before midnight.

Your Drive can be hung into the borrowed machine like a folder. This is called mounting. A window asks for permission, and after that `/content/drive/MyDrive` is your Drive.

Two warnings. The permission holds for the whole Drive, so never mount it in a notebook from a stranger before you have read every cell. And the road is slow: ten thousand small files make it stumble. Carry one packed file over, unpack it on the machine, work there, and bring only the result back.

The second file shows a habit that saves whole nights: write a small diary after every sample. If the session dies, the next one reads the diary and goes on. That is also the idea behind [resume in Nextflow](https://arashabadi.github.io/patoq/en/nextflow-run.html#resume).

``` python
import json
import pathlib

diary = pathlib.Path("diary.json")
diary.unlink(missing_ok=True)


def work(samples, stop_after=None):
    done = json.loads(diary.read_text()) if diary.exists() else {}
    new = [s for s in samples if s not in done]
    for sample in new[:stop_after]:
        done[sample] = len(sample) * 100
        diary.write_text(json.dumps(done))
    return len(new[:stop_after]), len(done)


samples = ["s1", "s2", "s3", "s4", "s5"]
print("first evening: %d done, %d in the diary" % work(samples, stop_after=3))
print("next morning: %d done, %d in the diary" % work(samples))
assert len(json.loads(diary.read_text())) == len(samples)
```

What it printed when we ran it:

``` default
first evening: 3 done, 3 in the diary
next morning: 2 done, 5 in the diary
```

``` python
# Only in Colab. A window asks whether this notebook may open your Drive
from google.colab import drive
drive.mount("/content/drive")

# One packed file travels faster than ten thousand small ones
!mkdir -p work && tar -xzf /content/drive/MyDrive/project/samples.tar.gz -C work

# ... your work in the folder work/ ...

!cp work/result.h5ad /content/drive/MyDrive/project/
drive.flush_and_unmount()
```

We have not run this one: it needs Google Colab and a Drive.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-your-drive)

## Where are my packages?

It is the question that everybody asks: must I really install everything again each time? Yes, because tomorrow you get another machine. Make it painless instead. The first cell of the notebook installs what is missing, with the versions you used: `%pip install -q scanpy==1.13`. A minute later you are ready, and so is everybody who gets your notebook.

Some people keep a library in the Drive and point R or Python to it. It works, but loading thousands of small files from there is slow, and when Colab changes its version of R or Python, the library breaks. For R there are ready-made packages for Linux, which save the long building. Our own [notebook on data boxes](https://arashabadi.github.io/patoq/en/data-structures.html) begins like that.

For a course or a paper you can also [hold on to an older machine](https://research.google.com/colaboratory/runtime-version-faq.html): Runtime, Change runtime type, Runtime version. Each is kept for a year. For longer than that, write the versions down, as in the lesson on [Conda and Docker](https://arashabadi.github.io/patoq/en/conda-docker.html).

``` python
from importlib.metadata import PackageNotFoundError, version

wanted = {"numpy": "2", "pandas": "2", "scipy": "1", "a-package-that-is-not-here": "1"}
missing = []
for name, first in wanted.items():
    try:
        same = version(name).split(".")[0] == first
        print(f"{name}: {'ready' if same else 'another version, look at the numbers twice'}")
    except PackageNotFoundError:
        missing.append(name)
assert len(missing) == 1
print("in the first cell write: %pip install -q", " ".join(missing))
```

What it printed when we ran it:

``` default
numpy: ready
pandas: ready
scipy: ready
in the first cell write: %pip install -q a-package-that-is-not-here
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb#scrollTo=section-same-tools-tomorrow)

## R in Colab, and other borrowed computers.

Colab speaks R too: Runtime, Change runtime type, R. For a few lines of R between Python cells write `%%R` at the top of a cell, after `%load_ext rpy2.ipython`. Python feels more at home there, and large R packages take their time.

| You need | Look at |
|----|----|
| To try, to learn, to show something | Colab |
| A graphics card with a weekly share that you can see | [Kaggle](https://www.kaggle.com/docs/notebooks) |
| Long bioinformatics jobs without code | [Galaxy](https://usegalaxy.org/) |
| The structure of a protein from its letters | [ColabFold](https://doi.org/10.1038/s41592-022-01488-1) |
| Secret data | Your own computer or the server of your institute |
| A thousand samples | A server and [Nextflow](https://arashabadi.github.io/patoq/en/nextflow-intro.html) |

One thing about the helper in the corner. When you use the AI in Colab, [Google keeps your questions and code](https://research.google.com/colaboratory/faq.html), and people may read them. Do not write there what should stay in the hospital. A [model of your own](https://arashabadi.github.io/patoq/en/local-llm.html) is the other way.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/colab.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Give the second cell a new name for its result: doubled instead of count.**

  ``` default
  - 2: "count = count * 2"
  + 2: "doubled = count * 2"
  ```

  Now it does not matter how often you press it. The result of the last cell is 11 each time.

  A cell that does not overwrite its own input can be pressed safely. Ask for this when an AI writes a notebook for you.

- **Take 20,000 cells instead of 100,000.**

  ``` default
  - table = 100_000 * 30_000 * 8 / 1024**3
  + table = 20_000 * 30_000 * 8 / 1024**3
  ```

  4.5 GB fit into the free machine, even with every zero written out.

  Before you pay for a larger machine, ask if a fifth of the cells answers the question too.

- **Forget to look into the diary: take all samples as new.**

  ``` default
  - new = [s for s in samples if s not in done]
  + new = list(samples)
  ```

  The next morning does all five samples again. The first evening was for nothing.

  Long jobs that an AI writes for you often save only at the end. Look for two lines: one that saves inside the loop, and one that asks what is already done.

Colab is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/colab.ipynb) also runs in Jupyter. The files are in [`9-colab/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/9-colab/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13.

## Try it yourself

Open the notebook of any lesson you liked. Press “Run all” and wait. Now change one number in the middle, run only that cell, and read the end of the page. Is it still true? Repair it with one press. Then save a copy in your Drive, close everything, come back tomorrow and see what is still there.

## Read the source

- [Colaboratory: Frequently Asked Questions](https://research.google.com/colaboratory/faq.html)

  Google

  Short and honest about what is not promised.

- [Computational reproducibility of Jupyter notebooks from biomedical publications](https://doi.org/10.1093/gigascience/giad113)

  Samuel and Mietchen. GigaScience, 2024

  Thousands of notebooks, run again. A cold shower, and a good one.

- [Ten simple rules for writing and sharing computational analyses in Jupyter Notebooks](https://doi.org/10.1371/journal.pcbi.1007007)

  Rule and others. PLoS Computational Biology, 2019

  Pin these above your desk.

- [The Jupyter Notebook format](https://nbformat.readthedocs.io/en/latest/format_description.html)

  Jupyter documentation

  Everything that may stand in an ipynb file.
