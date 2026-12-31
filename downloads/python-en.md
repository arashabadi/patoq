---
title: "Read Python"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/python.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/python.html>

# Can you learn to read Python in half an hour?

To read it, yes. Nine ideas carry most of the code that AI writes for you. You need no background, and you do not have to install anything. Press a line of the code, and Mirza tells you what it does.

## A name for a value.

The sign `=` does not mean “is equal”. It means: put the thing on the right under the name on the left. So `count = count + 1` is not nonsense. Python first works out the right side, then keeps the answer under the old name.

Every value has a kind, called its type. Text (`str`) stands in quotation marks. Whole numbers are `int`, numbers with a point are `float`, yes or no is `True` or `False`, and `None` means that there is nothing here.

> **Mirza: A name is a label on a jar, not the thing in the jar.**
>
> Pour the sugar out and fill in salt: the jar still says “sugar”. In Python too, a name keeps only what you put in last. If a result looks strange, print what is in the jar.

The type decides what a sign does. `4 + 2` is 6, but `"4" + "2"` is the text `42`. A number that came from a file as text is one of the most common reasons why a script behaves strangely. Everything after `#` is a note for people. Python does not read it.

<img src="figures/py-names-en.svg" style="width:62.0%" alt="A name for a value" />

``` python
gene = "CD3E"          # text stands between quotes
count = 42             # a whole number
share = 0.15           # a number with a point
found = True           # yes or no
note = None            # nothing here yet

count = count + 1      # take the old value, add one, keep it under the same name
print(gene, count)
print(f"{gene}: {count} molecules, {share:.0%} of the cell")

# The same sign does another job when the kind of value changes
print(4 + 2, "4" + "2")
print(type(count), type("42"))
```

What it printed when we ran it:

``` default
CD3E 43
CD3E: 43 molecules, 15% of the cell
6 42
<class 'int'> <class 'str'>
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-a-name-for-a-value)

## Many things in a row.

Square brackets make a list. To take one thing out, write its place in brackets. Python counts from 0, so `genes[0]` is the first one. `genes[-1]` is the last one.

`genes[1:3]` takes a slice: from place 1 up to place 3, without place 3 itself. That looks odd and is practical, because 3 minus 1 tells you how many you get.

> **Mirza: People standing in a queue. The first one has nobody in front of him: zero people.**
>
> That is why Python counts from 0. It does not ask “which number are you?” but “how many are before you?”

In biology this is a famous trap. A [BED file](https://genome.ucsc.edu/FAQ/FAQformat.html#format1) counts like Python: from 0, without the end. A GTF file counts from 1, with the end. The same three letters are 3 to 6 in one and 4 to 6 in the other. If AI joins two such files, look for the `- 1`.

> **Mirza: Which floor is the first one? In some countries it is the street level, in others one above.**
>
> Both are right, as long as everybody in the lift uses the same rule. BED and GTF are two such countries. Ask before you press the button.

<img src="figures/py-lists-en.svg" style="width:62.0%" alt="Many things in a row" />

``` python
genes = ["CD3E", "MS4A1", "LYZ", "NKG7"]
print(genes[0], genes[-1])     # the first one has the number 0
print(genes[1:3])              # from number 1 up to, but not with, number 3
genes.append("GNLY")
print(len(genes), "genes")

# A text is a row of letters, and the same rules hold
dna = "ATGGCCTAA"
print(dna[0:3], dna.count("G"))

# The second codon. A BED file counts like Python. A GTF file counts from 1 and includes the end
bed_start, bed_end = 3, 6
gtf_start, gtf_end = 4, 6
print(dna[bed_start:bed_end], dna[gtf_start - 1:gtf_end])
```

What it printed when we ran it:

``` default
CD3E NKG7
['MS4A1', 'LYZ']
5 genes
ATG 2
GCC GCC
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-many-in-a-row)

## A word and its meaning.

Curly braces with colons make a dictionary: a word on the left, its meaning on the right. You ask with the word, not with a place. `marker["CD3E"]` gives you `T cell`.

You meet it everywhere: the settings of a tool, the colours of a plot, the names that turn cluster 3 into “B cell”.

> **Mirza: The coat check: you give number 42 and get your coat, without looking through all of them.**
>
> And if there is no 42? Some say so loudly. .get quietly hands you an umbrella. Count the umbrellas.

Ask for a word that is not there and Python stops with a `KeyError`. `.get(word, "unknown")` does not stop; it gives you the second thing. That is friendly and dangerous: a misspelled gene then quietly becomes “unknown”. When you see `.get` in an analysis, ask how many were not found.

<img src="figures/py-dict-en.svg" style="width:62.0%" alt="A word and its meaning" />

``` python
marker = {"CD3E": "T cell", "MS4A1": "B cell", "LYZ": "monocyte"}
print(marker["CD3E"])
marker["NKG7"] = "NK cell"                 # a new word, or a new meaning for an old one

print("ACTB" in marker)
print(marker.get("ACTB", "not a marker"))  # a word that may be missing

for gene, cell in marker.items():
    print(gene, "->", cell)
```

What it printed when we ran it:

``` default
T cell
False
not a marker
CD3E -> T cell
MS4A1 -> B cell
LYZ -> monocyte
NKG7 -> NK cell
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-a-word-and-its-meaning)

## Again, and only if.

`for name in names:` means: do the following once for each. The lines that belong to it are moved to the right. This space is not decoration. In Python it is the grammar: move a line back to the left, and it runs only once, at the end.

`if` asks a question, and `else` is for everybody who said no. `==` asks “are they equal?”, and a single `=` gives a name.

> **Mirza: “For every guest: pour tea, bring sugar.” What stands under the sentence is done for each guest.**
>
> Write “wash the pot” under it too, and you wash the pot after every single glass. Write it further left, and you wash it once, when everybody has left.

AI likes to write such a loop in one line: `[name for name, n in counts.items() if n >= 500]`. Read it from the middle: for each one, if it passes, keep the name. The number 500 is a decision about your data. Who made it, and what did it throw away?

<img src="figures/py-loop-en.svg" style="width:62.0%" alt="Again, and only if" />

``` python
genes_seen = {"cell_1": 812, "cell_2": 95, "cell_3": 1540}

kept = []
for name, n in genes_seen.items():
    if n >= 500:
        kept.append(name)
    else:
        print("leave out", name, "with", n, "genes")
print("kept:", kept)

# The same loop in one line. Agents write it like this
short = [name for name, n in genes_seen.items() if n >= 500]
assert short == kept
print("the same:", short)
```

What it printed when we ran it:

``` default
leave out cell_2 with 95 genes
kept: ['cell_1', 'cell_3']
the same: ['cell_1', 'cell_3']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-again-and-only-if)

## A recipe with a name.

`def` writes a recipe and does not cook. Nothing happens until somebody calls it with brackets: `per_10k(10, 5_000)`. The things in the brackets get the names from the first line. `digits=1` is a default: it counts if you say nothing.

`return` hands the answer back. A function without it does its work and tells nobody; you get `None`.

> **Mirza: A coffee machine: beans in, coffee out. You do not open it every morning.**
>
> But if you forget the cup under it, the coffee was made and nobody has it. The cup is return.

Names inside a function live only there. That is a gift: you can read one function alone. Begin an unknown script at the bottom, where the functions are called, and go up only to those you need. Look at the defaults first. Many wrong results are a default that did not fit the data.

<img src="figures/py-function-en.svg" style="width:62.0%" alt="A recipe with a name" />

``` python
def per_10k(count, total, digits=1):
    """How many of every 10,000 molecules?"""
    share = count / total
    return round(share * 10_000, digits)

print(per_10k(10, 5_000))
print(per_10k(40, 20_000))
print(per_10k(total=20_000, count=41, digits=2))   # with names, the order is free

def forgetful(count, total):
    count / total                                  # it calculates and tells nobody

print(forgetful(10, 5_000))
```

What it printed when we ran it:

``` default
20.0
20.0
20.5
None
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-a-recipe-with-a-name)

## What does the dot mean?

`import numpy as np` fetches a box of tools and gives it a short name. The dot then says “from”: `np.log2` is the log2 from that box. After a value, the dot asks for something that belongs to it: `counts.mean()`.

Brackets show the difference. `counts.shape` has none: it is something the array knows. `counts.mean()` has them: it is something the array does.

> **Mirza: “Mother’s sister’s house’s key.” You follow it word by word, and arrive.**
>
> Each dot is one “of that”. Lost on the way? Stop after each dot and look where you are.

Long chains look frightening and are only a queue. Read `np.log2(counts).sum()` from left to right: take the logarithm, then add up. Three short names are nearly everywhere in omics: `np` for numbers, `pd` for tables, `sc` for single cells.

<img src="figures/py-dot-en.svg" style="width:62.0%" alt="What the dot means" />

``` python
import math
import numpy as np
from collections import Counter

counts = np.array([1, 2, 4, 8])
print(counts * 10)                    # an array does the work for every number at once
print(counts.shape, counts.mean())    # shape is something it knows, mean() something it does

# A chain is read from left to right
print(np.log2(counts).sum(), math.log2(8))
print(Counter("GATTACA").most_common(1))
print("  cd3e, lyz ".strip().upper().split(", "))
```

What it printed when we ran it:

``` default
[10 20 40 80]
(4,) 3.75
6.0 3.0
[('A', 3)]
['CD3E', 'LYZ']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-the-dot)

## A table, like the one in Excel.

[pandas](https://pandas.pydata.org/docs/user_guide/10min.html) keeps a table, called a DataFrame. `cells["genes"]` is one column. `cells["genes"] > 500` asks every row and gives a column of yes and no. Put that column back into the brackets, and only the rows with yes stay.

`&` means “and”, `|` means “or”, and each question needs its own brackets.

> **Mirza: “Everybody with a ticket, step forward. Now those with luggage.” The group gets smaller.**
>
> Two easy questions beat one long one. And count who stayed behind.

`groupby("donor")` makes one pile for each donor, and what follows is done for each pile. Most analyses are only this: choose rows, make piles, take a number from each. After every filter, print how many rows are left. AI rarely does that by itself.

<img src="figures/py-table-en.svg" style="width:62.0%" alt="A table" />

``` python
import pandas as pd

cells = pd.DataFrame({
    "cell":  ["c1", "c2", "c3", "c4"],
    "donor": ["A", "A", "B", "B"],
    "genes": [2100, 340, 1800, 2600],
    "mito":  [0.04, 0.31, 0.06, 0.05],
})
print(cells.shape, list(cells.columns))

good = (cells["genes"] > 500) & (cells["mito"] < 0.20)      # one yes or no for each row
print(good.tolist())
print(cells[good])

print(cells[good].groupby("donor")["genes"].mean())
print("lost:", len(cells) - good.sum(), "of", len(cells))   # always look at what a filter drops
```

What it printed when we ran it:

``` default
(4, 4) ['cell', 'donor', 'genes', 'mito']
[True, False, True, True]
  cell donor  genes  mito
0   c1     A   2100  0.04
2   c3     B   1800  0.06
3   c4     B   2600  0.05
donor
A    2100.0
B    2200.0
Name: genes, dtype: float64
lost: 1 of 4
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-a-table)

## Read an error from below.

When Python stops, it prints a long text called a traceback. Read the last line first: it says what is wrong. Then go up to the lowest line that is your own file: it says where. The rest is the way that led there.

Four names cover most days. `KeyError`: this word or column is not there. `TypeError`: the wrong kind of value, often text instead of a number. `NameError`: nobody has given this name yet. `IndexError`: the list is shorter than you think.

> **Mirza: A child comes home crying and begins with breakfast. What happened stands at the end.**
>
> Python tells it in the same way. Read the last line first, then go up to the first name you know.

An error is the friendly case, because it stops you. Be careful with `try:` and `except: pass`. They tell Python to say nothing and go on. If AI “repaired” an error in this way, the error is still there. You only stopped hearing it.

<img src="figures/py-error-en.svg" style="width:62.0%" alt="Read an error from below" />

``` python
def mean_count(table, gene):
    values = table[gene]
    return sum(values) / len(values)

table = {"CD3E": [3, 0, 5], "LYZ": [9, "8", 7], "GNLY": []}

for gene in ["CD3E", "cd3e", "LYZ", "GNLY"]:
    try:
        print(gene, "->", round(mean_count(table, gene), 2))
    except Exception as error:                     # only to show them all. In real work, let it stop
        print(gene, "->", type(error).__name__ + ":", error)
```

What it printed when we ran it:

``` default
CD3E -> 2.67
cd3e -> KeyError: 'cd3e'
LYZ -> TypeError: unsupported operand type(s) for +: 'int' and 'str'
GNLY -> ZeroDivisionError: division by zero
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-read-the-error-from-below)

## Now read what AI wrote.

The question was: do treated mice have more LYZ? The script runs, there is no error, and it prints 7.75 against 5.25. Would you believe it?

Three questions find most problems. What is one row? Here it is a cell, not a mouse. What was thrown away or joined? And which number would have to change to change my mind?

> **Mirza: You asked for the average age in the family. Somebody counted every photo in the album.**
>
> Uncle likes photos, so the family is suddenly old. One row must be one person.

Mouse m1 gave six of the eight treated cells. One mean for each mouse says 9.67 for m1 and 2.00 for m2. The mean of the mice is 5.83, close to the control, and the two treated mice do not agree at all. The code was correct Python. It answered another question.

> **Mirza: Ask one family six times and another one twice. The loud family decides what “the city thinks”.**
>
> One voice for each family is fairer. For us a family is a mouse or a patient, and its members are the cells.

<img src="figures/py-agent-en.svg" style="width:62.0%" alt="What AI wrote" />

``` python
import pandas as pd

cells = pd.DataFrame({
    "mouse": ["m1"] * 6 + ["m2"] * 2 + ["m3"] * 4 + ["m4"] * 4,
    "group": ["treated"] * 8 + ["control"] * 8,
    "lyz":   [9, 10, 9, 11, 10, 9, 2, 2, 5, 6, 5, 4, 6, 5, 6, 5],
})

# What the agent wrote: the mean of all cells in each group
print(cells.groupby("group")["lyz"].mean())

# What we asked: do treated MICE have more? One number for each mouse first
mice = cells.groupby(["group", "mouse"])["lyz"].mean()
print(mice.round(2))
print(mice.groupby("group").mean().round(2))
```

What it printed when we ran it:

``` default
group
control    5.25
treated    7.75
Name: lyz, dtype: float64
group    mouse
control  m3       5.00
         m4       5.50
treated  m1       9.67
         m2       2.00
Name: lyz, dtype: float64
group
control    5.25
treated    5.83
Name: lyz, dtype: float64
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb#scrollTo=section-read-what-an-agent-wrote)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Make the mitochondria limit stricter: 0.05 instead of 0.20.**

  ``` default
  - (cells["mito"] < 0.20)
  + (cells["mito"] < 0.05)
  ```

  Three of four cells are gone, and donor B has none left. The table with the means looks as tidy as before.

  A limit from a paper is not a law of nature. AI copies such numbers from other studies, so look at what yours throws away.

- **Let the second treated mouse agree: 9 and 9 instead of 2 and 2.**

  ``` default
  - 9, 10, 9, 11, 10, 9, 2, 2,
  + 9, 10, 9, 11, 10, 9, 9, 9,
  ```

  Now m1 is 9.67 and m2 is 9.00. The mean of the cells is 9.50 and the mean of the mice 9.33, both against 5.25.

  When both ways agree, you may trust the result more. Ask the AI for the second way, not for a longer explanation of the first.

- **Give the forgetful function a return.**

  ``` default
  -     count / total  
  +     return count / total  
  ```

  It prints 0.002 instead of None.

  One missing word, and a whole column can be empty. If None or NaN appears in a result, look for the function that forgot to answer.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/python.ipynb) also runs in Jupyter. The files are in [`4-python/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/4-python/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4, pandas 2.3.

## Try it yourself

Ask an AI for ten lines of Python that count how often each letter occurs in a DNA text. Before you run it, say aloud what each line does. Then ask it what happens with small letters and with N. Was that in the code?

Ready for more? [Python for omics tables](https://arashabadi.github.io/patoq/en/python-omics.html) reads a real single-cell script line by line.

## Read the source

- [The Python Tutorial](https://docs.python.org/3/tutorial/)

  Python documentation

  The official one. Chapters 3 to 5 are this page, slower and complete.

- [Plotting and Programming in Python](https://swcarpentry.github.io/python-novice-gapminder/)

  Software Carpentry

  A free one-day course that begins with data.

- [10 minutes to pandas](https://pandas.pydata.org/docs/user_guide/10min.html)

  pandas documentation

  Tables, with everything you will meet first.
