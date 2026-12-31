---
title: PATOQ
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/>

# How do you read something nobody can read?

I start by looking for patterns. Let’s try it with Old Persian cuneiform, a script made of wedge-shaped marks, then with [DNA](https://www.genome.gov/genetics-glossary/Deoxyribonucleic-Acid).

## Find the word that comes back.

I’ve picked a short [inscription](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/) from the palace of Darius at [Persepolis](https://www.livius.org/articles/place/persepolis/), an ancient royal center in Iran. Drag across it. Can you spot a word you’ve seen before?

> **Mirza: You walk past the same yellow door three times in a strange town.**
>
> You do not know what is behind it, but now you know that it matters. Patterns begin like this.

I keep seeing the same seven signs. Even before we know what they mean, we can mark where they occur.

Old Persian writing is partly a syllabary: one sign often stands for a consonant with its vowel, such as *xa* or *ya*. A small slanted wedge separates the words. That wedge is a gift to a decipherer, because it shows where a word begins and ends before anybody can read a single sound. DNA has no such wedge. Finding where its “words” begin is a whole branch of bioinformatics.

Now check the [translation](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/). That word means “king.” It even turns up inside “king of kings.” Where does the pattern show up inside a longer word?

This is close to how the script was really opened. In 1802 Georg Friedrich Grotefend guessed that royal inscriptions repeat a formula: a name, “great king, king of kings, son of …”. He looked for a word that repeats and grows an ending, and matched it with the known family of Darius and Xerxes. A guess, a pattern and an outside fact that can prove it wrong. That is also the method of this book.

<img src="figures/script-en.svg" style="width:62.0%" alt="An inscription of Darius with one word repeated" />

``` python
# Find the word that comes back, in the names of a royal inscription
text = "great king king of kings king of Persia king of lands"
words = text.split()

for word in sorted(set(words), key=words.count, reverse=True)[:3]:
    print(word, words.count(word))

# The pattern also hides inside a longer word
print([w for w in words if "king" in w and w != "king"])
```

What it printed when we ran it:

``` default
king 4
of 3
kings 1
['kings']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb#scrollTo=section-first-pattern)

## DNA is a long text too.

DNA is written with only four letters: A, C, G and T. Slide the small window along the text. The rule is the same. Look for what comes back.

One copy of the human genome has about 3.1 billion letters. DNA is also double: A always faces T, and C faces G. So the second strand is not new information, but it runs in the opposite direction, and a real search must read both. The partner of TATAAA, read in its own direction, is TTTATA.

> **Mirza: The same bell at eight every morning probably means school. Probably.**
>
> You still have to look out of the window. In DNA too, a repeated word is a reason to look, not an answer.

TATAAA appears three times here. In some genes, a word like this sits just before the place where copying begins. Biologists call it the TATA box.

Where this box exists, it usually sits about 25 to 35 letters before the start of copying. A protein called TBP holds it and bends the DNA, and the copying machine gathers around. But most human genes have no clear TATA box. So “no TATA box” never means “no gene”. A motif is a tendency, not a law.

> **Mirza: A word in a short note is a surprise. The same word in a library is not.**
>
> Find “cat” on one page and you smile. Find it in a million books and you say: of course. So first ask how large the text was.

A repeat is a clue, not a proof. Short words also come back by luck. To tell the two apart you need biology, mathematics and computing together. That mix is bioinformatics.

Let us count the luck. If all four letters were equally common, a given word of six letters would appear once in every 4 × 4 × 4 × 4 × 4 × 4 = 4,096 places. In our 42 letters we expect about 0.01 of them and we saw three, so something is going on (I put them there). In three billion letters you expect more than 700,000 by luck alone. The same word is a surprise in a short text and noise in a long one.

<img src="figures/motif-en.svg" style="width:62.0%" alt="A repeated word in DNA" />

``` python
import re

dna = "GCTATAAAGGCGTTACGTATAAACCGTAGGCATATAAAGC"
motif = "TATAAA"

def other_strand(seq):
    """The partner of each letter, read in its own direction."""
    return seq.translate(str.maketrans("ACGT", "TGCA"))[::-1]

# (?=...) also finds copies that overlap
def places(motif, seq):
    return [m.start() for m in re.finditer(f"(?={motif})", seq)]

print("this strand: ", places(motif, dna))
print("other strand:", places(other_strand(motif), dna))
print("expected by luck here:", round((len(dna) - 5) / 4**6, 3))
print("expected by luck in 3.1 billion letters:", round(3.1e9 / 4**6))
```

What it printed when we ran it:

``` default
this strand:  [2, 17, 32]
other strand: []
expected by luck here: 0.009
expected by luck in 3.1 billion letters: 756836
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb#scrollTo=section-pattern-in-dna)

## Where do you stand today?

Biology asks the question. Mathematics says how sure we can be. Computing does the work when there are millions of letters.

Take the question from the last picture. Biology says where a TATA box could matter. Mathematics says how many to expect by luck. Computing looks through three billion places in seconds. Remove one of them and the answer breaks: a list without meaning, a story without numbers, or a good idea that nobody can test.

> **Mirza: Before you ask the way, find the red “you are here” on the map.**
>
> Then walk to the corner that is farthest from you. The part you know least makes the biggest difference.

Put the orange face where you feel at home. Almost nobody starts in the middle. The corner that is farthest from you is where one hour of reading helps most.

Choose a corner: [Biology](https://arashabadi.github.io/patoq/en/biology_fundamentals.html), [Mathematics](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html) or [Computing](https://arashabadi.github.io/patoq/en/computer_science_fundamentals.html). Each one takes a few minutes and starts from zero.

<img src="figures/triangle-en.svg" style="width:62.0%" alt="Your place between biology, mathematics and computing" />

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Change one letter of the word you search for.**

  ``` default
  - motif = "TATAAA"
  + motif = "TATAGA"
  ```

  The list is empty. One letter was enough to lose all three places.

  Living things tolerate small differences and an exact search does not. When a tool finds nothing, ask what it was allowed to find.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb) also runs in Jupyter. The files are in [`1-prerequisites/code/`](https://github.com/arashabadi/patoq/tree/main/book/1-start-here/1-prerequisites/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13.

## Read the source

- [Good enough practices in scientific computing](https://doi.org/10.1371/journal.pcbi.1005510)

  Wilson and others. PLOS Computational Biology, 2017

  Simple habits for people who are just starting to work with data.

- [Molecular Structure of Nucleic Acids](https://doi.org/10.1038/171737a0)

  Watson, Crick. Nature, 1953

  One page that described the shape of DNA. It is short enough to read today.

- [The inscription DPa](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/)

  Livius.org

  The words of the stone above, with a translation.


# How can the same DNA make an eye and a hand?

Most cells in your body share the same book. Each copies the pages it needs.

## One seal, many copies.

Imagine a rolling stamp. In ancient Iran, people rolled [carved seals](https://persepolistablets.blogspot.com/) over soft clay. Try dragging mine. How many marks can you make with one seal?

> **Mirza: Grandmother’s recipe book never leaves the shelf. Everybody cooks from a photo of one page.**
>
> The book is DNA, the photos are RNA. Many photos of the rice page? Then there is a lot of rice today.

That’s what I want you to notice about [DNA](https://www.genome.gov/genetics-glossary/Deoxyribonucleic-Acid). A cell can copy a stretch of it over and over. The template stays put.

The copying is called transcription. An enzyme, RNA polymerase, opens the two strands and builds an RNA from one of them, very roughly two thousand letters a minute. In our cells this first copy is still raw. The cell cuts out some pieces, called introns, joins the rest, and protects both ends. By joining different pieces, one gene can give several different RNAs.

> **Mirza: A bath can be full for two reasons: the tap is open, or the drain is closed.**
>
> You see only the water level. Open the tap more, or close the drain a little, and the level is the same. RNA counts are the water level.

Those copies are [RNA](https://www.genome.gov/genetics-glossary/RNA-Ribonucleic-Acid). How many we find depends both on how fast they’re made and how long they last.

In a steady cell the number of copies is the speed of making divided by the rate of loss. Suppose a cell makes 10 copies an hour and loses 10% of them each hour. It settles near 100. Make 20 an hour, or lose only 5%, and both ways you reach 200. So a table of RNA counts cannot tell you which one happened. Some RNAs live for minutes, others for more than a day.

<img src="figures/seal-en.svg" style="width:62.0%" alt="A seal rolled over clay" />

**How many copies stay**

``` math
N = \frac{m}{d}
```

A sink with an open tap and an open drain. The water settles where both are equal.

- $`m`$: The speed of making: how many new copies the cell writes in an hour. This is the tap.
- $`d`$: The rate of loss: which share of the copies breaks down each hour. This is the drain.
- $`\frac{m}{d}`$: Dividing by a small number gives a large one: a slow drain, a full sink.
- $`N`$: The copies you find when nothing changes any more. This is what the table counts.

``` python
# Copies are made at a fixed speed and lost as a share of what is there
def settle(made_per_hour, lost_share, hours=200):
    copies = 0.0
    for _ in range(hours):
        copies += made_per_hour - lost_share * copies
    return round(copies)

print("make 10, lose 10%:", settle(10, 0.10))
print("make 20, lose 10%:", settle(20, 0.10))
print("make 10, lose  5%:", settle(10, 0.05))
# The last two give the same count for two different reasons
```

What it printed when we ran it:

``` default
make 10, lose 10%: 100
make 20, lose 10%: 200
make 10, lose  5%: 200
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/biology_fundamentals.ipynb#scrollTo=section-gene-expression)

## Three letters, one block.

A small machine called the [ribosome](https://www.genome.gov/genetics-glossary/Ribosome) moves along the RNA and reads three letters at a time. Each group of three adds one block to a chain. The finished chain is a protein.

Four letters in groups of three give 4 × 4 × 4 = 64 words. Three of them mean “stop”, and 61 stand for only 20 building blocks, called amino acids. So most blocks have several spellings, and some changes of a letter change nothing in the protein. The starting point matters too: move it by one letter and every word after it is different. That is a shift of the reading frame.

> **Mirza: Read a sentence made of three-letter words, but start one letter late. Nothing makes sense any more.**
>
> THE CAT ATE THE RAT. Start one letter late: HEC ATA TET HER AT. The letters are the same, the words are gone.

These seven blocks are real. They begin the beta chain of [haemoglobin](https://doi.org/10.1038/180326a0), the protein that carries oxygen in your blood.

The blocks are valine, histidine, leucine, threonine, proline, glutamate, glutamate. The ribosome really starts one word earlier, with ATG for methionine, but the cell cuts that first block off. This is why the same position has two numbers in papers: sixth in the finished protein, seventh when you count from ATG. Always check which count a paper uses.

Now one letter is different: GAG has become GUG. The sixth block changes from Glu to Val. A child who receives this change from both parents has sickle cell disease.

Why does one block matter so much? Glutamate carries a negative charge and likes water. Valine is oily. On the surface of haemoglobin that oily patch fits into a pocket of the next haemoglobin when oxygen is low. The proteins line up into stiff fibres and bend the red cell into a sickle. People with one changed copy are usually well, and are partly protected from severe malaria. That is one reason the change stayed common where malaria is common.

<img src="figures/codon-en.svg" style="width:62.0%" alt="A ribosome reading RNA three letters at a time" />

``` python
# The standard genetic code, in the order T, C, A, G
from itertools import product

letters = "TCAG"
blocks = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"
code = {"".join(c): b for c, b in zip(product(letters, repeat=3), blocks)}

def translate(dna):
    protein = ""
    for i in range(0, len(dna) - 2, 3):
        block = code[dna[i:i + 3]]
        if block == "*":          # stop
            break
        protein += block
    return protein

healthy = "ATGGTGCATCTGACTCCTGAGGAG"   # the start of beta globin
sickle  = "ATGGTGCATCTGACTCCTGTGGAG"   # one letter is different

print(translate(healthy))
print(translate(sickle))
for i, (a, b) in enumerate(zip(translate(healthy), translate(sickle))):
    if a != b:
        print(f"{a} became {b}: place {i} without the first M, {i + 1} with it")
print("words:", len(code), " stops:", blocks.count("*"))
```

What it printed when we ran it:

``` default
MVHLTPEE
MVHLTPVE
E became V: place 6 without the first M, 7 with it
words: 64  stops: 3
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/biology_fundamentals.ipynb#scrollTo=section-from-letters-to-protein)

## One book, different pages.

This is a nerve cell. The eight bars are eight genes, and a tall bar means a busy gene. Drag slowly to the other side.

Who decides which page to open? Proteins called transcription factors sit on short DNA words, like the ones you searched for in the last lesson. Some sit beside the gene, others far away on switches called enhancers, and the DNA loops to bring them together. A few of these proteins in the right mix can push a cell towards becoming a nerve cell or a muscle cell.

> **Mirza: Every cook has the same big cookbook. The baker opens other pages than the grill man.**
>
> Nobody tore a page out. They only cook from different ones. A nerve cell and a muscle cell do the same with DNA.

Now it is a muscle cell. No gene was added and none was removed. Only the amounts changed.

Humans have about 20,000 genes that code for proteins. A typical cell uses very roughly half of them, and many of those are the same everywhere: genes for energy, repair and building. The difference between cell types is often in how much, not only in yes or no. There are true exceptions to “same DNA”. Ripe red blood cells have lost theirs, and some immune cells cut and rejoin a small part to make new antibodies.

So a biologist asks more than “which genes are there?” The useful question is: which ones are in use, in which cell, and when?

This changes how you design a study. Suppose a piece of muscle shows more of a nerve gene after an injury. Did muscle cells switch the gene on, or did more nerve cells enter the piece? A measurement of the whole piece cannot tell these apart, because it mixes all cells into one number. Measuring cell by cell can. We do that in [Counting molecules](https://arashabadi.github.io/patoq/en/omics-data.html).

<img src="figures/pages-en.svg" style="width:62.0%" alt="One book, different pages open in two cells" />

``` python
# The same eight genes in two cells. The numbers are invented
genes  = ["SNAP25", "SYT1", "NEFL", "ACTB", "GAPDH", "MYH1", "ACTA1", "CKM"]
nerve  = [90, 75, 60, 50, 55, 0, 1, 2]
muscle = [1, 0, 2, 55, 70, 85, 95, 80]

for gene, n, m in zip(genes, nerve, muscle):
    where = "both" if min(n, m) > 20 else "nerve" if n > m else "muscle"
    print(f"{gene:7} nerve {n:3}  muscle {m:3}  busy in: {where}")

# A piece of tissue mixes the cells into one number
for share in (0.02, 0.10):
    mix = share * nerve[0] + (1 - share) * muscle[0]
    print(f"{share:.0%} nerve cells in the piece: SNAP25 = {mix:.1f}")
# SNAP25 went up, but no cell changed. There were only more nerve cells
```

What it printed when we ran it:

``` default
SNAP25  nerve  90  muscle   1  busy in: nerve
SYT1    nerve  75  muscle   0  busy in: nerve
NEFL    nerve  60  muscle   2  busy in: nerve
ACTB    nerve  50  muscle  55  busy in: both
GAPDH   nerve  55  muscle  70  busy in: both
MYH1    nerve   0  muscle  85  busy in: muscle
ACTA1   nerve   1  muscle  95  busy in: muscle
CKM     nerve   2  muscle  80  busy in: muscle
2% nerve cells in the piece: SNAP25 = 2.8
10% nerve cells in the piece: SNAP25 = 9.9
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/biology_fundamentals.ipynb#scrollTo=section-one-genome-many-cells)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/biology_fundamentals.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Look after 5 hours instead of 200.**

  ``` default
  - hours=200
  + hours=5
  ```

  Losing 10% and losing 5% now give almost the same count: 41 and 45. After 200 hours it was 100 and 200.

  Early on, a count shows how fast copies are made. How fast they are lost only shows later. Always ask when somebody measured.

- **Change GAG to GAA instead of GTG.**

  ``` default
  - "ATGGTGCATCTGACTCCTGTGGAG"
  + "ATGGTGCATCTGACTCCTGAAGAG"
  ```

  Both chains are the same. The DNA changed and the protein did not.

  Such a change is called silent. A list of DNA differences is not yet a list of protein differences, whoever wrote the list.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/biology_fundamentals.ipynb) also runs in Jupyter. The files are in [`2-biology_fundamentals/code/`](https://github.com/arashabadi/patoq/tree/main/book/1-start-here/2-biology_fundamentals/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13.

## Try it yourself

Take one picture from any biology paper. Write three short lines: what was measured, what it was compared with, and one other way to explain the same picture.

If you can write the third line, you are already thinking like a scientist.

## Read the source

- [Central Dogma of Molecular Biology](https://doi.org/10.1038/227561a0)

  Crick. Nature, 1970

  Crick explains in his own words how information moves from DNA to RNA to protein.

- [Gene Mutations in Human Haemoglobin](https://doi.org/10.1038/180326a0)

  Ingram. Nature, 1957

  The study that found the single changed block in sickle cell haemoglobin.

- [Molecular Structure of Nucleic Acids](https://doi.org/10.1038/171737a0)

  Watson, Crick. Nature, 1953

  One page that described the shape of DNA. It is short enough to read today.

- [The Human Cell Atlas](https://doi.org/10.7554/eLife.27041)

  Regev and others. eLife, 2017

  A plan to describe every kind of cell in the human body.

### Tools, courses and books

This list is in English.

### Key Concepts In Biology

- Molecular Biology: DNA, RNA, proteins, gene expression
- Cell Biology: Cell structure, organelles, and functions
- Genetics: Inheritance, genetic variation, genomics
- Biochemistry: Metabolic pathways, enzyme kinetics
- Biophysics: Physical principles in biological systems

### Recommended Resources

- **Books**:
  - *Molecular Biology of the Cell* by Bruce Alberts
  - *Lewin’s Genes* by Jocelyn E. Krebs et al.
  - *Lehninger Principles of Biochemistry* by Nelson and Cox
  - *Physical Biology of the Cell* by Rob Phillips
- **Online Courses**:


# You measured twice and got two answers. Which one is right?

Perhaps neither. Mathematics tells you how close you probably are.

## Weigh it again.

Try a kitchen scale with a 100 g test weight. In this simulation each reading has some random error. Each dot is one reading, rounded to the nearest gram.

Two different things can go wrong. Random error pushes a reading up or down by chance, so many readings cancel it out. Bias pushes every reading the same way, and no number of repeats removes it. In the lab, random error is your hand on the pipette. Bias is a pipette that always gives a little too much.

> **Mirza: Ask one person how long the bus takes, and you get a guess. Ask thirty, and the average is good.**
>
> But if all thirty started their watch too late, thirty wrong watches agree beautifully. That is bias.

Drag the gold handle. Watch the orange mean move relative to the dashed line at 100 g. We use the original readings to calculate the mean.

Do not mix up two spreads. The standard deviation says how far single readings fall from each other. Here it is 6 g and it stays about 6 g however long you go on. The standard error says how far the mean would move if you repeated the whole experiment. It is 6 divided by the square root of the number of readings: 3 g for 4 readings, 1.5 g for 16.

> **Mirza: Many measurements calm the shaking hand. They do not repair a bent ruler.**
>
> Measure your table twenty times and the small slips cancel out. But if the ruler is too short, all twenty are wrong in the same way.

The orange bar is a [95% confidence interval](https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm). Here we simulate independent, normally distributed errors with a known standard deviation of 6 g and no bias. Four times as many readings halve the width. What if the scale always adds 5 g?

The bar is the mean plus and minus 1.96 standard errors. With 16 readings that is about ±2.9 g, with 64 about ±1.5 g. What does 95% promise? If a thousand people did this experiment and each drew a bar, about 950 bars would contain the true weight. It does not say that your own bar has a 95% chance. And with a scale that always adds 5 g, more readings give you a narrow bar around the wrong answer.

<img src="figures/weight-en.svg" style="width:62.0%" alt="Repeated measurements of a 100 g weight" />

**The mean**

``` math
\bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i
```

Put everything in one pot, then pour it out in equal cups. One cup is the mean.

- $`x_i`$: One reading. The small i is its place in the line: x₁ is the first, x₂ the second.
- $`\sum_{i=1}^{n}`$: The big Σ only says “add them all”: begin at the first, i = 1, and go on to the last, n.
- $`\frac{1}{n}`$: One divided by n: share the sum equally. n is how many readings you have.
- $`\bar{x}`$: We say “x bar”. The line on its head means: not one reading, the mean of all.

**The standard deviation**

``` math
s = \sqrt{\frac{\sum_{i=1}^{n} (x_i - \bar{x})^2}{n - 1}}
```

How far does one reading usually stand from the mean? Read it from the inside out.

- $`x_i`$: One reading, for example 104 g.
- $`\bar{x}`$: The mean of all readings: the middle of the group.
- $`x_i - \bar{x}`$: How far this one stands from the middle. Below it, the answer is negative.
- $`(x_i - \bar{x})^2`$: The distance times itself. Now minus and plus cannot cancel each other, and far ones count more.
- $`\sum_{i=1}^{n}`$: Do this for every reading, from the first to the last, and add up.
- $`n - 1`$: Share by one less than the number of readings. The mean was made from the same numbers, so one of them is not free.
- $`\sqrt{\frac{\sum_{i=1}^{n} (x_i - \bar{x})^2}{n - 1}}`$: The root takes the squares back, so the answer is in grams again, not in square grams.
- $`s`$: The usual distance of one reading from the mean.

**The standard error**

``` math
SE = \frac{s}{\sqrt{n}}
```

How far would the mean move if you did everything again? The spread, made smaller by the number of readings.

- $`s`$: The standard deviation: how far single readings fall apart. More readings do not make it smaller.
- $`n`$: How many independent readings you have. Ten looks at the same scale number are one reading.
- $`\sqrt{n}`$: The root is why it gets hard: for half the error you need four times the work.
- $`SE`$: The standard error: how much the mean itself may be off by luck.

**How wide the orange bar is**

``` math
w = 1.96 \times \frac{s}{\sqrt{n}}
```

The bar goes this far to each side of the mean.

- $`\frac{s}{\sqrt{n}}`$: The standard error from above: the spread s, divided by the root of the number n.
- $`1.96`$: For bell-shaped errors, 95 of 100 fall within 1.96 standard errors. For 99 of 100 it would be 2.58.
- $`w`$: Half of the bar. We write: mean ± w.

``` python
import numpy as np

rng = np.random.default_rng(1)      # the same luck every time
true_weight, spread = 100, 6

for n in (4, 16, 64):
    readings = rng.normal(true_weight, spread, n)
    error = spread / np.sqrt(n)
    print(f"{n:3} readings: mean {readings.mean():6.1f}  ± {1.96 * error:.1f} g")

def hits(bias, n=16, people=1000):
    means = rng.normal(true_weight + bias, spread, (people, n)).mean(axis=1)
    half = 1.96 * spread / np.sqrt(n)
    return int((abs(means - true_weight) <= half).sum())

print("bars of 1,000 people that hold the true weight:", hits(bias=0))
print("the same with a scale that adds 5 g:           ", hits(bias=5))
```

What it printed when we ran it:

``` default
  4 readings: mean  100.3  ± 5.9 g
 16 readings: mean  100.2  ± 2.9 g
 64 readings: mean   99.2  ± 1.5 g
bars of 1,000 people that hold the true weight: 954
the same with a scale that adds 5 g:            88
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/mathematics_fundamentals.ipynb#scrollTo=section-uncertainty)

## A real difference, or luck?

Two groups of mice. The orange group got a medicine. The dots in each group are close together, so the difference is easy to believe.

A test compares two things: the gap between the averages, and the gap you would expect from noise alone. Take a gap of 4 with 10 mice in each group. If the mice spread by 2, noise gives about 0.9, so the gap is 4.5 times larger. Few people would call that luck. This ratio is the heart of the t-test.

> **Mirza: In a quiet room you hear a whisper. At a wedding you do not even hear your name.**
>
> The whisper is just as loud. Make the room quieter, or ask more people, before you say that nobody spoke.

Now spread the dots. The two averages have not moved. But a gap like this would now often appear even if the medicine did nothing.

Now let the same mice spread by 8. Noise alone gives about 3.6, and the gap of 4 is hardly larger. The medicine may still work, but this experiment cannot show it. What helps? More animals, a cleaner measurement, or a stronger design such as measuring each mouse before and after. Measuring the same mouse a hundred times does not count as more animals.

> **Mirza: You hear a whisper in a library. In a wedding hall you do not, although the voice is the same.**
>
> The gap between the groups is the voice. The spread of the mice is the music. The question is never only how loud the voice is.

Imagine the two groups have the same true mean. Under the model, how often would you see a difference at least this extreme in either direction? That’s the idea behind the approximate [p-value](https://doi.org/10.1080/00031305.2016.1154108) here.

A p-value of 0.03 does not mean a 3% chance that the medicine does nothing. It means that a medicine that does nothing would still give a gap like this in about 3 of 100 such experiments. It also says nothing about size. With enough mice, a useless difference of 0.1 can have a tiny p-value. So report the gap itself, with its interval, and let the reader judge whether it matters.

<img src="figures/groups-en.svg" style="width:62.0%" alt="Two groups with more or less noise" />

**The heart of the t-test**

``` math
t = \frac{\bar{x}_A - \bar{x}_B}{s \sqrt{\frac{2}{n}}}
```

The gap, divided by the gap that luck alone would make. Like a voice compared with the noise of the room.

- $`\bar{x}_A`$: The mean of group A, here the mice with the medicine.
- $`\bar{x}_B`$: The mean of group B, the mice without it.
- $`\bar{x}_A - \bar{x}_B`$: The gap between the two groups. This is the voice you want to hear.
- $`s`$: How much the mice differ inside a group. This is the noise.
- $`n`$: The mice in each group. Animals count here, not measurements of one animal.
- $`\sqrt{\frac{2}{n}}`$: Two groups, each with its own luck: that is the 2. More mice, and the root gets smaller.
- $`t`$: How many times louder the voice is than the noise. Near 0 or 1 it is easily luck.

``` python
import numpy as np

rng = np.random.default_rng(3)
n, gap = 10, 4

for spread in (2, 8):
    # two groups with exactly this gap and this spread
    z = rng.normal(size=(2, n))
    z = (z - z.mean(axis=1, keepdims=True)) / z.std(axis=1, ddof=1, keepdims=True)
    control, treated = z[0] * spread, z[1] * spread + gap
    noise = np.sqrt(control.var(ddof=1) / n + treated.var(ddof=1) / n)

    # What would luck do? Mix the labels ten thousand times
    both = np.concatenate([control, treated])
    mixed = rng.permuted(np.tile(both, (10_000, 1)), axis=1)
    by_luck = abs(mixed[:, :n].mean(axis=1) - mixed[:, n:].mean(axis=1))
    p = (np.sum(by_luck >= gap - 1e-9) + 1) / 10_001
    print(f"spread {spread}: noise {noise:.1f}  gap/noise {gap / noise:.1f}  p = {p:.4f}")
```

What it printed when we ran it:

``` default
spread 2: noise 0.9  gap/noise 4.5  p = 0.0010
spread 8: noise 3.6  gap/noise 1.1  p = 0.2794
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/mathematics_fundamentals.ipynb#scrollTo=section-signal-and-noise)

## Ask 400 questions and luck answers some.

I made up data for 20 genes with no real differences between the groups. Every orange dot is a false alarm. How many can you spot?

Each gene is one question, and at the usual limit of 0.05 we accept one false alarm in twenty. With 20 genes and nothing real, you expect one false alarm. The chance of at least one is about 64%. Nobody cheated. We simply asked many questions and looked only at the answers that shone.

> **Mirza: Call twenty friends and ask “were you just thinking of me?” One will say yes.**
>
> That is no magic, it is twenty phone calls. Ask 20,000 genes, and about a thousand say yes by luck.

Test more genes and the false alarms grow too. One study can test 20,000 genes. That is why we correct for the number of questions. One approach controls the [false discovery rate (FDR)](https://doi.org/10.1111/j.2517-6161.1995.tb02031.x).

For 20,000 genes, 0.05 lets in about 1,000 false alarms. A strict answer is to divide the limit by the number of questions: 0.05 / 20,000 = 0.0000025. That is Bonferroni, and it misses many true changes. FDR makes a different promise. If you call 200 genes at an FDR of 5%, you expect about 10 of those 200 to be false. You know roughly how much dirt is in the basket, but not which pieces.

> **Mirza: Buy a thousand lottery tickets and one will win. That does not make you a prophet.**
>
> Each gene is one ticket. With 20,000 tickets and a chance of 5%, about 1,000 win by pure luck. So the limit must become stricter.

<img src="figures/many-en.svg" style="width:62.0%" alt="False alarms when many genes are tested" />

**At least one false alarm**

``` math
P = 1 - (1 - \alpha)^m
```

It is easier to ask the other way: how likely is it that nobody cries wolf? Then take that from 1.

- $`\alpha`$: Alpha: how often one test with nothing behind it still cries “found!”. Usually 0.05.
- $`1 - \alpha`$: So this is how often one test stays quiet, as it should: 0.95.
- $`m`$: How many tests you make. For a study of genes, that can be 20,000.
- $`(1 - \alpha)^m`$: All m tests stay quiet: 0.95 times 0.95 times 0.95, m times. It melts like sugar in tea.
- $`P`$: The chance that at least one of them cries out, although nothing is there.

**The rule behind FDR**

``` math
p_{(k)} \le \frac{k}{m} q
```

Put all p-values in a line, smallest first. Each place in the line has its own limit.

- $`p_{(k)}`$: The p-value that stands at place k. The brackets mean: after sorting.
- $`k`$: The place in the line: 1 is the smallest p-value.
- $`m`$: How many tests you made in all, also the boring ones.
- $`\frac{k}{m}`$: How far along the line you are. Later places get a looser limit.
- $`q`$: The share of mistakes you accept in your list, for example 0.05.
- $`\le`$: Find the last place where this is still true. Take everybody up to there.

``` python
import numpy as np

rng = np.random.default_rng(5)

print("chance of a false alarm in 20 questions:", round(1 - 0.95**20, 2))

# 20,000 genes: 19,000 where nothing happens, 1,000 with a real change
p = np.concatenate([rng.uniform(size=19_000), rng.beta(0.05, 5, size=1_000)])
real = np.arange(20_000) >= 19_000

def fdr(p):
    """Benjamini-Hochberg: the smallest FDR at which each gene is called."""
    order = np.argsort(p)
    q = p[order] * len(p) / np.arange(1, len(p) + 1)
    q = np.minimum.accumulate(q[::-1])[::-1]
    out = np.empty_like(q)
    out[order] = np.minimum(q, 1)
    return out

for name, called in [("p < 0.05", p < 0.05),
                     ("Bonferroni", p < 0.05 / len(p)),
                     ("FDR < 5%", fdr(p) < 0.05)]:
    print(f"{name:11} called {called.sum():5}  false {(called & ~real).sum():4}  "
          f"real changes missed {(~called & real).sum():4}")
```

What it printed when we ran it:

``` default
chance of a false alarm in 20 questions: 0.64
p < 0.05    called  1921  false  972  real changes missed   51
Bonferroni  called   590  false    1  real changes missed  411
FDR < 5%    called   881  false   50  real changes missed  169
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/mathematics_fundamentals.ipynb#scrollTo=section-many-tests)

## Find the best side to look from.

Each dot is a cell. From here they look like one cloud. Drag to walk around it.

A cell measured for 2,000 genes is a point with 2,000 coordinates. Nobody can draw that. But genes do not move alone. Those that work together rise and fall together, so a few directions carry most of the pattern. PCA looks for those directions. Each one is a recipe: a little of this gene, a lot of that one, some with a minus sign.

> **Mirza: To photograph a bicycle, you stand at its side. From the front it is only a thin line.**
>
> PCA walks around your data and looks for the side view. But the photo is flat: something is always behind.

From the other side, three groups appear. The computer looks for the side where the dots are most spread out. This is called [PCA](https://doi.org/10.1038/nbt0308-303).

The first direction, PC1, is the one along which the points spread the most. PC2 is the widest one left at a right angle to it, and so on. Each comes with a share of the total spread, for example 32% and 11%. Those two numbers belong on the axes of every PCA plot. Before you start, bring the genes to a similar scale, or the busiest gene will decide everything.

> **Mirza: Hold a teapot in front of a lamp and turn it until its shadow shows the most.**
>
> From above you see only a circle. From the side you see the handle and the spout. PCA looks for that best side by itself.

The picture is only a shadow. Real cells are measured in thousands of directions. Always ask what the shadow might hide.

The widest direction is not always the interesting one. Very often PC1 separates Monday’s samples from Tuesday’s. That is a batch effect, and colouring the dots by date shows it at once. The curved maps you see in papers, UMAP and t-SNE, go further and keep mostly the close neighbours. On such a map the distance between two far islands means little. Never measure it with a ruler.

<img src="figures/pca-en.svg" style="width:62.0%" alt="A cloud of cells seen from different sides" />

**How much of the pattern PC1 holds**

``` math
\text{share of PC1} = \frac{\lambda_1}{\sum_{i} \lambda_i}
```

The spread along the first direction, divided by the spread along all directions together.

- $`\lambda_1`$: Lambda one: how widely the dots spread along the first direction, the widest one.
- $`\lambda_i`$: The same for direction number i. Every direction has its own lambda.
- $`\sum_{i} \lambda_i`$: All of them added up: the whole spread of the cloud.
- $`\text{share of PC1}`$: The number beside the axis, like “PC1: 32%”. The rest is what this shadow hides.

``` python
import numpy as np

rng = np.random.default_rng(0)

# 90 cells of three kinds, 200 genes. Each kind has 20 busy genes of its own
kind = np.repeat([0, 1, 2], 30)
cells = rng.normal(size=(90, 200))
for k in range(3):
    cells[kind == k, k * 20:(k + 1) * 20] += 3

# PCA: centre every gene, then find the widest directions
centred = cells - cells.mean(axis=0)
u, s, recipe = np.linalg.svd(centred, full_matrices=False)
where = u * s                       # the new coordinates of each cell
share = s**2 / (s**2).sum()

print("share of the spread:", [f"PC{i + 1} {q:.0%}" for i, q in enumerate(share[:4])])
for k in range(3):
    print("kind", k, "stands at", np.round(where[kind == k, :2].mean(axis=0), 1))
```

What it printed when we ran it:

``` default
share of the spread: ['PC1 20%', 'PC2 20%', 'PC3 2%', 'PC4 2%']
kind 0 stands at [-8.3  7.5]
kind 1 stands at [ -2.4 -10.8]
kind 2 stands at [10.6  3.3]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/mathematics_fundamentals.ipynb#scrollTo=section-pca)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/mathematics_fundamentals.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Give the bad scale 400 readings instead of 16.**

  ``` default
  - hits(bias=5))
  + hits(bias=5, n=400))
  ```

  Now 0 of 1,000 bars hold the true weight. With 16 readings it was 88.

  More data made the wrong answer look more certain. No program can repair a bias that nobody told it about.

- **Remove every real change. Now all 20,000 genes are pure noise.**

  ``` default
  - rng.beta(0.05, 5, size=1_000)
  + rng.uniform(size=1_000)
  ```

  The simple limit still calls 1,031 genes. FDR and Bonferroni call only one.

  A long list of genes proves nothing by itself. Ask how long the list would be if nothing had happened.

- **Add a small push to every second cell, as if it was measured on another day.**

  ``` default
  - centred = cells - cells.mean(axis=0)
  + cells[::2] += 2                     # every second cell was measured on Tuesday
  + centred = cells - cells.mean(axis=0)
  ```

  PC1 grows to 39%, and all three kinds now stand near 0 on it. The widest direction is the day, not the biology.

  A batch effect looks like a discovery. Colour the plot by date before you believe it.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/mathematics_fundamentals.ipynb) also runs in Jupyter. The files are in [`3-mathematics_fundamentals/code/`](https://github.com/arashabadi/patoq/tree/main/book/1-start-here/3-mathematics_fundamentals/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4.

## Try it yourself

Measure one small thing ten times: your pulse, or the length of a table with a short ruler. Draw the ten answers as dots.

Then ask: if I did it an eleventh time, where would the dot fall?

## Read the source

- [Importance of being uncertain](https://doi.org/10.1038/nmeth.2613)

  Krzywinski, Altman. Nature Methods, 2013

  Two pages on why a measurement needs its uncertainty.

- [The ASA Statement on p-Values](https://doi.org/10.1080/00031305.2016.1154108)

  Wasserstein, Lazar. The American Statistician, 2016

  What a p value means, and what it does not mean.

- [Controlling the False Discovery Rate](https://doi.org/10.1111/j.2517-6161.1995.tb02031.x)

  Benjamini, Hochberg. Journal of the Royal Statistical Society B, 1995

  The idea behind FDR, used in almost every gene study.

- [What is principal component analysis?](https://doi.org/10.1038/nbt0308-303)

  Ringnér. Nature Biotechnology, 2008

  A two page introduction to PCA for biologists.

- [Why Most Published Research Findings Are False](https://doi.org/10.1371/journal.pmed.0020124)

  Ioannidis. PLOS Medicine, 2005

  A famous and much debated essay about luck, small studies and trust.

### Tools, courses and books

This list is in English.

### Key Concepts

- Linear Algebra: Vectors, matrices, and their applications
- Calculus: Differential and integral calculus
- Discrete Mathematics: Combinatorics, graph theory
- Algorithms and Data Structures
- Numerical Methods

### Recommended Resources

- **Books**:
  - *Introduction to Linear Algebra* by Gilbert Strang
  - *Discrete Mathematics and Its Applications* by Kenneth H. Rosen
  - *Numerical Recipes* by William H. Press et al.
- **Online Courses**:
  - [Linear Algebra](https://www.edx.org/course/linear-algebra-foundations-to-frontiers) on edX

### Statistics fundamentals and resources

### Key Concepts

- Probability Theory: Distributions, random variables
- Statistical Inference: Hypothesis testing, confidence intervals
- Regression Analysis: Linear and non-linear models
- Multivariate Statistics
- Machine Learning Basics

### Recommended Resources

- **Books**:
  - *The Elements of Statistical Learning* by Trevor Hastie et al.
  - *Applied Multivariate Statistical Analysis* by Richard A. Johnson
  - *Statistical Inference* by George Casella and Roger L. Berger
- **Online Courses**:


# How do you explain a job to a machine that knows nothing?

In small steps, each so clear that it cannot be misunderstood.

## A wall that tells you how to build it.

Imagine making a mural from glazed bricks like the ones you’d see in an ancient Persian palace. I’ve numbered the pieces, like the bags in a furniture kit. Can you put them in order?

> **Mirza: “Add salt until it is good” is fine for a cook. A machine asks: how many grams, and what is good?**
>
> An algorithm is a recipe for somebody who has never eaten.

Here’s my rule. Read the mark, place the brick, then pick up the next one. You can follow the rule before you know what the whole wall looks like.

Look at what the rule really contains: an input (the pile of bricks), an order, a step that repeats, and a moment to stop. Almost every program is built from these few things: do this, then that; repeat; and *if* something is true, do something else. “If the mark is missing, put the brick aside” is such a choice. Beginners forget it most often, and real data is full of missing marks.

> **Mirza: An algorithm is a recipe for a cook who never guesses.**
>
> “Add some salt” does not work. “Add 5 grams. If there is no salt, stop and tell me” does.

A list of clear steps like this is an algorithm. A program is an algorithm written in a language a computer can follow, such as [Python](https://www.python.org/) or [R](https://www.r-project.org/).

Here is a small one from biology, in words: go through a DNA text letter by letter, count G and C, divide by the length. In Python it is one line: `(seq.count("G") + seq.count("C")) / len(seq)`. For GATTACA that is 2 of 7, about 0.29. Now ask what it should do with an empty text, or with the letter N, which means “unknown”. Answering that is most of the work.

<img src="figures/bricks-en.svg" style="width:62.0%" alt="Marked bricks finding their places" />

``` python
# The wall: read the mark, place the brick, take the next one
pile = [("lion", 3), ("flower", 1), ("archer", 4), ("wing", 2), ("broken", None)]
wall, aside = {}, []

for brick, mark in pile:
    if mark is None:
        aside.append(brick)
    else:
        wall[mark] = brick
print([wall[m] for m in sorted(wall)], "aside:", aside)

# The same idea in biology: the share of G and C in a DNA text
def gc_share(seq):
    known = [letter for letter in seq.upper() if letter in "ACGT"]
    if not known:                   # an empty text, or only N
        return None
    return sum(letter in "GC" for letter in known) / len(known)

for seq in ("GATTACA", "GGNNCC", ""):
    print(repr(seq), gc_share(seq))
```

What it printed when we ran it:

``` default
['flower', 'wing', 'lion', 'archer'] aside: ['broken']
'GATTACA' 0.2857142857142857
'GGNNCC' 1.0
'' None
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb#scrollTo=section-algorithm)

## Find one name among a thousand.

You have a list of 1,024 names in alphabetical order. You could check them one by one. In the worst case that is 1,024 looks.

> **Mirza: You do not read a dictionary from page one to find “tea”. You open it in the middle.**
>
> Too far? Take the left half, and again. Ten openings are enough for a thousand pages.

Or open the list in the middle and ask: before or after? One question removes half of the names.

Each question halves what is left: 1,024, 512, 256 and so on down to 1. The number of halvings is the logarithm to base 2, and 2 multiplied by itself ten times is 1,024. This only works because the list is sorted. Sorting costs time once, and then every search is cheap. The same trade is everywhere: prepare the data well, and later questions become fast.

> **Mirza: You never look for a name in a phone book page by page. You open it in the middle.**
>
> Too far? Take the left half. Not far enough? The right one. Ten times, and a book of a thousand pages is down to one.

Ten questions are enough. For a million names, twenty. A better method often helps more than a faster computer.

Programs that place reads on a genome use the same idea. Nobody compares a read with all three billion places. The genome is first turned into an index, a kind of sorted book of all its endings, and then each read finds its place in a few small steps. A machine twice as fast would halve the time of the slow way. The index makes it millions of times faster.

<img src="figures/halve-en.svg" style="width:62.0%" alt="Finding one name by halving the list" />

``` python
def one_by_one(names, wanted):
    for looks, name in enumerate(names, 1):
        if name == wanted:
            return looks

def halving(names, wanted):
    low, high, looks = 0, len(names) - 1, 0
    while low < high:
        middle = (low + high) // 2
        looks += 1                  # one question: is it after the middle?
        if wanted > names[middle]:
            low = middle + 1
        else:
            high = middle
    return looks if names[low] == wanted else None

for size in (1024, 1_000_000):
    names = [f"gene_{i:07}" for i in range(size)]       # already sorted
    most = max(halving(names, names[0]), halving(names, names[-1]))
    print(f"{size:,} names: up to {one_by_one(names, names[-1]):,} looks, or {most} questions")
```

What it printed when we ran it:

``` default
1,024 names: up to 1,024 looks, or 10 questions
1,000,000 names: up to 1,000,000 looks, or 20 questions
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb#scrollTo=section-search)

## Save every step, not only the last.

I changed a file yesterday and now I want my old version back. [Git](https://git-scm.com/book/en/v2) remembers the versions I committed. Drag the handle to travel back in time.

A commit is a snapshot of all your files at one moment, with a short note, a date and a name. Git gives each one a long code made from its contents, so nobody can quietly change the past. When you publish, you can write that code in the paper, and a reader can fetch exactly the version that made your figure.

> **Mirza: Before you cut your own hair, take a photo.**
>
> Git takes that photo of your files, as often as you like. My moustache has 214 versions.

I try new ideas on a [branch](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell). I can come back to the main version whenever I need it.

If the idea works, join the two roads. If not, leave it. In six months this history will tell you what you did and why.

Joining two roads is called a merge. If both changed the same line, Git stops and asks you to choose. That is not an error, it is good manners. Two habits help: commit small steps that do one thing, and write why, not what. “Remove sample 7, wrong tissue” is worth more than “update”. Keep big data files out of Git; store them elsewhere and keep the link. You can practise all of it in [the Git lesson](https://arashabadi.github.io/patoq/en/git-github.html).

<img src="figures/commits-en.svg" style="width:62.0%" alt="Going back through saved versions" />

``` bash
# A safe place: a new, empty folder
cd "$(mktemp -d)"
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"

echo "threshold = 10" > settings.txt
git add settings.txt
git commit -qm "Start with threshold 10"

# Try an idea on its own road
git switch -qc stricter
echo "threshold = 20" > settings.txt
git commit -qam "Use 20, because 10 keeps empty drops"

# Back to the main road: the file is the old one again
git switch -q main
cat settings.txt

# The idea worked, so join the roads
git merge -q stricter
cat settings.txt

# See every step, and read an old version without changing anything
git log --oneline --graph
git show HEAD~1:settings.txt
```

What it printed when we ran it:

``` default
threshold = 10
threshold = 20
* 8402362 Use 20, because 10 keeps empty drops
* 866c6df Start with threshold 10
threshold = 10
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb#scrollTo=section-git)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Let the unknown letters count too.**

  ``` default
  -  if letter in "ACGT"]
  + ]
  ```

  GGNNCC falls from 1.0 to 0.67. No error, only another number.

  The program did what it was told. Missing data hurts most when nothing complains.

- **Make the list four times longer.**

  ``` default
  - (1024, 1_000_000)
  + (1024, 4_000_000)
  ```

  One by one needs four times more looks. Halving needs only two more questions: 22 instead of 20.

  A good method hardly notices that the data grew. Before you pay for a bigger machine, look at the method.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/computer_science_fundamentals.ipynb) also runs in Jupyter. The files are in [`4-computer_science_fundamentals/code/`](https://github.com/arashabadi/patoq/tree/main/book/1-start-here/4-computer_science_fundamentals/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, Bash 3.2, Git 2.50.

## Try it yourself

Write the steps for making tea so that a person who has never seen a kitchen could follow them. Give the list to a friend and watch where they get stuck.

That is what debugging feels like.

## Read the source

- [Basic local alignment search tool](https://doi.org/10.1016/S0022-2836(05)80360-2)

  Altschul and others. Journal of Molecular Biology, 1990

  BLAST. A clever search that made it possible to compare a sequence with a whole library.

- [Ten Simple Rules for Taking Advantage of Git and GitHub](https://doi.org/10.1371/journal.pcbi.1004947)

  Perez-Riverol and others. PLOS Computational Biology, 2016

  How scientists use Git, step by step.

- [Good enough practices in scientific computing](https://doi.org/10.1371/journal.pcbi.1005510)

  Wilson and others. PLOS Computational Biology, 2017

  Simple habits for people who are just starting to work with data.

- [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2)

  Harris and others. Nature, 2020

  The library under most scientific work in Python.

### Tools, courses and a short Git tutorial

This list is in English.

- *Bioinformatics Data Skills* by Vince Buffalo

### Git basic resources

#### Books

- [head first git](https://i-love-git.com/)

#### Online courses

- [git - the simple guide - no deep shit!](https://rogerdudler.github.io/git-guide/)
- [Git Tutorial - Medium by Jaaeehoonkim](https://medium.com/@jaaeehoonkim/git-tutorial-1-31d0b1db1940)

### Git advanced resources

#### Books

- The best and most reliable: [Free book of Pro Git](https://git-scm.com/book/en/v2)
- [Happy Git and GitHub for the useR](https://happygitwithr.com/)

#### Online courses

- [Introduction to Git and GitHub](https://www.coursera.org/learn/introduction-git-github) on Coursera

### Git in Persian

- [دوره رایگان، جذاب و خیلییی کوتاه گیت جادی تو فرادرس](https://faradars.org/courses/fvgit9609-git-github-gitlab)
- [Milad Bahrami youtube playlist](https://www.youtube.com/playlist?list=PLhpS3tgUDZcpamFNTdjXyRKzFGaBAkcLq)
- [Ashkan Rahmani youtube playlist](https://www.youtube.com/playlist?list=PLG-hncsy5aQ4keIG-pNoGj-zzU7TpFNPR)
- [Git mag youtube playlist](https://www.youtube.com/playlist?list=PL1xdRbCBrpofX93iVIkyujskR4cCy261S)
- [Salar Hagh youtube playlist](https://www.youtube.com/playlist?list=PLprvbQiR3cN9M3g22ui3MiEFkqLpVubAU)
- [neolearn youtube video](https://www.youtube.com/watch?v=TEx_mRpIDkA)
- [Sarvin Style Coding youtube video](https://www.youtube.com/watch?v=xDdal3QSypE)

### Git fast tutorial

<img src="figures/git_finalfinal.jpg" style="width:62.0%" alt="Source: Google Images" />

#### What is Version Control?

Imagine you’re writing a research paper. You make changes, save different versions, and sometimes want to go back to previous versions. Version control is like having a time machine for your files - it helps you track changes, collaborate with others, and maintain a history of your work.

Git was made by Linus Torvalds, the same person who made Linux! It is like a super-powered save system. Instead of saving files with names like `paper_FINAL_final_UPDATED_NEW.docx` or `proj_NEW_LASTEST.R`, Git keeps track of all changes automatically.

#### Basic Git Concepts & Commands

- **Repository (Repo)**: Think of it as a project folder that Git watches. Like a photo album that keeps track of all your project’s versions. **Local repo** is a copy of the remote repo on your computer. **Remote repo** can be the version stored on GitHub or GitLab.

- **Commit**: Like taking a snapshot of your work. Each commit is a saved point you can return to. Like saving a checkpoint in a video game or giving your file a name/version.

<img src="figures/git-medium.png" style="width:62.0%" alt="Git in a nutshell - Source" />

- **Branch**: Like creating a parallel universe for your work. You can experiment without affecting the main project. Like writing a draft of your paper without changing the original. Also can be used to collaborate with others, simultaneously working on the same project! You can **Merge** your changes back to the main branch after you are done. Master/Main branch is the main branch of the repo.

<img src="figures/git-branches-merge.png" style="width:62.0%" alt="Git Branches - Source" />

``` bash
# Start a new project (create a new repository)
git init

# Check the status of your files
git status

# Add files to be saved (staging)
git add filename.txt    # Add specific file
git add .              # Add all files

# Save your changes (commit)
git commit -m "Description of changes"

# See your project history
git log

# Reset your branch to the latest commit. Careful: this deletes every change you have not committed
git reset --hard
```

#### GitHub: Your Project’s Home on the Internet

<img src="figures/github.jpg" style="width:62.0%" alt="GitHub vs Bitbucket vs GitLab" />

GitHub is like a social network for your code. It’s where you can store your projects online, collaborate with others and share your work with the world. GitHub has **Repository Hosting** - a cloud storage specifically for code, **Issue Tracking** - a to-do list for your project and bug reporting, **Pull Requests** - suggesting changes to someone else’s work or requesting changes to your own work, **Code Review** - peer review process for your code, and **CI/CD** features. Common workflows in GitHub: **Fork a Repository**: Like making a copy of someone else’s project. You can modify it without affecting the original. **Push Changes**: Like uploading your changes to GitHub. **Clone a Repository**: Like downloading a project to your computer.

``` bash
# Clone a repository
git clone https://github.com/username/repository.git

# Get updates from remote repository
git pull

# Send your changes to remote repository
git push
```

#### Common Scenarios and Best Practices

When working with Git, follow these key practices: write short & clear commit messages to document changes, create feature branches for new work, keep your local copy updated regularly, and review changes before committing. For beginners, **start with basic commands and simple projects**, you can utilize visual tools like GitHub Desktop or VS Code’s Git integration but I prefer to use the command line (more straightforward), learn from mistakes. Git maintains history so you can always revert!!

What usually happens daily:

1.  **Starting a New Project**

    ``` bash
    git init
    git add .
    git commit -m "Initial commit"
    ```

- **Note**: I prefer to initialize a new repository in GitHub with a README file and LICENSE, and then clone it to my local machine.

2.  **Updating Your Work**

    ``` bash
    git pull
    # Make changes
    git add .
    git commit -m "Description of changes"
    git push
    ```

3.  **Working with Branches**

    ``` bash
    git checkout -b new-branch-name
    # Make changes
    git add .
    git commit -m "Description of changes"
    git push
    git checkout main
    git merge new-branch-name
    ```

<img src="figures/git-bcell-r.png" style="width:62.0%" alt="Git and B Cell Analogy!" />

### R books and courses

- *R for Data Science* by Hadley Wickham
- [R Programming](https://www.coursera.org/learn/r-programming) on Coursera

### Python basic resources

#### Books

- *Python for Biologists* by Martin Jones

### Python advanced resources

#### Online courses

- [Python for Data Science and AI](https://www.coursera.org/learn/python-for-applied-data-science-ai) on Coursera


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


# Which one is the real final version?

Git keeps a diary of your folder, on your own computer. GitHub is a website that holds a copy of the diary, so that other people can read it and help. You can use the first without the second.

## Start a diary.

`git init` turns a folder into a repository. The diary lives in a hidden folder called `.git`. Delete that one, and the history is gone while your files stay.

One project, one repository. Start it on the first day, when there are three files, and not on the last day, when there are three hundred. And never start one in your home folder, or Git will want to know about your holiday photos.

> **Mirza: You buy the photo album before the baby walks, not after.**
>
> One git init on the first day, and every first step is in it.

``` bash
git init
git status
```

``` bash
# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -b main        # the diary is a hidden folder called .git
git status --short      # ?? means: Git sees it but does not remember it
```

What it printed when we ran it:

``` default
Initialized empty Git repository in /tmp/tmp.oNsVPihSdx/mice/.git/
?? notes.txt
?? samples.csv
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-start-a-diary)

## Choose what goes into the picture.

`git add` moves a change to the middle column, the staging area. Nothing is saved yet. It is like asking people to stand together before the photograph.

Why this extra step? Because you often did two things at once: repaired a mistake and tried a new colour. Stage the repair, commit it, then stage the colour. Later somebody can take back one without losing the other. Avoid `git add .` until you have read `git status`.

> **Mirza: Before the family photo you tell people to stand together. Only those in front of the camera will be in it.**
>
> git add calls them to the front. git commit presses the button. Whoever is still in the kitchen is not in the picture.

``` bash
git add samples.csv notes.txt
git status
git restore --staged notes.txt
```

``` bash
# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -q -b main

git add samples.csv notes.txt
git status --short                  # A: ready for the next picture

git rm -q --cached notes.txt        # before the first commit, this takes it out again
git status --short                  # later you can use: git restore --staged notes.txt
```

What it printed when we ran it:

``` default
A  notes.txt
A  samples.csv
A  samples.csv
?? notes.txt
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-choose)

## Click. A commit.

A commit is a photograph of all tracked files at one moment, with your name, the time and a message. Its code, such as `ef86f39`, is computed from the content, so two different states never share one.

Write the message for the person who is angry at two in the morning, probably you. First line: what this commit does, in under about 50 letters, as an order: “Remove mouse 7, wrong tissue”. If the reason is long, leave an empty line and explain. “Update” and “fix” help nobody.

> **Mirza: On the back of a good photo somebody wrote where it was and why everybody laughs.**
>
> “Update” is a photo with nothing on the back. In a year nobody knows who that uncle is.

``` bash
git commit -m "Add sample table"
git log --oneline
git commit -m "Again"
```

``` bash
# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -q -b main
git config user.name "Mirza"                # only for this folder
git config user.email "mirza@example.com"

git add samples.csv notes.txt
git commit -m "Add sample table"
git log --oneline
```

What it printed when we ran it:

``` default
[main (root-commit) aef9a41] Add sample table
 2 files changed, 5 insertions(+)
 create mode 100644 notes.txt
 create mode 100644 samples.csv
aef9a41 Add sample table
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-take-the-photo)

## What did I change?

`git diff` shows the change line by line: `+` is new, `-` is gone. Read it before every commit. It takes ten seconds and catches the test line you forgot.

Git compares text by lines. That is perfect for code, tables and notes, and useless for Word files, pictures and Excel sheets, where it can only say “something is different”. So keep what you want to follow as text: `.csv`, `.md`, `.py`, `.R`. A Jupyter notebook is text too, but its outputs fill the diff; clear them before you commit.

> **Mirza: Before you pay, you look over the receipt. Sometimes there is a melon you never bought.**
>
> git diff is the receipt. Green came in, red went out. Is there a melon?

``` bash
git diff
git add samples.csv
git diff --staged
git commit -m "Add mouse 4"
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

echo "mouse_4,control,9" >> samples.csv
git diff                            # changed, not yet chosen

git add samples.csv
git diff --staged                   # what the next commit will hold
git commit -qm "Add mouse 4"
git show --stat
```

What it printed when we ran it:

``` default
diff --git a/samples.csv b/samples.csv
index fb34b98..b738d49 100644
--- a/samples.csv
+++ b/samples.csv
@@ -2,3 +2,4 @@ sample,group,count
 mouse_1,treated,12
 mouse_2,control,7
 mouse_3,treated,15
+mouse_4,control,9
diff --git a/samples.csv b/samples.csv
index fb34b98..b738d49 100644
--- a/samples.csv
+++ b/samples.csv
@@ -2,3 +2,4 @@ sample,group,count
 mouse_1,treated,12
 mouse_2,control,7
 mouse_3,treated,15
+mouse_4,control,9
commit 87132b012509594eebaab255d053e3f0cabe8551
Author: Mirza <mirza@example.com>
Date:   Sun Dec 27 19:15:12 2026 +0000

    Add mouse 4

 samples.csv | 1 +
 1 file changed, 1 insertion(+)
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-see-the-change)

## I broke it. Help!

`git restore file` brings the file back as it was in the last commit, or as you staged it. The unsaved text is gone, and Git cannot bring it back, because it never saw it.

This is the main rule of safety: what is committed is very hard to lose, what is not committed is easy to lose. So commit often, also when the work is ugly. In older texts you find `git checkout -- file` for the same job. `git reset --hard` throws away everything that is not committed; do not copy it from the internet.

> **Mirza: You painted the wall green and hate it. The last photo shows the old white.**
>
> git restore paints it white again. But the green is gone for good, so be sure that you hate it.

``` bash
git restore samples.csv
cat samples.csv
rm notes.txt
git restore notes.txt
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

echo "oops" > samples.csv           # I broke it
git restore samples.csv             # back to the last commit. The unsaved text is lost
cat samples.csv

rm notes.txt                        # I deleted it
git restore notes.txt
ls
```

What it printed when we ran it:

``` default
sample,group,count
mouse_1,treated,12
mouse_2,control,7
mouse_3,treated,15
notes.txt
samples.csv
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-go-back)

## Not everything belongs in the diary.

A text file called `.gitignore` lists what Git should not see. A line like `data/` means a whole folder, `*.bam` means every file with this ending.

Leave out: raw data, results you can make again, the `work/` folder of Nextflow, and above all passwords, keys and patient data. A secret that was committed once stays in the history even after you delete the file, so treat it as public and change it. GitHub warns above 50 MiB for one file and [refuses above 100 MiB](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github). Sequencing data belongs in an archive such as GEO or SRA, with the address in your README.

> **Mirza: You take photos of the house for the visitors, but not of the key under the flowerpot.**
>
> A key that was on one photo is known. Do not hide the photo, change the lock.

``` bash
echo 'data/' > .gitignore
git status
git add .gitignore
git commit -m "Ignore raw data"
```

``` bash
# A new practice folder with two files
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt

git init -q -b main
git config user.name "Mirza"                # only for this folder
git config user.email "mirza@example.com"
mkdir data && echo "raw reads" > data/mouse_1.fastq
echo "secret=123" > .env

cat > .gitignore <<'EOF'
# Big or private files stay out of Git
data/
*.bam
*.fastq.gz
.env
work/
.nextflow*
EOF

git add .
git status --short                  # no data, no .env
git commit -qm "Add table and the list of files to leave out"
git check-ignore -v data/mouse_1.fastq .env     # which rule keeps each one out?
```

What it printed when we ran it:

``` default
A  .gitignore
A  notes.txt
A  samples.csv
.gitignore:2:data/  data/mouse_1.fastq
.gitignore:5:.env   .env
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-leave-things-out)

## Try an idea without fear.

A branch is a second road. `git switch -c try-filter` makes it and walks onto it. Your commits go there, and `main` stays as it was.

A branch costs nothing. It is not a copy of the folder, only a small name tag that points to a commit and moves forward with you. When you switch, Git changes the files in your folder to match. This surprises everybody the first time: the file is not lost, it lives on the other road.

> **Mirza: You try the new spice in a small pan, not in the pot for twenty guests.**
>
> A branch is the small pan. If it tastes bad, only you know.

``` bash
git switch -c try-filter
echo 'Leave out mouse 2.' >> notes.txt
git commit -am "Leave out mouse 2"
git switch main
cat notes.txt
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git switch -c try-filter            # make a branch and walk on it
echo "Leave out mouse 2." >> notes.txt
git commit -qam "Leave out mouse 2"

git switch main                     # the folder itself changes
cat notes.txt                       # without the new line
git log --oneline --graph --all
```

What it printed when we ran it:

``` default
Switched to a new branch 'try-filter'
Switched to branch 'main'
Mouse 2 came late.
* 44e48a7 Leave out mouse 2
* aef9a41 Add sample table
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-a-second-road)

## Bring the idea home.

Stand on the road that should receive the work, usually `main`, and say `git merge try-filter`. If both roads have moved, Git makes a commit with two parents.

How does it know? It looks for the last commit both roads share, and compares each side with it. A line changed on one side only is taken from that side. If `main` has not moved at all, there is nothing to join; Git just slides the name tag forward. That is called a fast-forward.

> **Mirza: Two people write one shopping list. One adds milk, the other adds bread. Put together: both.**
>
> Only when both change the same line, tea or coffee, somebody has to decide.

``` bash
git merge try-filter
git log --oneline
git branch -d try-filter
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git switch -qc try-filter
echo "Leave out mouse 2." >> notes.txt
git commit -qam "Leave out mouse 2"

git switch -q main
echo "mouse_4,control,9" >> samples.csv
git commit -qam "Add mouse 4"

git merge --no-edit try-filter      # two files on two roads: Git joins them alone
git branch -d try-filter
git log --oneline --graph
```

What it printed when we ran it:

``` default
Merge made by the 'ort' strategy.
 notes.txt | 1 +
 1 file changed, 1 insertion(+)
Deleted branch try-filter (was daed8c0).
*   b5dcef5 Merge branch 'try-filter'
|\
| * daed8c0 Leave out mouse 2
* | a986b1b Add mouse 4
|/
* aa72fff Add sample table
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-join-the-roads)

## Two people, one line.

Both sides changed the same line. Git stops and writes both versions into the file, between marks. You are the judge.

Open the file, write how it should be, delete the lines with `<<<<<<<`, `=======` and `>>>>>>>`, then `git add` and `git commit`. If you panic, `git merge --abort` puts everything back as it was. Small commits and merging every few days make conflicts rare and short. Then run your test: Git joins lines, it does not know whether the result makes sense.

> **Mirza: Two people corrected the same sentence in the same letter. Git will not guess who is right. It asks you.**
>
> It is not a fault. It puts both sentences side by side and waits. Keep one, or write a third.

``` bash
git merge lab
cat notes.txt
echo 'Mouse 2 recovered.' > notes.txt
git add notes.txt
git commit -m "Settle mouse 2"
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git switch -qc lab
echo "Mouse 2 is fine." > notes.txt
git commit -qam "Mouse 2 is fine"

git switch -q main
echo "Mouse 2 is ill." > notes.txt
git commit -qam "Mouse 2 is ill"

git merge lab || true               # the same line, two stories. Git stops
cat notes.txt                       # yours is above =======, theirs is below
# Changed your mind? git merge --abort

echo "Mouse 2 recovered." > notes.txt   # write the true text, without the marks
git add notes.txt
git commit -qm "Settle mouse 2"
git log --oneline --graph
```

What it printed when we ran it:

``` default
Auto-merging notes.txt
CONFLICT (content): Merge conflict in notes.txt
Automatic merge failed; fix conflicts and then commit the result.
<<<<<<< HEAD
Mouse 2 is ill.
=======
Mouse 2 is fine.
>>>>>>> lab
*   d7acd97 Settle mouse 2
|\
| * a65a8a2 Mouse 2 is fine
* | 208306f Mouse 2 is ill
|/
* aa72fff Add sample table
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-two-stories)

## Take back an old step.

`git revert` makes a new commit that does the opposite of an old one. The mistake and its repair both stay in the diary.

Once other people have your commits, never rewrite them; their diaries would no longer fit yours. `revert` is the polite way. While a commit is still only on your computer you may repair it: `git commit --amend` replaces the last one, for example to correct its message.

> **Mirza: You already told everybody the party is on Friday. You cannot make them forget it.**
>
> You send a second message: “Not Friday, Saturday.” That is a revert: polite, and everybody can follow.

``` bash
git revert HEAD
cat samples.csv
git log --oneline
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

echo "mouse_1,treated,12" > samples.csv
git commit -qam "Tidy table"        # a mistake, and already committed

git revert --no-edit HEAD           # a new commit that undoes the last one
cat samples.csv
git log --oneline                   # nothing was rubbed out
```

What it printed when we ran it:

``` default
[main 9d7bbbd] Revert "Tidy table"
 Date: Sun Dec 27 19:15:13 2026 +0000
 1 file changed, 3 insertions(+)
sample,group,count
mouse_1,treated,12
mouse_2,control,7
mouse_3,treated,15
9d7bbbd Revert "Tidy table"
be50471 Tidy table
aa72fff Add sample table
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-take-it-back)

## A copy far from your coffee cup.

`git push` sends your commits to GitHub. The address is saved under the short name `origin`. The first time you add `-u origin main`; later `git push` is enough.

Only commits travel. What you did not commit, GitHub does not know. If somebody else pushed before you, Git refuses and asks you to `git pull` first: fetch their work, join it with yours, and push again. Do not answer with `--force`. It means “delete what they did”.

> **Mirza: One key in your pocket and one at your mother’s. You are glad on the day you need it.**
>
> Until you push, all your keys are in the same pocket. The one with the hole.

``` bash
git push -u origin main
echo 'Checked.' >> notes.txt
git commit -am "Checked"
git push
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

# A folder plays the part of GitHub, so you can practise without an account
git init -q --bare -b main ../practice-github.git
git remote add origin ../practice-github.git
# In real life: git remote add origin git@github.com:YOUR-NAME/mice.git

git push -u origin main             # the first time
echo "Checked." >> notes.txt
git commit -qam "Note the check"
git push                            # after that, this is enough
git status -sb
```

What it printed when we ran it:

``` default
To ../practice-github.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
To ../practice-github.git
   aa72fff..ce0c2aa  main -> main
## main...origin/main
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-send-it)

## New laptop, old diary.

`git clone` brings the whole repository, with every commit, to another computer. This is also how you get somebody else’s code.

A good rhythm for a shared project: `git pull` when you sit down, small commits while you work, `git push` before you leave. The files you ignored are not there, so your README must say where the data comes from. If a colleague can clone, follow the README and get your figure, you have done it right.

> **Mirza: A new phone, you sign in, and all the photos come home.**
>
> git clone brings the files and the whole album: every version, every note on the back.

``` bash
git clone https://github.com/mirza/mice.git
cd mice
git log --oneline
ls
git pull
```

``` bash
# A new practice folder with one commit
mkdir -p "$(mktemp -d)/mice" && cd "$_"
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
echo "Mouse 2 came late." > notes.txt
git init -q -b main
git config user.name "Mirza"
git config user.email "mirza@example.com"
git add . && git commit -qm "Add sample table"

git init -q --bare -b main ../practice-github.git
git remote add origin ../practice-github.git
git push -qu origin main

cd ..                               # a new laptop
git clone -q practice-github.git mice-again
cd mice-again
# In real life: git clone git@github.com:YOUR-NAME/mice.git
git log --oneline                   # the whole diary came back
git pull                            # ask for news before you start work
```

What it printed when we ran it:

``` default
aa72fff Add sample table
Already up to date.
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb#scrollTo=section-get-it-back)

## Working together on GitHub

You may not write into somebody else’s repository, and in a good team you do not write straight into `main` either. You ask. The question is called a pull request, and it goes like this:

1.  **Fork** the repository if it is not yours. That makes your own copy on GitHub. Then clone it.
2.  **Branch.** `git switch -c fix-legend`. One branch for one idea.
3.  **Commit and push** the branch. GitHub then shows a button, “Compare and pull request”.
4.  **Explain** what changes and why. Link the issue: “Closes \#12” closes it by itself at the end.
5.  **Review.** People comment on single lines. Tests run by themselves. You push more commits, and the pull request grows with them.
6.  **Merge,** then delete the branch. The history stays.

A pull request is also useful when you work alone: it is the moment when you read your own work once with fresh eyes. You can practise with this book. Every page has the link “Edit on GitHub” at its end, and [here is how](https://arashabadi.github.io/patoq/en/about.html#join). Only a note, without any code? [Your first note on GitHub](https://arashabadi.github.io/patoq/en/first-issue.html).

## The first time on your computer

Install Git from [git-scm.com](https://git-scm.com/downloads), and on Windows inside WSL with `sudo apt install git`. Tell it who you are. This name and address are written into every commit, and everybody can read them. GitHub can give you a [private address](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address) for this.

``` bash
git config --global user.name "Your Name"
git config --global user.email "you@example.org"
git config --global init.defaultBranch main
```

**Signing in.** GitHub does not accept your password in the terminal. The easy way is the [GitHub CLI](https://cli.github.com/): `gh auth login` opens the browser and does the rest. The classic way is an [SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh): `ssh-keygen -t ed25519` makes a pair, you give GitHub the half that ends in `.pub`, and the other half never leaves your computer.

**No terminal today?** [GitHub Desktop](https://desktop.github.com/) and the Source Control panel of VS Code do the same things with buttons. The words are the same: stage, commit, branch, push.

## What to do when…

- `git status`

  I am lost. It also tells you the next command.

- `git restore file`

  I want the last saved version of this file.

- `git restore --staged file`

  I staged it by mistake.

- `git commit --amend`

  The last message is wrong, and I have not pushed.

- `git revert abc1234`

  An old commit was a mistake, and others have it.

- `git merge --abort`

  The conflict scares me. Let me out.

- `git switch -c rescue abc1234`

  I want to look at an old state, on its own branch.

- `git reflog`

  I think I lost a commit. It is probably here.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/git-github.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Use reset instead of revert.**

  ``` default
  - git revert --no-edit HEAD 
  + git reset -q --hard HEAD~1 
  ```

  The table is back, but the diary has only one line. The mistake and its repair are both gone.

  Two commands, the same file, a different history. AI may suggest either one, and only you know whether others already have your commits.

- **Delete the line .env from the list.**

  ``` default
  - *.fastq.gz
  - .env
  - 
  + *.fastq.gz
  + 
  ```

  Git is now ready to save the secret file: “A .env”.

  One missing line can publish a password. Read git status before every commit, above all when AI did the work.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/git-github.ipynb) also runs in Jupyter. The files are in [`2-git-github/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/2-git-github/code). We ran them with Bash 3.2, Git 2.50.

## Try it yourself

Take a folder you really work in, or make one with three notes. Start a repository, write a `.gitignore`, and make three commits on three days. On the fourth day read `git log`. Do the messages tell you what happened?

Then delete a file on purpose and bring it back. Do it once while you are calm. You will be glad later.

## Read the source

- [Pro Git](https://git-scm.com/book/en/v2)

  Chacon, Straub

  The whole book is free, and also exists in Persian in part. Chapters 1 to 3 are enough.

- [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)

  GitHub Docs

  The official description of the six steps above.

- [Version Control with Git](https://swcarpentry.github.io/git-novice/)

  Software Carpentry

  A half-day course made for scientists.

- [A Quick Introduction to Version Control with Git and GitHub](https://doi.org/10.1371/journal.pcbi.1004668)

  Blischak and others. PLOS Computational Biology, 2016

  Written for biologists, with an example.

- [Excuse me, do you have a moment to talk about version control?](https://doi.org/10.1080/00031305.2017.1399928)

  Bryan. The American Statistician, 2018

  Why it is worth it for people who analyse data.


# Why does it run on your computer and not on mine?

Because your tools are different. Conda gives each project its own room with its own tools. Docker packs the whole room into a box you can send. Learn the first this week and the second when you need it.

## Part 1. Conda, a room for each project

Install tools without fear, keep two versions side by side, and write down what you used.

## Make a room.

`conda create -n align` makes an environment called align. After it come the tools. `-c` names the shelves, called channels, where Conda looks. Biology tools live on [Bioconda](https://bioconda.github.io/).

Conda brings ready programs, not source code, for Python, R, C and everything else. It also brings what those programs need. Before it installs anything, a solver searches for one set of versions in which everybody agrees. Give it all your tools in one command; it then finds a better answer than if you add them one by one.

> **Mirza: Tell the shop everything at once: tent, stove, pots. Then the parts fit each other.**
>
> Buy them one by one, and the third pot does not fit the first stove. The solver feels the same.

``` bash
conda create -n align -c conda-forge -c bioconda samtools=1.21 bwa
samtools --version
conda env list
```

``` bash
# Needs Conda with internet. Makes a new environment and changes nothing else
conda create -y -n align -c conda-forge -c bioconda samtools=1.21 bwa=0.7.18
conda env list
```

What it printed when we ran it:

``` default
Retrieving notices: done
Channels:
 - conda-forge
 - bioconda
 - defaults
Platform: osx-arm64
Collecting package metadata (repodata.json): done
Solving environment: done

## Package Plan ##

  environment location: ~/miniforge3/envs/align

  added / updated specs:
    - bwa=0.7.18
    - samtools=1.21

The following NEW packages will be INSTALLED:

  bwa                bioconda/osx-arm64::bwa-0.7.18-hba9b596_2
  bzip2              conda-forge/osx-arm64::bzip2-1.0.8-h4e30115_10
  c-ares             conda-forge/osx-arm64::c-ares-1.34.9-h74c22ad_0
  ca-certificates    conda-forge/noarch::ca-certificates-2026.11.20-hbd8a1cb_0
  htslib             bioconda/osx-arm64::htslib-1.21-hfcd771d_1
  icu                conda-forge/osx-arm64::icu-79.1-py311h7f96da7_0
  krb5               conda-forge/osx-arm64::krb5-1.22.5-h773d808_2
…
# * -> active
# + -> frozen
align                    ~/miniforge3/envs/align
new                      ~/miniforge3/envs/new
old                      ~/miniforge3/envs/old
qc                       ~/miniforge3/envs/qc
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-make-a-room)

## Walk in, walk out.

A tool answers only while you are in its room. `conda activate align` takes you in and `conda deactivate` takes you out.

There is no magic in it. Activating puts the folder of this room at the front of `PATH`, the list from [the lesson on the terminal](https://arashabadi.github.io/patoq/en/terminal.html#read-the-error), so its tools are found first. `which samtools` proves it. Leave the first room, `base`, empty: when `base` breaks, Conda itself breaks.

> **Mirza: You look for the hammer in the living room. It hangs in the workshop.**
>
> activate takes you through that door. which tells you in which room the hammer really hangs.

``` bash
conda activate align
samtools --version
which samtools
conda deactivate
```

``` bash
# In a script, conda activate needs this line first. In your terminal, conda init did it
eval "$(conda shell.bash hook)"

conda activate align
which samtools
samtools --version | head -1
conda deactivate

# Or run one command in the room without walking in
conda run -n align samtools --version | head -1
```

What it printed when we ran it:

``` default
~/miniforge3/envs/align/bin/samtools
samtools 1.21
samtools 1.21
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-walk-in)

## Two versions, two rooms.

An old script wants pandas 1.5.3. That version was never built for Python 3.12. Read the message: it says who asks for what.

When the solver says no, loosen one demand: drop an exact version, or give the quarrelling tool its own room. Do not mix `pip` and `conda` freely. If something exists only on PyPI, install all Conda packages first, then use `pip` inside the activated room, and do not go back to `conda install` afterwards.

> **Mirza: Two guests cannot stand each other. Do not put them at one table. Give each a table.**
>
> An old script and a new one are such guests. Two rooms cost you a minute. Making them friends costs you a week.

``` bash
conda create -n old python=3.12 pandas=1.5.3
conda create -n old python=3.11 pandas=1.5.3
conda create -n new python=3.12 pandas
conda env list
```

``` bash
# pandas 1.5.3 was never built for Python 3.12, so this fails. Read the message
conda create -y -n old -c conda-forge python=3.12 pandas=1.5.3 || echo "they cannot live together"

# Two versions, two rooms
conda create -y -n old -c conda-forge python=3.11 pandas=1.5.3
conda create -y -n new -c conda-forge python=3.12 pandas=2.2.3

for room in old new; do
    conda run -n "$room" python -c "import sys, pandas; print(sys.version.split()[0], pandas.__version__)"
done
```

What it printed when we ran it:

``` default
Channels:
 - conda-forge
 - defaults
Platform: osx-arm64
Collecting package metadata (repodata.json): done
Solving environment: failed

LibMambaUnsatisfiableError: Encountered problems while solving:
  - package pandas-1.5.3-py38h61dac83_0 requires python_abi 3.8.* *_cp38, but none of the providers can be installed

Could not solve for environment specs
The following packages are incompatible
├─ pandas =1.5.3 * is installable with the potential options
│  ├─ pandas 1.5.3 would require
│  │  └─ python_abi =3.8 *_cp38, which can be installed;
│  ├─ pandas 1.5.3 would require
│  │  └─ python_abi =3.10 *_cp310, which can be installed;
│  ├─ pandas 1.5.3 would require
│  │  └─ python_abi =3.11 *_cp311, which can be installed;
│  └─ pandas 1.5.3 would require
│     └─ python_abi =3.9 *_cp39, which can be installed;
└─ python =3.12 * is not installable because it requires
   └─ python_abi =3.12 *_cp312, which conflicts with any installable versions previously reported.

they cannot live together
Channels:
…
#
#     $ conda deactivate

3.11.18 1.5.3

3.12.16 2.2.3
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-two-versions)

## “Package not found.”

The tool exists, Conda looked on the wrong shelf. Set the shelves once, in this order, and you can forget `-c`.

The [official advice of Bioconda](https://bioconda.github.io/): conda-forge first, bioconda second, and strict priority, so that parts from different shelves are not mixed. The channel you add last stands first in line. Bioconda builds for Linux and macOS, not for plain Windows; there you work inside WSL.

> **Mirza: You ask for saffron at the tyre shop. It exists, just not here.**
>
> Bioconda is the spice shop of biology. Tell Conda its address once.

``` bash
conda create -n qc fastqc
conda config --add channels bioconda
conda config --add channels conda-forge
conda config --set channel_priority strict
conda create -n qc fastqc
```

``` bash
# Do this once on each computer. The last one added is the first one asked
conda config --add channels bioconda
conda config --add channels conda-forge
conda config --set channel_priority strict
conda config --show channels

conda search fastqc                 # is it on the shelf?
conda create -y -n qc fastqc=0.12.1
conda run -n qc fastqc --version
```

What it printed when we ran it:

``` default
channels:
  - conda-forge
  - bioconda
  - defaults
Loading channels: done
# Name                       Version           Build  Channel
fastqc                        0.11.2               1  bioconda
fastqc                        0.11.5               4  bioconda
fastqc                        0.11.5      hdfd78af_5  bioconda
fastqc                        0.11.7               6  bioconda
fastqc                        0.11.7      hdfd78af_7  bioconda
fastqc                        0.11.8               2  bioconda
fastqc                        0.11.9               0  bioconda
fastqc                        0.11.9      hdfd78af_1  bioconda
fastqc                        0.12.1      hdfd78af_0  bioconda
fastqc                        0.13.0      hdfd78af_0  bioconda
Channels:
 - conda-forge
 - bioconda
 - defaults
Platform: osx-arm64
Collecting package metadata (repodata.json): done
Solving environment: done

## Package Plan ##

…
#
# To deactivate an active environment, use
#
#     $ conda deactivate

FastQC v0.12.1
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-the-right-shelf)

## Write the recipe down.

`conda export` writes the room into `environment.yml`. Put that file in [Git](https://arashabadi.github.io/patoq/en/git-github.html) beside your code. Then tear the room down and build it again. That is the test.

There are two kinds of recipe. A short one, with `--from-history`, lists only what you asked for; it travels well between Mac and Linux, but may give newer helpers next year. A full one lists every package with its exact build; it gives the same room again, but only on the same system. Keep the short one for people and the full one for the paper. A room is cheap: when it feels dirty, delete it and build it from the file.

> **Mirza: The cake was perfect. “What did you put in?” “Something white.”**
>
> export writes down what was really in it. Bake it once more from the paper, and you know that it is true.

``` bash
conda export > environment.yml
cat environment.yml
conda deactivate
conda remove -n align --all
conda env create -f environment.yml
```

``` yaml
# Save as environment.yml, and keep it in Git
name: align
channels:
  - conda-forge
  - bioconda
  - nodefaults
dependencies:
  - samtools=1.21
  - bwa=0.7.18
```

``` bash
# Tear the old room down, then build it from the recipe. That is the test
conda env remove -y -n align || true
conda env create -f environment.yml

# Changed the recipe? Bring the room up to date
conda env update -f environment.yml --prune

# The other way: write the recipe of a room you already have
conda env export -n align --from-history > environment-short.yml    # only what you asked for
conda list -n align --explicit > align-exact.txt                    # every package, for this system only
```

What it printed when we ran it:

``` default
Remove all packages in environment ~/miniforge3/envs/align:

## Package Plan ##

  environment location: ~/miniforge3/envs/align

The following packages will be REMOVED:

  bwa-0.7.18-hba9b596_2
  bzip2-1.0.8-h4e30115_10
  c-ares-1.34.9-h74c22ad_0
  ca-certificates-2026.11.20-hbd8a1cb_0
  htslib-1.21-hfcd771d_1
  icu-79.1-py311h7f96da7_0
  krb5-1.22.5-h773d808_2
  libcurl-8.24.0-h287a035_0
  libcxx-23.1.7-hc645fd0_0
  libdeflate-1.22-hd74edd7_0
  libedit-3.1.20260512-pl5321h26f1114_0
  libev-4.33-h1a92334_3
  liblzma-5.8.5-hd9a3630_0
  libnghttp2-1.72.0-h94f6461_0
  libpsl-0.23.3-h697dbc8_0
  libssh2-1.11.1-h71ff832_3
  libzlib-1.3.2-hd9a3630_4
  ncurses-6.6-he64c551_1
…
#
#     $ conda activate align
#
# To deactivate an active environment, use
#
#     $ conda deactivate
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-write-the-recipe)

## Part 2. Docker, a room in a box

Run a tool without installing it, lend it your folder, and build a box of your own.

## The first box.

Two words to keep apart. An **image** is the packed box on the shelf; it never changes. A **container** is one running copy of it. You can start many containers from one image.

How is it different from Conda? Conda brings tools and uses the rest of your system. A container also brings its own small Linux: libraries, folders, everything except the kernel, the heart of the system, which it borrows from your machine. That is why it starts in a second and a virtual machine does not. When the command inside ends, the container stops.

> **Mirza: One cake tin, many cakes. You eat the cake, the tin stays as it was.**
>
> The image is the tin, the container is a cake. --rm washes up after you.

``` bash
docker run hello-world
docker images
docker ps -a
docker run --rm hello-world
```

``` bash
# Needs Docker running, and internet
docker run --rm hello-world         # --rm removes the container when it is done
docker images                       # the image stays for the next time
docker ps -a                        # containers, also the finished ones
```

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-first-box)

## Borrow a tool.

The words after the image name are the command that runs inside. Nearly every Bioconda tool also exists as a ready box, made automatically by [BioContainers](https://biocontainers.pro/).

Read the name from left to right: `quay.io` is the shop, `biocontainers/samtools` the product, `1.21` the version and `h50ea8bc_0` the build. Without a tag you get `latest`, and that is only a word: tomorrow it may point to something else. For full certainty use the digest, `@sha256:…`, a fingerprint of the content. A box from a stranger can hold anything, so prefer known makers.

> **Mirza: You need a drill for one hole. You do not buy it, you ask next door.**
>
> But say which drill. “The latest one” is a different drill every month.

``` bash
docker run --rm quay.io/biocontainers/samtools:1.21--h50ea8bc_0 samtools --version
samtools --version
docker images
```

``` bash
IMAGE=quay.io/biocontainers/samtools:1.21--h50ea8bc_0
docker run --rm "$IMAGE" samtools --version | head -2

# The digest names exactly this image for ever. Write it in your methods
docker image inspect --format '{{index .RepoDigests 0}}' "$IMAGE"
```

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-borrow-a-tool)

## The box cannot see your files.

A container has its own file system. To let it work on your data you open a window: `-v $PWD:/work` shows this folder inside as `/work`, and `-w /work` starts there.

Left of the colon is your side, right of it is the side of the box. So the command must use the path inside, never `/Users/…`. “No such file or directory” from a container almost always means this. Such a window is called a [bind mount](https://docs.docker.com/engine/storage/bind-mounts/), and by default the box may also write and delete there.

> **Mirza: The box is a house without windows. -v cuts one, so that it can see your table.**
>
> You call the table “my desk”, the people inside call it “/work”. Inside the house, use the name they use.

``` bash
docker run --rm ubuntu:24.04 ls data
docker run --rm -v $PWD:/work -w /work ubuntu:24.04 ls data
docker run --rm -v $PWD:/work -w /work quay.io/biocontainers/fastqc:0.12.1--hdfd78af_0 fastqc data/mouse_1.fastq
ls data
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# The box cannot see your folder
docker run --rm ubuntu:24.04 ls data || true

# -v lends it: here on the left, inside on the right. -w: start there
docker run --rm -v "$PWD":/work -w /work ubuntu:24.04 ls data

# -u makes the results yours and not root's
docker run --rm -u "$(id -u):$(id -g)" -v "$PWD":/work -w /work \
    quay.io/biocontainers/fastqc:0.12.1--hdfd78af_0 fastqc data/mouse_1.fastq
ls data
```

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-lend-a-folder)

## What stays in the box is lost.

A container that writes only inside itself takes the result with it when it is removed. Write into the lent folder, and it stays with you.

This is a gift, not a fault. Every run starts from the same clean box, so nothing old can disturb it. For raw data add `:ro`, read only. On Linux the new files may belong to the user root; `-u $(id -u):$(id -g)` makes them yours.

> **Mirza: You write a beautiful letter on the hotel notepad and leave it in the room.**
>
> The room is cleaned after you, always. Put the letter in your suitcase: the lent folder.

``` bash
docker run --rm ubuntu:24.04 bash -c 'echo result > /tmp/answer.txt'
ls
docker run --rm -v $PWD:/work -w /work ubuntu:24.04 bash -c 'echo result > answer.txt'
cat answer.txt
docker run --rm -v $PWD:/work:ro -w /work ubuntu:24.04 touch new.txt
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

# Written inside the box, lost with the box
docker run --rm ubuntu:24.04 bash -c 'echo result > /tmp/answer.txt'
ls

# Written through the window, it stays
docker run --rm -v "$PWD":/work -w /work ubuntu:24.04 bash -c 'echo result > answer.txt'
cat answer.txt

# :ro lets the box look at your raw data but not change it
docker run --rm -v "$PWD/data":/data:ro ubuntu:24.04 touch /data/new.txt || echo "read only, good"
```

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-what-stays)

## Build your own box.

A `Dockerfile` is a recipe in plain text. `FROM` names the box to start with, `RUN` does something while building, and `COPY` puts your file inside.

Each line makes a layer, and layers are remembered. If a line and everything above it are unchanged, the old layer is used. So put slow things that rarely change at the top, and your script, which changes daily, at the bottom. Name exact versions. Never copy passwords or patient data into an image: a later line that deletes them does not remove them from the earlier layer.

> **Mirza: You boil the beans in the morning and add the salad at the end.**
>
> If only the salad changes, nobody boils the beans again. Docker calls this the cache.

``` bash
docker build -t mice:1.0 .
cat Dockerfile
docker run --rm -v $PWD:/work -w /work mice:1.0 python /app/count.py samples.csv
echo 'import pandas as pd' > count.py
docker build -t mice:1.0 .
```

``` bash
# A new practice folder with a small table and three small FASTQ files
cd "$(mktemp -d)" && mkdir data
printf 'sample,group,count\nmouse_1,treated,12\nmouse_2,control,7\nmouse_3,treated,15\n' > samples.csv
printf 'Mouse 1 is well.\nMouse 2 came late.\n' > notes.txt
for i in 1 2 3; do
    printf '@read1\nGCTATAAAGG\n+\nIIIIIIIIII\n@read2\nACGTACGTAC\n+\nIIIIIIII##\n' > "data/mouse_$i.fastq"
done

cat > count.py <<'EOF'
import sys

import pandas as pd

table = pd.read_csv(sys.argv[1])
print(table.groupby("group")["count"].agg(["size", "mean"]))
EOF

cat > Dockerfile <<'EOF'
FROM python:3.12-slim
RUN pip install --no-cache-dir pandas==2.2.3
COPY count.py /app/count.py
ENTRYPOINT ["python", "/app/count.py"]
EOF
printf 'data/\n.git/\n' > .dockerignore      # keep big folders out of the build

docker build -t mice:1.0 .
docker run --rm -v "$PWD":/work -w /work mice:1.0 samples.csv
```

We have not run this one: it needs Docker.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb#scrollTo=section-build-a-box)

## Which one do I need?

**Conda** when you explore, write notebooks and install a tool this afternoon. **Docker** when the work must run on other machines, or again in three years, exactly the same. Often both: a Dockerfile that builds the Conda room.

**On a university cluster** Docker is usually forbidden, because whoever controls it controls the machine. There you use [Apptainer](https://apptainer.org/), which was called Singularity. It opens the same images as a normal user: `apptainer exec docker://quay.io/biocontainers/samtools:1.21--h50ea8bc_0 samtools --version`. The box becomes one file ending in `.sif`.

**In Nextflow** you hardly type any of this. A step says `container '…'` or `conda '…'`, the settings switch one of them on, and Nextflow fetches the box, opens the window to your files and closes it again. [See it happen](https://arashabadi.github.io/patoq/en/nextflow-build.html#command-not-found).

## On your own computer

**Conda.** Install [Miniforge](https://github.com/conda-forge/miniforge). It is small, free, and uses conda-forge from the start. The big Anaconda installer takes its packages from another channel whose terms ask larger organisations to pay, so read them before you use it at work.

``` bash
curl -L -O "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

Open a new terminal, then set the shelves once:

``` bash
conda config --add channels bioconda
conda config --add channels conda-forge
conda config --set channel_priority strict
```

**Docker.** On Mac and Windows install [Docker Desktop](https://docs.docker.com/get-started/get-docker/), start it, and wait until it says it is running. It is free for personal use, teaching and small companies; larger ones need a licence. On Linux install Docker Engine. Then `docker run hello-world` tells you whether all is well.

**A Mac with an Apple chip.** Many older boxes were built for Intel only. Add `--platform linux/amd64` and Docker imitates the other chip. It works, slowly.

## Keep this sheet

- `conda create -n NAME tool=1.2`

  A new room with this tool.

- `conda activate NAME`

  Go in. Out with conda deactivate.

- `conda env list · conda list`

  Which rooms, and what is in this one.

- `conda export --from-history > environment.yml`

  Write the short recipe.

- `conda env create -f environment.yml`

  Build the room from the recipe.

- `docker run --rm -v $PWD:/work -w /work IMAGE command`

  One tool, your folder, no rubbish left.

- `docker run -it IMAGE bash`

  Go inside and look around. Leave with exit.

- `docker ps -a · docker images`

  What is running or stopped, what is stored.

- `docker system prune`

  Free the disk: stopped containers and loose layers go.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **After you leave the room, ask for the tool again.**

  ``` default
  - conda deactivate
  - 
  + conda deactivate
  + which samtools || echo "no samtools out here"
  + 
  ```

  It answers “no samtools out here”. The tool lives only in its room.

  Most “it works on my computer” stories begin here. Know which room you stand in before you repair anything.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/conda-docker.ipynb) also runs in Jupyter. The files are in [`3-conda-docker/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/3-conda-docker/code). We ran them with Bash 3.2, Conda 25.11.

## Try it yourself

Make a room with FastQC, run it on one small FASTQ file, and open the report. Then run the same version from its box, with your folder lent to it. Are the two reports the same?

Now send `environment.yml` to a friend. If they get the same report without calling you, you have learned it.

## Read the source

- [Managing environments](https://docs.conda.io/projects/conda/en/latest/user-guide/tasks/manage-environments.html)

  Conda documentation

  Create, export, clone and lock, with every option.

- [Bioconda: sustainable and comprehensive software distribution for the life sciences](https://doi.org/10.1038/s41592-018-0046-7)

  Grüning and others. Nature Methods, 2018

  How thousands of biology tools became one command away.

- [BioContainers: an open-source and community-driven framework for software standardization](https://doi.org/10.1093/bioinformatics/btx192)

  da Veiga Leprevost and others. Bioinformatics, 2017

  The idea behind the ready boxes.

- [Building best practices](https://docs.docker.com/build/building/best-practices/)

  Docker documentation

  Layers, cache, tags and digests, explained by the makers.

- [Singularity: Scientific containers for mobility of compute](https://doi.org/10.1371/journal.pone.0177459)

  Kurtzer, Sochat, Bauer. PLOS ONE, 2017

  Why clusters needed another kind of box.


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


# The script ran. How do you know that it is right?

This lesson reads the code that AI writes for omics tables: arrays, joins, AnnData and the usual Scanpy steps. Each part shows one mistake that gives no error. If Python is new to you, spend half an hour with [Read Python](https://arashabadi.github.io/patoq/en/python.html) first.

## Which way does the sum go?

Omics data is a large table of numbers. In Python the habit is: cells in rows, genes in columns. `axis=1` adds along a row and gives one number for each cell. `axis=0` adds down a column and gives one number for each gene.

`shape` tells you which is which. If you have 3,000 cells and 20,000 genes, `(3000, 20000)` is what you want to see. Print it first, always.

> **Mirza: A cinema: count along a row, and you know who sits in row five. Count down, and you know who sits by the aisle.**
>
> Same chairs, two different answers. axis=1 goes along the row. Ask which one you wanted.

To divide each cell by its own total, the totals must stand as a column: `keepdims=True` does that. Without it NumPy divides each gene by the total of some cell. Usually the sizes do not fit and you get an error. In our small square table they fit, so the answer is simply wrong: the shares add up to 0.9, 0.8 and 1.8.

The check is one line: after normalizing, the sum of every cell must be the same.

> **Mirza: Split the restaurant bill by table, not by dish.**
>
> If you divide the price of each dish by the total of some other table, the sums look like money and are nonsense. Afterwards each table must add up to its own bill.

<img src="figures/om-axis-en.svg" style="width:62.0%" alt="Which way does the sum go?" />

``` python
import numpy as np

# Rows are cells, columns are genes. That is the habit in Python
counts = np.array([[4, 0, 1],
                   [0, 3, 2],
                   [8, 0, 2]])
print("shape:", counts.shape)
print("total of each cell:", counts.sum(axis=1))   # along the columns: one number for each row
print("total of each gene:", counts.sum(axis=0))   # down the rows: one number for each column

right = counts / counts.sum(axis=1, keepdims=True)
wrong = counts / counts.sum(axis=1)                 # no error, because this table is square
print("shares of a cell add up to:", right.sum(axis=1).round(2), "and, wrong:", wrong.sum(axis=1).round(2))
```

What it printed when we ran it:

``` default
shape: (3, 3)
total of each cell: [ 5  5 10]
total of each gene: [12  3  5]
shares of a cell add up to: [1. 1. 1.] and, wrong: [0.9 0.8 1.8]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-rows-and-columns)

## Join by name, and count again.

Your cells stand in one table, the age of the patients in another. `merge(on="sample")` finds the partner by name. That is good: never join two tables only because their rows happen to stand in the same order.

> **Mirza: You hand out coats by name. Two guests are called Sara, so one coat suddenly becomes two.**
>
> Count the coats before and after. A good doorman, validate, stops at the second Sara.

But here patient s2 stands twice in the second table. So cell c2 is copied: three cells became four. And s3 is missing, so c3 has no age. Both without a word from Python.

Two habits protect you. Print the number of rows before and after. And write `validate="many_to_one"`: many cells, one patient. Then pandas itself stops at a double name.

> **Mirza: Two people named Ali on the guest list, and one Ali at the door. Who gets the present?**
>
> The machine gives one to each Ali and copies the guest. So count the guests before and after, and make the list say each name once.

<img src="figures/om-join-en.svg" style="width:62.0%" alt="Join by name" />

``` python
import pandas as pd

cells = pd.DataFrame({"cell": ["c1", "c2", "c3"], "sample": ["s1", "s2", "s3"]})
people = pd.DataFrame({"sample": ["s1", "s2", "s2"], "age": [50, 61, 16]})   # s2 twice, s3 missing

joined = cells.merge(people, on="sample", how="left")
print(joined)
print("cells before:", len(cells), " after:", len(joined))

# Say what you expect, and pandas checks it for you
try:
    cells.merge(people, on="sample", how="left", validate="many_to_one")
except pd.errors.MergeError as error:
    print("stopped:", str(error).split(";")[0])

print("without an age:", joined["age"].isna().sum())
```

What it printed when we ran it:

``` default
  cell sample   age
0   c1     s1  50.0
1   c2     s2  61.0
2   c2     s2  16.0
3   c3     s3   NaN
cells before: 3  after: 4
stopped: Merge keys are not unique in right dataset
without an age: 1
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-join-by-name)

## The box called AnnData.

[AnnData](https://anndata.readthedocs.io/en/stable/) keeps things together that belong together. `X` is the table of numbers. `obs` says something about each cell, `var` about each gene. Cut the box, and all of them are cut in the same way, so no label can slip.

You cut with `adata[cells, genes]`: first which cells, then which genes.

> **Mirza: A lunch box with compartments. Take out half, and the names on the lid shrink with it.**
>
> But keep one untouched portion in the fridge. After the pepper is in, nobody can take it out again.

The piece is a view, a window on the old box. If you want to change it, take a real one with `.copy()`. And before anything changes `X`, keep the raw numbers: `adata.layers["counts"] = adata.X.copy()`. Many later steps need them. If this line is missing in a script, that is the first thing to repair.

<img src="figures/om-anndata-en.svg" style="width:62.0%" alt="The box called AnnData" />

``` python
import anndata as ad
import numpy as np
import pandas as pd

counts = np.array([[4, 0, 1], [0, 3, 2], [8, 0, 2], [0, 5, 0]], dtype=float)
adata = ad.AnnData(
    X=counts,
    obs=pd.DataFrame({"donor": ["A", "A", "B", "B"]}, index=["c1", "c2", "c3", "c4"]),
    var=pd.DataFrame(index=["CD3E", "MS4A1", "ACTB"]),
)
print(adata.n_obs, "cells and", adata.n_vars, "genes")

from_a = adata[adata.obs["donor"] == "A", ["CD3E", "ACTB"]]   # [which cells, which genes]
print(from_a.X)
print("a view:", from_a.is_view)          # a window on the old box, not a new box

adata.layers["counts"] = adata.X.copy()   # keep the raw numbers before anything changes them
adata.obs["total"] = adata.X.sum(axis=1)  # a new column about each cell
print(adata.obs)
```

What it printed when we ran it:

``` default
4 cells and 3 genes
[[4. 1.]
 [0. 2.]]
a view: True
   donor  total
c1     A    5.0
c2     A    5.0
c3     B   10.0
c4     B    5.0
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-the-box-called-anndata)

## The usual script, line by line.

Nearly every single-cell analysis in Python has this skeleton, from the [Scanpy tutorial](https://scanpy.readthedocs.io/en/stable/tutorials/basics/clustering.html). Leave out poor cells. Keep the raw counts. Give each cell the same total. Take the logarithm. Choose the genes that differ most. Press them into a few directions with PCA. Find the neighbours. Make groups.

Our 300 invented cells are of three kinds, and the script finds exactly three groups. With real tissue it is never so clean.

> **Mirza: Eight steps to a pizza. Everybody knows them. But “how hot?” and “how long?” decide the evening.**
>
> resolution is the pizza cutter. Eight slices do not mean that there were eight pizzas.

The order matters. Normalize after the filter, take the logarithm after normalizing. And look at the numbers in brackets: `min_genes`, `n_top_genes`, `n_neighbors`, `resolution`. They are decisions, and AI often takes them from a tutorial about blood. `resolution` alone decides whether you get five groups or fifteen. So a group is a suggestion of the algorithm, not yet a kind of cell.

> **Mirza: The recipe says: 180 degrees, 40 minutes. It was written for another oven.**
>
> The steps are good. The numbers are a first try. Open the door and look before you serve it.

<img src="figures/om-script-en.svg" style="width:62.0%" alt="The usual script" />

``` python
import warnings

import anndata as ad
import numpy as np
import pandas as pd
import scanpy as sc

warnings.filterwarnings("ignore")

# 300 invented cells of three kinds, and 15 that are nearly empty
rng = np.random.default_rng(0)
kind = np.repeat(["T", "B", "mono"], 100)
mean = np.full((300, 200), 0.6)
for k, name in enumerate(["T", "B", "mono"]):
    mean[kind == name, k * 20:(k + 1) * 20] = 4
counts = np.vstack([rng.poisson(mean), rng.poisson(0.05, (15, 200))]).astype(float)
adata = ad.AnnData(counts, obs=pd.DataFrame({"kind": [*kind, *["empty"] * 15]}, index=[f"c{i}" for i in range(315)]),
                   var=pd.DataFrame(index=[f"gene_{i}" for i in range(200)]))

sc.pp.filter_cells(adata, min_genes=30)           # 1. leave out nearly empty cells
adata.layers["counts"] = adata.X.copy()           # 2. keep the raw counts
sc.pp.normalize_total(adata, target_sum=1e4)      # 3. the same total for every cell
sc.pp.log1p(adata)                                # 4. calm the very busy genes
sc.pp.highly_variable_genes(adata, n_top_genes=60)
sc.pp.pca(adata, n_comps=10, random_state=0)      # 5. from many genes to a few directions
sc.pp.neighbors(adata, n_neighbors=15, random_state=0)
sc.tl.leiden(adata, resolution=0.5, flavor="igraph", n_iterations=2, random_state=0)

print("cells left:", adata.n_obs, "of 315")
print(pd.crosstab(adata.obs["kind"].astype(str), adata.obs["leiden"]))
```

What it printed when we ran it:

``` default
cells left: 300 of 315
leiden    0    1    2
kind
B         0  100    0
T       100    0    0
mono      0    0  100
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-the-usual-script)

## Raw, logged, or logged twice?

Tools want different numbers. A test for counts, as in DESeq2, wants raw whole numbers. A UMAP wants normalized and logged ones. Give a tool the wrong kind and it usually calculates without a complaint.

> **Mirza: Was the tea sweetened already? Taste it before you add two more spoons.**
>
> A table that was logged looks like any other table. Three small questions are your teaspoon.

Three questions tell them apart. Are there negative numbers? Then it was scaled. Are all numbers whole? Then it is raw. Does every cell add up to the same total when you undo the logarithm? Then it was logged once.

AI often logs a second time, because it cannot see that a file was already logged. The plots still look fine. This small function finds it.

<img src="figures/om-raw-en.svg" style="width:62.0%" alt="Raw or not?" />

**The log2 fold change**

``` math
L = \log_{2} \frac{a}{b}
```

How many times did it double? That is all a log2 asks.

- $`a`$: The expression in the group you look at, already divided by the size of each cell.
- $`b`$: The same gene in the control group.
- $`\frac{a}{b}`$: The ratio. 40 to 10 is four times. But 10 to 40 is 0.25, which looks small and is just as far.
- $`\log_{2} \frac{a}{b}`$: The log makes both ways equal: four times more is 2, four times less is −2, no change is 0.
- $`L`$: The number on the flat axis of a volcano plot. Ask which group stands on top of the ratio.

``` python
import numpy as np

def what_is_this(x):
    """Three questions tell most tables apart."""
    x = np.asarray(x, float)
    if (x < 0).any():
        return "scaled: it has negative numbers"
    if np.allclose(x, np.round(x)):
        return "raw counts: only whole numbers"
    totals = np.expm1(x).sum(axis=1)
    if np.allclose(totals, totals[0]):
        return f"normalized and logged once: every cell adds up to {totals[0]:,.0f}"
    return "changed, but not in the usual way. Ask before you use it"

rng = np.random.default_rng(0)
raw = rng.poisson(2, (5, 50))
once = np.log1p(raw / raw.sum(axis=1, keepdims=True) * 1e4)

for name, x in [("raw", raw), ("once", once), ("twice", np.log1p(once)), ("scaled", once - once.mean(axis=0))]:
    print(f"{name:7}", what_is_this(x))
```

What it printed when we ran it:

``` default
raw     raw counts: only whole numbers
once    normalized and logged once: every cell adds up to 10,000
twice   changed, but not in the usual way. Ask before you use it
scaled  scaled: it has negative numbers
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-raw-or-not)

## A thousand cells are not a thousand patients.

Ask for the genes that differ between healthy and ill, and many scripts compare all cells with all cells. The numbers become huge and the p-values tiny. But cells of one person are alike, so they are not independent witnesses.

We invented 500 studies in which the disease does nothing. Counting cells as samples gave a “discovery” in 85% of them. One mean for each person gave 5%, as it should.

> **Mirza: Taste the same soup a thousand times. You still know only one cook.**
>
> To say that cooks in one town use more salt, you need more cooks, not more spoons.

The repair is called pseudobulk: add up the raw counts of each kind of cell for each person, and compare people. [Squair and colleagues](https://doi.org/10.1038/s41467-021-25960-2) showed on real data that this protects from false discoveries. When you read a test in a script, ask only one thing: how many people went in?

<img src="figures/om-people-en.svg" style="width:62.0%" alt="Cells are not patients" />

``` python
import numpy as np
from scipy import stats

rng = np.random.default_rng(4)

def study():
    """Three healthy and three ill people, 200 cells each. The disease does nothing here."""
    people = rng.normal(5, 1, 6)                       # people differ from each other
    return rng.normal(people[:, None], 1, (6, 200))    # and so do the cells inside a person

def false_alarms(test, studies=500):
    return np.mean([test(study()) < 0.05 for _ in range(studies)])

by_cell = lambda x: stats.ttest_ind(x[:3].ravel(), x[3:].ravel()).pvalue
by_person = lambda x: stats.ttest_ind(x[:3].mean(axis=1), x[3:].mean(axis=1)).pvalue

print(f"cells as samples:  {false_alarms(by_cell):.0%} false alarms")
print(f"people as samples: {false_alarms(by_person):.0%} false alarms")
```

What it printed when we ran it:

``` default
cells as samples:  85% false alarms
people as samples: 5% false alarms
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb#scrollTo=section-cells-are-not-patients)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Raise the resolution from 0.5 to 2.**

  ``` default
  - resolution=0.5
  + resolution=2
  ```

  Now there are 12 groups instead of 3.

  The cells are the same and there are still three kinds. The number of groups came from you, so never report it as a discovery.

- **Make all six people exactly alike: a spread of 0 between them.**

  ``` default
  - rng.normal(5, 1, 6)
  + rng.normal(5, 0, 6)
  ```

  Both ways are near 5% now: 7% and 5%.

  The mistake of counting cells comes from the differences between people. In real life these never vanish, so an AI cannot assume them away.

- **Repair the table of people: s1, s2, s3.**

  ``` default
  - ["s1", "s2", "s2"]
  + ["s1", "s2", "s3"]
  ```

  Three cells stay three, nobody is without an age, and validate has nothing to say.

  This is how a healthy join looks. Know it, and you see at once when a join is ill.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/python-omics.ipynb) also runs in Jupyter. The files are in [`5-python-omics/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/5-python-omics/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4, SciPy 1.16, pandas 2.3, anndata 0.14, Scanpy 1.13.

## Ask the AI for this

You do not have to write the script. You have to ask for the lines that make it possible to check. Copy this into your next request:

“Print the shape after each step and how many cells and genes were lost. Keep the raw counts in a layer. Join tables with validate. Set every random seed. List each number you chose, where it comes from, and what changes if I double it. Compare people, not cells.”

## Read the source

- [Single-cell best practices](https://www.sc-best-practices.org/)

  Heumos, Schaar and colleagues

  The free book behind most good single-cell scripts.

- [Scanpy tutorials](https://scanpy.readthedocs.io/en/stable/tutorials/)

  Scanpy documentation

  The source of the skeleton on this page.

- [Confronting false discoveries in single-cell differential expression](https://doi.org/10.1038/s41467-021-25960-2)

  Squair et al. Nature Communications, 2021

  Why people, and not cells, are the samples.

- [NumPy: broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html)

  NumPy documentation

  The rule behind the wrong division in the first part.


# Why does so much of biology speak R?

Because statisticians made it, and many of the best tests for genes live there: DESeq2, edgeR, limma, Seurat. If you can read Python, you can read R after this page. If not, begin with [Read Python](https://arashabadi.github.io/patoq/en/python.html); the ideas are the same.

## The arrow, and a row that starts at one.

`gene <- "CD3E"` gives a name to a value, like `=` in Python. `c(4, 0, 9)` puts things in a row, called a vector. Everything in R is a vector, so `counts * 10` works on all numbers at once and you rarely see a loop.

R counts from 1. The first thing is `counts[1]`.

> **Mirza: In one building the ground floor is 0, in the next one it is 1. The lift does not warn you.**
>
> R begins at 1. And -1 does not mean “the last one” here, it means “everybody but the first”.

Two traps wait for people who come from Python, and for AI. `counts[-1]` is the last one in Python; in R it means everything without the first. And `1:n - 1` first makes 1 to n and then takes one away from each, so it begins at 0. Most people mean `1:(n - 1)`.

<img src="figures/r-vector-en.svg" style="width:62.0%" alt="The arrow, and counting from one" />

``` r
gene <- "CD3E"                      # the arrow gives a name to a value
counts <- c(4, 0, 9, 2)             # c() puts things in a row
print(counts * 10)                  # every number at once, without a loop
print(counts[1])                    # R counts from 1. Python would say 0 here
print(counts[counts > 1])           # keep only what answers yes
print(counts[-1])                   # leave out the first. In Python this is the last one!

names(counts) <- c("CD3E", "MS4A1", "LYZ", "NKG7")
print(counts["LYZ"])

n <- 4
print(1:n - 1)                      # the colon goes first: 0 1 2 3
print(1:(n - 1))                    # this is what most people mean
```

What it printed when we ran it:

``` default
[1] 40  0 90 20
[1] 4
[1] 4 9 2
[1] 0 9 2
LYZ
  9
[1] 0 1 2 3
[1] 1 2 3
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-the-arrow-and-the-row)

## Unknown is not zero.

`NA` means: we do not know. R takes this seriously. The mean of 50, 61, unknown and 34 is unknown. You must say `na.rm = TRUE` to leave the unknown out. That is a decision, so ask how many were left out.

> **Mirza: “How old is your uncle?” “I do not know.” That is not the same as “zero”.**
>
> If you write 0, the family suddenly looks very young. If you leave him out, say so. R forces you to choose.

`age == NA` never says yes, not even for the unknown one. How could it know? Use `is.na(age)`. And be careful with filters: `age[age > 40]` brings the unknown person along as `NA`. In a table of p-values this happens all the time, because genes without counts have none.

<img src="figures/r-na-en.svg" style="width:62.0%" alt="Unknown is not zero" />

``` r
age <- c(50, 61, NA, 34)            # NA: we do not know
print(mean(age))                    # one unknown makes the answer unknown
print(mean(age, na.rm = TRUE))      # leave it out, on purpose
print(age == NA)                    # a question nobody can answer
print(is.na(age))                   # ask it like this

adults <- age[age > 40]
print(adults)                       # the unknown person came along
print(age[which(age > 40)])         # only those we are sure of
```

What it printed when we ran it:

``` default
[1] NA
[1] 48.33333
[1] NA NA NA NA
[1] FALSE FALSE  TRUE FALSE
[1] 50 61 NA
[1] 50 61
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-nothing-is-something)

## A table, and a pipe.

A `data.frame` is a table. `cells$genes` is one column. `cells[rows, columns]` takes a piece: rows before the comma, columns after it. If nothing stands behind the comma, you get all columns. Forget the comma, and R does something else.

> **Mirza: “Row seven, seat three” finds your chair. “Seven” alone starts a discussion.**
>
> The comma is the word “seat”. Rows before it, columns after it.

The pipe `|>` hands a result to the next step. Read it as “and then”. Older code writes `%>%`, which does nearly the same. `package::function` says where a tool comes from, for example `dplyr::filter`. That matters, because several packages have a `filter`, and the one loaded last wins.

For any object you do not know, type `str(x)`. It tells you what it is made of.

<img src="figures/r-frame-en.svg" style="width:62.0%" alt="A table and a pipe" />

``` r
cells <- data.frame(
  cell  = c("c1", "c2", "c3", "c4"),
  donor = c("A", "A", "B", "B"),
  genes = c(2100, 340, 1800, 2600)
)
str(cells)                                  # the first thing to ask of any object
print(cells$genes)                          # one column
print(cells[cells$genes > 500, ])           # rows before the comma, columns after it

# The pipe |> hands the result to the next step. Read it as "and then"
cells |>
  subset(genes > 500) |>
  aggregate(genes ~ donor, data = _, FUN = mean) |>
  print()
```

What it printed when we ran it:

``` default
'data.frame':   4 obs. of  3 variables:
 $ cell : chr  "c1" "c2" "c3" "c4"
 $ donor: chr  "A" "A" "B" "B"
 $ genes: num  2100 340 1800 2600
[1] 2100  340 1800 2600
  cell donor genes
1   c1     A  2100
3   c3     B  1800
4   c4     B  2600
  donor genes
1     A  2100
2     B  2200
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-a-data-frame)

## Groups have an order.

Words that name groups are kept as a factor. Its levels stand in the order of the alphabet, and the first one is the reference: everybody else is compared with it. With `control` and `treated` you are lucky. With `aspirin` and `placebo` the drug becomes the reference.

Then every sign is turned around: a gene that goes up under the drug is reported as going down.

> **Mirza: “Is he taller?” Taller than whom?**
>
> If you compare him with his father, he is short. Compared with his son, he is tall. He did not change. Say first who the others are measured against.

One line repairs it: `relevel(drug, ref = "placebo")`. Before you read any result, print `levels(group)`. Another trap: `as.numeric()` on a factor gives the places in the list, 1 and 2, and not the doses 10 and 20.

<img src="figures/r-factor-en.svg" style="width:62.0%" alt="Groups have an order" />

``` r
group <- factor(c("treated", "control", "treated", "control"))
print(levels(group))                        # in the order of the alphabet: control comes first

drug <- factor(c("aspirin", "placebo", "aspirin", "placebo"))
print(levels(drug))                         # now the drug stands first, by accident
drug <- relevel(drug, ref = "placebo")      # say who the others are compared with
print(levels(drug))

# A factor hides numbers behind its words
dose <- factor(c("10", "20", "10"))
print(as.numeric(dose))                     # places in the list, not doses
print(as.numeric(as.character(dose)))
```

What it printed when we ran it:

``` default
[1] "control" "treated"
[1] "aspirin" "placebo"
[1] "placebo" "aspirin"
[1] 1 2 1
[1] 10 20 10
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-groups-have-an-order)

## The little wave that decides everything.

`expression ~ group` is a formula. Read the wave as “is explained by”. DESeq2, edgeR, limma and Seurat all want such a line, often called the design. It is the most important line in the script, because it is your question.

> **Mirza: The bread rose well. Was it the new flour, or was the kitchen warmer that day?**
>
> Write both into the question: ~ day + flour. But if new flour and warm days always came together, nobody can tell.

We invented 12 mice. The drug adds 2, and the second day of the experiment adds 5. Explained by the group alone, the effect is 2.03 with p = 0.26: “nothing found”. With `~ batch + group` the effect is the same 2.03, and now p is far below 0.001. The day no longer hides it.

But if all treated mice are measured on day two, no formula can separate the two. Look at `table(batch, group)` first. A zero in a corner is a problem of the experiment, not of the code.

> **Mirza: A baker tests new flour on Monday and old flour on Friday. On Friday the oven was hotter.**
>
> If you tell the formula about the oven, it can still compare the flour. But only if both kinds were baked on both days.

<img src="figures/r-formula-en.svg" style="width:62.0%" alt="The little wave" />

``` r
set.seed(1)
mice <- data.frame(
  batch = factor(rep(c("day1", "day2"), each = 6)),
  group = factor(rep(c("control", "treated"), times = 6))
)
# The truth: the drug adds 2, the second day adds 5
mice$expression <- 10 + 2 * (mice$group == "treated") + 5 * (mice$batch == "day2") + rnorm(12, sd = 0.5)

show <- function(model) round(coef(summary(model))[, c("Estimate", "Pr(>|t|)")], 4)
print(show(lm(expression ~ group, data = mice)))              # explain it by the group alone
print(show(lm(expression ~ batch + group, data = mice)))      # by the day and the group

mice$group <- relevel(mice$group, ref = "treated")            # one word turns the sign around
print(show(lm(expression ~ batch + group, data = mice)))
```

What it printed when we ran it:

``` default
             Estimate Pr(>|t|)
(Intercept)   12.6202   0.0000
grouptreated   2.0282   0.2579
             Estimate Pr(>|t|)
(Intercept)    9.9714        0
batchday2      5.2977        0
grouptreated   2.0282        0
             Estimate Pr(>|t|)
(Intercept)   11.9996        0
batchday2      5.2977        0
groupcontrol  -2.0282        0
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-the-formula)

## In R the table lies on its side.

The tools of [Bioconductor](https://bioconductor.org/) and Seurat keep genes in rows and samples in columns. Scanpy does the opposite. When a script carries data from one language to the other, look for `t()`, which turns a table on its side.

> **Mirza: One friend writes the week from top to bottom, the other from left to right. It is the same week.**
>
> Before you copy one plan into the other, turn the paper. In R that is one letter: t.

R divides down the columns. So `counts / colSums(counts)` gives no error and wrong numbers: our samples then add up to 55, 62 and 120 instead of 100. The right line turns the table, divides, and turns it back.

And the table of people must stand in the same order as the columns. Our names were the same and the order was not. `stopifnot(all(colnames(counts) == rownames(people)))` is the cheapest insurance in R.

<img src="figures/r-rows-en.svg" style="width:62.0%" alt="Genes in rows" />

``` r
# In R the genes are rows and the samples are columns. In Python it is the other way round
counts <- matrix(c(10, 0, 90,   20, 5, 75,   40, 0, 160), nrow = 3,
                 dimnames = list(c("CD3E", "MS4A1", "ACTB"), c("s1", "s2", "s3")))
print(counts)
print(colSums(counts))                       # the total of each sample

per_100 <- t(t(counts) / colSums(counts)) * 100     # turn it, divide, turn it back
print(per_100)
wrong <- counts / colSums(counts) * 100      # no error. R divides down the columns
print(round(colSums(wrong)))                 # each sample should add up to 100

people <- data.frame(row.names = c("s1", "s3", "s2"), age = c(50, 61, 34))
print(all(colnames(counts) == rownames(people)))      # the same names, another order
people <- people[colnames(counts), , drop = FALSE]
stopifnot(all(colnames(counts) == rownames(people)))  # now they stand side by side
print(people)
```

What it printed when we ran it:

``` default
      s1 s2  s3
CD3E  10 20  40
MS4A1  0  5   0
ACTB  90 75 160
 s1  s2  s3
100 100 200
      s1 s2 s3
CD3E  10 20 20
MS4A1  0  5  0
ACTB  90 75 80
 s1  s2  s3
 55  62 120
[1] FALSE
   age
s1  50
s2  34
s3  61
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-genes-in-rows)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Measure all control mice on day 1 and all treated ones on day 2.**

  ``` default
  - group = factor(rep(c("control", "treated"), times = 6))
  + group = factor(rep(c("control", "treated"), each = 6))
  ```

  The drug now seems to add 7.3 instead of 2. In the second model its line is gone, without an error: R could not separate it from the day.

  No formula repairs such an experiment. Show the AI the table of batch and group first, or it reports 7.3 with a very small p-value.

- **Put a \# before the line with relevel, so that R skips it.**

  ``` default
  - drug <- relevel(drug, ref = "placebo")      # say who
  + # drug <- relevel(drug, ref = "placebo")    # say who
  ```

  The levels stay aspirin, placebo. There is no warning.

  With this order a test reports placebo compared with aspirin, and every sign is turned around. AI sees only your names, so tell it which group is the reference.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/r.ipynb) also runs in Jupyter. The files are in [`6-r/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/6-r/code). We ran them with R 4.5.

## The same thing in two languages

|                 | Python          | R              |
|-----------------|-----------------|----------------|
| Give a name     | `x = 5`         | `x <- 5`       |
| A row of things | `[4, 0, 9]`     | `c(4, 0, 9)`   |
| The first one   | `x[0]`          | `x[1]`         |
| Unknown         | `NaN`           | `NA`           |
| One column      | `d["n"]`        | `d$n`          |
| Some rows       | `d[d["n"] > 5]` | `d[d$n > 5, ]` |
| A function      | `def f(x):`     | `function(x)`  |
| Genes stand in  | columns         | rows           |

## Read the source

- [R for Data Science](https://r4ds.hadley.nz/)

  Wickham, Çetinkaya-Rundel and Grolemund

  The friendly book, free on the web.

- [A guide to creating design matrices for gene expression experiments](https://doi.org/10.12688/f1000research.27893.1)

  Law et al. F1000Research, 2020

  Every formula you may need, with pictures.

- [Analyzing RNA-seq data with DESeq2](https://bioconductor.org/packages/release/bioc/vignettes/DESeq2/inst/doc/DESeq2.html)

  Love, Anders and Huber

  Look for “factor levels” and “design”.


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


# Where does every number of an experiment live?

In a box with labelled drawers. Python has AnnData, MuData and SpatialData from the [scverse](https://scverse.org/) family. R has Seurat. Learn the drawers once, and half of the code of an analysis explains itself. You need to read a little Python: [Read Python](https://arashabadi.github.io/patoq/en/python.html). We use the versions of December 2026.

## One box, ten drawers.

Think of the register of a school class. The big page holds the marks: pupils in rows, subjects in columns. In AnnData this page is `X`, with cells in rows and genes in columns. `obs` says something about each pupil, `var` about each subject.

The names follow a rule. `obs` means cells, `var` means genes. An `m` at the end means several numbers for each one, such as a place on a map: `obsm`. A `p` means pairs, such as who is a neighbour of whom: `obsp`.

> **Mirza: A drawer for socks, a drawer for forks. Nobody looks for a fork among the socks.**
>
> The number itself is not special. Its drawer tells you what it means: the same 3 is a count in X and a place on a map in obsm.

Three drawers remain. `layers` holds more pages of the same size, for example the raw counts. `raw` is a frozen copy from an earlier day. `uns` takes what fits nowhere else: settings, colours, notes.

The most common mistake is not about drawers but about what lies in them. Is `X` raw or already a logarithm? The box does not know. Keep the counts in `layers["counts"]` before anything else touches them. [Is this table raw?](https://arashabadi.github.io/patoq/en/python-omics.html#raw-or-not) shows how to find out.

<img src="figures/box-drawers-en.svg" style="width:62.0%" alt="The ten drawers of an AnnData box" />

``` python
import anndata as ad
import numpy as np
import pandas as pd

counts = np.array([[4, 0, 6], [0, 3, 2], [8, 0, 2], [1, 5, 4]], dtype="float32")
cells = pd.DataFrame({"donor": ["A", "A", "B", "B"]}, index=["c1", "c2", "c3", "c4"])
genes = pd.DataFrame({"length": [1300, 3500, 1500]}, index=["CD3E", "MS4A1", "LYZ"])

adata = ad.AnnData(counts, obs=cells, var=genes)       # the big table, one row of facts per cell and per gene
adata.layers["counts"] = adata.X.copy()                # another table of the same size: keep the raw counts here
adata.raw = adata                                      # a frozen copy
adata.X = np.log1p(adata.X)                            # now the big table changes, the two copies do not

adata.obsm["X_umap"] = np.array([[0, 1], [5, 5], [1, 0], [6, 5]])     # several numbers for each cell
adata.varm["PCs"] = np.ones((3, 2))                                   # several numbers for each gene
adata.obsp["distances"] = np.zeros((4, 4))                            # every cell with every cell
adata.varp["together"] = np.eye(3)                                    # every gene with every gene
adata.uns["how"] = "log1p of the counts"                              # everything that fits nowhere else

print(adata)
print("X:     ", adata.X[0].round(2))
print("counts:", adata.layers["counts"][0])
```

What it printed when we ran it:

``` default
AnnData object with n_obs × n_vars = 4 × 3
    obs: 'donor'
    var: 'length'
    uns: 'how'
    obsm: 'X_umap'
    varm: 'PCs'
    obsp: 'distances'
    varp: 'together'
    layers: None (.X), 'counts'
X:      [1.61 0.   1.95]
counts: [4. 0. 6.]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-ten-drawers)

## Cut one page, and all pages are cut.

`adata[cells, genes]` takes a piece. Every drawer that belongs to the cells becomes shorter, and every drawer that belongs to the genes becomes narrower. That is why we use a box at all: with ten loose tables you would forget one.

> **Mirza: You cut a sandwich in half: bread, cheese and tomato, all at once.**
>
> Only the note on the box still says “two sandwiches”. That note is uns. Correct it by hand.

Two drawers do not follow. `uns` stays as it was, so a note such as “4 cells” is now wrong. And `raw` loses the cells but keeps all genes.

At first a piece is only a view, a window onto the big box. Write `.copy()` when you want to work on it. And a new column with names finds its cells by name: we gave the ages in the wrong order, and each one still reached its owner.

> **Mirza: Two children leave the class trip. The bus list gets shorter, but the note on the door still says “30 children”.**
>
> Lists that belong to the children follow by themselves. A note that somebody wrote by hand does not. After a cut, write such notes again.

<img src="figures/box-cut-en.svg" style="width:62.0%" alt="Two cells and two genes are cut out of the box" />

``` python
import anndata as ad
import numpy as np
import pandas as pd

adata = ad.AnnData(
    np.array([[4, 0, 6], [0, 3, 2], [8, 0, 2], [1, 5, 4]], dtype="float32"),
    obs=pd.DataFrame({"donor": ["A", "A", "B", "B"]}, index=["c1", "c2", "c3", "c4"]),
    var=pd.DataFrame(index=["CD3E", "MS4A1", "LYZ"]),
)
adata.obsm["X_umap"] = np.zeros((4, 2))
adata.obsp["distances"] = np.zeros((4, 4))
adata.uns["cells"] = 4
adata.raw = adata

small = adata[adata.obs["donor"] == "B", ["CD3E", "LYZ"]]
print("X", small.shape, " umap", small.obsm["X_umap"].shape, " distances", small.obsp["distances"].shape)
print("raw", small.raw.shape, " uns still says", small.uns["cells"], "cells")

# So far it is only a window onto the big box. Say copy() when you want a box of your own
print("a window:", small.is_view, "  after copy():", small.copy().is_view)

# A new column finds its cells by name, not by order
adata.obs["age"] = pd.Series([20, 61, 34, 50], index=["c4", "c3", "c2", "c1"])
print(adata.obs)
```

What it printed when we ran it:

``` default
X (2, 2)  umap (2, 2)  distances (2, 2)
raw (2, 3)  uns still says 4 cells
a window: True   after copy(): False
   donor  age
c1     A   50
c2     A   34
c3     B   61
c4     B   20
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-cut-the-box)

## Two measurements, one list of cells.

Some methods read RNA and proteins from the same cell. The school has two registers now: one for the class, one for the sports club. Not every pupil does sports. `MuData` holds both, each as an AnnData of its own in `mod`, and above them one list of all pupils.

> **Mirza: The school list says “Ali”, the football list says “Ali R.”. Suddenly the class has one more boy.**
>
> Two boxes find each other only by name. Compare the names before you marry the lists.

Our cell c3 has no protein, and that is allowed. MuData remembers it: `obsm["protein"]` says True or False for each cell. The boxes find each other by the names of the cells. If one file says `c4` and the other `c4-1`, you suddenly have five cells and no warning.

> **Mirza: “Sara” on one guest list and “Sara M.” on the other. The host now expects two people.**
>
> The machine compares letters, not people. So before you join two boxes, count how many names they share.

Since mudata 0.4 the facts about a cell stay in the small box until you call `pull_obs()`. Older code expected them upstairs by themselves. In the new place the column is called `rna:genes`, so you see where it came from.

<img src="figures/box-mudata-en.svg" style="width:62.0%" alt="Two AnnData boxes of the same cells become one MuData" />

``` python
import anndata as ad
import mudata as md
import numpy as np
import pandas as pd

def box(cells, names):
    return ad.AnnData(np.ones((len(cells), len(names))), obs=pd.DataFrame(index=cells), var=pd.DataFrame(index=names))

rna = box(["c1", "c2", "c3", "c4"], ["CD3E", "MS4A1", "LYZ"])
protein = box(["c1", "c2", "c4"], ["CD3", "CD19"])              # the protein of c3 was lost
rna.obs["genes"] = [3, 2, 2, 3]

both = md.MuData({"rna": rna, "protein": protein})
print(both)
print("who has protein:", dict(zip(both.obs_names, both.obsm["protein"].ravel().tolist())))

# What you know about a cell stays in the small box until you bring it up
print("before:", list(both.obs.columns))
both.pull_obs()
print("after: ", list(both.obs.columns))

# Keep only the cells that have everything
complete = both[both.obsm["rna"].ravel() & both.obsm["protein"].ravel()]
print("complete cells:", list(complete.obs_names))
```

What it printed when we ran it:

``` default
MuData object with n_obs × n_vars = 4 × 5
  2 modalities
    rna:    4 × 3
      obs:  'genes'
      layers:   None
    protein:    3 × 2
      layers:   None
who has protein: {'c1': True, 'c2': True, 'c3': False, 'c4': True}
before: []
after:  ['rna:genes']
complete cells: ['c1', 'c2', 'c4']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-two-measurements)

## And where was the cell?

A slice of tissue is more than a table. Think of a café seen from above. There is the photo (`images`), every coin on the floor (`points`, our molecules), and the outline of every chair (`shapes`; when each pixel says to which cell it belongs, `labels`).

> **Mirza: A seating plan, a photo of the hall and the list of guests. Together you know who sat by the window.**
>
> The seat number ties them. Lose it, and you have a nice photo of strangers.

The numbers still live in an ordinary AnnData, under `tables`. Two columns tie them to the map: `region_key` says which set of outlines, `instance_key` says which outline. Cut out a corner, and the photo, the coins and the rows of the table are cut together.

> **Mirza: The coat has a number, and the hook has the same number. That is how the coat finds its place.**
>
> The table has the coats, the map has the hooks. If the two numbers do not agree, the coats hang on the wrong hooks, and it still looks tidy.

Look at the printout. `molecules` still says 3 columns and `<Delayed>` rows: large lists are only counted when you ask. The photo, the outlines and the molecules carry a coordinate system. The table has none, because a table has no place.

There is one more relative: [TreeData](https://treedata.readthedocs.io/) is an AnnData with family trees of cells. More about tissue: [the lesson on spatial biology](https://arashabadi.github.io/patoq/en/spatial-intro.html).

<img src="figures/box-spatial-en.svg" style="width:62.0%" alt="A photo, molecules, outlines and a table share one map" />

``` python
import anndata as ad
import geopandas as gpd
import numpy as np
import pandas as pd
import spatialdata as sd
from shapely import Point
from spatialdata.models import Image2DModel, PointsModel, ShapesModel, TableModel

photo = Image2DModel.parse(np.zeros((1, 20, 20)), dims=("c", "y", "x"))
molecules = PointsModel.parse(pd.DataFrame({"x": [4, 5, 12, 8], "y": [5, 6, 6, 13], "gene": ["CD3E", "CD3E", "LYZ", "LYZ"]}))
outlines = ShapesModel.parse(gpd.GeoDataFrame(
    {"radius": [3, 3, 3]}, geometry=[Point(5, 5), Point(12, 6), Point(8, 14)], index=["c1", "c2", "c3"]))

# The table is an ordinary AnnData. Two columns say to which outline each row belongs
counts = ad.AnnData(np.array([[2, 0], [0, 1], [0, 1]]), var=pd.DataFrame(index=["CD3E", "LYZ"]),
                    obs=pd.DataFrame({"where": pd.Categorical(["cells"] * 3), "cell": ["c1", "c2", "c3"]}, index=["c1", "c2", "c3"]))
counts = TableModel.parse(counts, region="cells", region_key="where", instance_key="cell")

tissue = sd.SpatialData(images={"photo": photo}, points={"molecules": molecules}, shapes={"cells": outlines}, tables={"counts": counts})
corner = tissue.query.bounding_box(axes=("x", "y"), min_coordinate=[0, 0], max_coordinate=[10, 10], target_coordinate_system="global")

print(corner)
print("rows left in the table:", list(corner["counts"].obs["cell"]))
```

What it printed when we ran it:

``` default
SpatialData object
├── Images
│     └── 'photo': DataArray[cyx] (1, 10, 10)
├── Points
│     └── 'molecules': DataFrame with shape: (<Delayed>, 3) (2D points)
├── Shapes
│     └── 'cells': GeoDataFrame shape: (1, 2) (2D shapes)
└── Tables
      └── 'counts': AnnData (1, 2)
with coordinate systems:
    ▸ 'global', with elements:
        photo (Images), molecules (Points), cells (Shapes)
rows left in the table: ['c1']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-where-is-the-cell)

## The cupboard called Seurat.

Seurat keeps the same things on other shelves. A measurement is an assay: `RNA`, or `ADT` for proteins. Inside an assay are layers: `counts` is raw, `data` is normalized, `scale.data` is scaled. The facts about the cells are in `meta.data`, and you read them with `obj[[]]` or `obj$donor`.

> **Mirza: “Bring me the glass.” In every house somebody brings the one that stands in front.**
>
> That is the default assay. Say which glass you mean, or look what stands in front today.

One assay is active. A command that names no assay uses that one, so `DefaultAssay(obj)` is worth a look before you trust a plot. The same holds for `Idents(obj)`, the name that each cell has at the moment.

Since version 5 one layer can be split: `counts.A`, `counts.B`, one for each donor. This is how several samples live in one object. Many tests want them back in one piece, and `JoinLayers()` does it. If a function complains about multiple layers, this is the reason.

<img src="figures/box-seurat-en.svg" style="width:62.0%" alt="The shelves of a Seurat object" />

``` r
suppressPackageStartupMessages(library(SeuratObject))

counts <- Matrix::Matrix(c(4,0,6, 0,3,2, 8,0,2, 1,5,4), nrow = 3, sparse = TRUE,
  dimnames = list(c("CD3E", "MS4A1", "LYZ"), c("c1", "c2", "c3", "c4")))     # genes in rows
people <- data.frame(donor = c("A", "A", "B", "B"), row.names = colnames(counts))

obj <- CreateSeuratObject(counts, meta.data = people)
obj[["RNA"]]$data <- log1p(obj[["RNA"]]$counts)                              # a second layer of the assay RNA
obj[["ADT"]] <- CreateAssay5Object(counts[1:2, ])                            # a second assay, for proteins

print(obj)
print(obj[[c("nCount_RNA", "donor")]])                                       # two brackets: facts about the cells
cat("assays:", Assays(obj), "  active:", DefaultAssay(obj), "\n")
cat("layers of RNA:", Layers(obj[["RNA"]]), "\n")

# One layer for each donor, and back
obj[["RNA"]] <- split(obj[["RNA"]], f = obj$donor)
cat("split: ", Layers(obj[["RNA"]]), "\n")
obj[["RNA"]] <- JoinLayers(obj[["RNA"]])
cat("joined:", Layers(obj[["RNA"]]), "\n")
```

What it printed when we ran it:

``` default
An object of class Seurat
5 features across 4 samples within 2 assays
Active assay: RNA (3 features, 0 variable features)
 2 layers present: counts, data
 1 other assay present: ADT
   nCount_RNA donor
c1         10     A
c2          5     A
c3         10     B
c4         10     B
assays: RNA ADT   active: RNA
layers of RNA: counts data
split:  counts.A counts.B data.A data.B
joined: data counts
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-the-seurat-cupboard)

## Two teachers, one class.

Most drawers have a twin. Only the big table is turned: AnnData has cells in rows, Seurat and SingleCellExperiment have cells in columns. A few have no good twin. `varp`, gene with gene, has no shelf in Seurat, and the diary `commands` of Seurat has none in AnnData.

> **Mirza: You move to a flat where the kitchen is on the other side. Everything is there, only your hand goes wrong.**
>
> After the move open three drawers: the size, one cell, the names. Then make tea.

The package [anndataR](https://bioconductor.org/packages/anndataR) carries a box from one house to the other. It wants Seurat itself to be installed too. And tell it what goes where. When we said nothing, `X` stayed empty, because Seurat has no layer with that name. With `x_mapping = "data"` it knows.

After any move, open three drawers: the shape, one cell of the counts, and the names. We sent the counts there and back, and they were the same.

> **Mirza: You move to a new flat. The boxes say “kitchen”, “books”, “bath”. One box has no label.**
>
> The movers put it somewhere, or leave it at the door. x_mapping is the label. Then open a few boxes and see that nothing is broken.

<img src="figures/box-two-en.svg" style="width:62.0%" alt="The same class, written by two teachers" />

``` r
suppressPackageStartupMessages({ library(SeuratObject); library(anndataR) })

counts <- Matrix::Matrix(c(4,0,6, 0,3,2, 8,0,2, 1,5,4), nrow = 3, sparse = TRUE,
  dimnames = list(c("CD3E", "MS4A1", "LYZ"), c("c1", "c2", "c3", "c4")))
obj <- CreateSeuratObject(counts)
obj[["RNA"]]$data <- log1p(obj[["RNA"]]$counts)

# Say nothing, and the big table X of AnnData stays empty
cat("X without a word from you:", if (is.null(as_AnnData(obj)$X)) "empty" else "full", "\n")

adata <- as_AnnData(obj, x_mapping = "data", layers_mapping = c(counts = "counts"))
print(adata)
cat("Seurat, genes x cells: ", dim(obj), "\n")
cat("AnnData, cells x genes:", dim(adata), "\n")

back <- adata$as_Seurat(x_mapping = "data", layers_mapping = c(counts = "counts"))
same <- identical(as.matrix(back[["RNA"]]$counts), as.matrix(obj[["RNA"]]$counts))
cat("the counts after there and back:", if (same) "the same" else "changed", "\n")
```

What it printed when we ran it:

``` default
X without a word from you: empty
InMemoryAnnData object with n_obs × n_vars = 4 × 3
    obs: 'orig.ident', 'nCount_RNA', 'nFeature_RNA'
    layers: 'counts'
Seurat, genes x cells:  3 4
AnnData, cells x genes: 4 3
the counts after there and back: the same
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-side-by-side)

## The old lines that AI still writes.

An AI model learned from years of old scripts, so it often writes lines that no longer exist. Each line in this picture stopped with an error on our computer, and its new form ran. The error is your friend. It names the line, and the repair is short.

> **Mirza: Uncle gives perfect directions: “turn at the cinema”. The cinema closed ten years ago.**
>
> Big Brain learned from old maps. Tell him the year first: the versions you use.

Worse are changes that give no error. In Seurat 6 the main steps were rewritten to be faster, so a UMAP or the number of clusters may differ a little from the same script in version 5. So write the versions beside your results: `sessionInfo()` in R, `pip freeze` in Python.

And tell the AI at the start: “Use anndata 0.14 and Seurat 6. Read the changelog before you write.”

<img src="figures/box-old-en.svg" style="width:62.0%" alt="Old lines and the lines that replace them" />

``` r
suppressPackageStartupMessages(library(SeuratObject))

counts <- Matrix::Matrix(c(4,0,6, 0,3,2), nrow = 3, sparse = TRUE, dimnames = list(c("CD3E", "MS4A1", "LYZ"), c("c1", "c2")))
obj <- CreateSeuratObject(counts)

first <- function(text) paste(head(strsplit(text, "\n")[[1]], 2), collapse = " ")
says <- function(line) tryCatch({ eval(parse(text = line)); "works" }, error = function(e) first(conditionMessage(e)))
for (line in c('obj@assays$RNA@counts',
               'GetAssayData(obj, slot = "counts")',
               'GetAssayData(obj, layer = "counts")',
               'obj[["RNA"]]$counts')) {
  cat(line, "\n   ", says(line), "\n")
}
```

What it printed when we ran it:

``` default
obj@assays$RNA@counts
    no slot of name "counts" for this object of class "Assay5"
GetAssayData(obj, slot = "counts")
    The `slot` argument of `GetAssayData()` was deprecated in SeuratObject 5.0.0 and is now defunct.
GetAssayData(obj, layer = "counts")
    works
obj[["RNA"]]$counts
    works
```

``` python
import anndata as ad
import numpy as np

adata = ad.AnnData(np.ones((2, 3), dtype="float32"))
adata.write_h5ad("small.h5ad")

old = {
    'ad.read("small.h5ad")': 'ad.read_h5ad("small.h5ad")',
    'adata.concatenate(adata)': 'ad.concat([adata, adata], index_unique="-")',
    'adata.isview': 'adata.is_view',
    'ad.AnnData(np.ones((2, 3)), dtype="float32")': 'ad.AnnData(np.ones((2, 3), dtype="float32"))',
}
for before, now in old.items():
    try:
        eval(before)
        print("still works:", before)
    except (AttributeError, TypeError) as error:
        eval(now)
        print(f"{type(error).__name__:14} {before}\n{'now':14} {now}")
```

What it printed when we ran it:

``` default
AttributeError ad.read("small.h5ad")
now            ad.read_h5ad("small.h5ad")
AttributeError adata.concatenate(adata)
now            ad.concat([adata, adata], index_unique="-")
AttributeError adata.isview
now            adata.is_view
TypeError      ad.AnnData(np.ones((2, 3)), dtype="float32")
now            ad.AnnData(np.ones((2, 3), dtype="float32"))
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb#scrollTo=section-old-lines)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **In the protein box, call the last cell c4-1 instead of c4. Many machines add such an ending.**

  ``` default
  - protein = box(["c1", "c2", "c4"]
  + protein = box(["c1", "c2", "c4-1"]
  ```

  MuData now counts five cells, and only c1 and c2 seem to have both. There is no error.

  AI joins the boxes and goes on. The sign is small: more cells than before. Ask for the number of shared names before every join.

- **Give the four ages without the names of the cells.**

  ``` default
  - pd.Series([20, 61, 34, 50], index=["c4", "c3", "c2", "c1"])
  + pd.Series([20, 61, 34, 50])
  ```

  All ages become NaN. The names 0, 1, 2, 3 match no cell, and nobody complains.

  A column full of NaN often comes from here. Give the names, or a plain list if you are sure of the order.

- **Make the corner wider: x up to 16 instead of 10.**

  ``` default
  - max_coordinate=[10, 10]
  + max_coordinate=[16, 10]
  ```

  Now two rows are left, c1 and c2. You cut the map, and the table followed.

  If AI cuts the table and the picture separately, the two can disagree. Ask for one cut of the whole box.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/data-structures.ipynb) also runs in Jupyter. The files are in [`8-data-structures/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/8-data-structures/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4, pandas 2.3, anndata 0.14, mudata 0.4, SpatialData 0.9, R 4.5, SeuratObject 5.4, anndataR 1.4.

## Which box do I need?

| You have                               | The box       | Newest |
|----------------------------------------|---------------|--------|
| One measurement, Python                | `AnnData`     | 0.14.0 |
| Several measurements of the same cells | `MuData`      | 0.4.2  |
| Pictures and places                    | `SpatialData` | 0.9.1  |
| Family trees of cells                  | `TreeData`    | 0.4.0  |
| Any of these, in R                     | `Seurat`      | 6.0.1  |
| Bioconductor tools                     | `SCE`         | 1.36.0 |

SCE is short for SingleCellExperiment. We read these numbers on 27 December 2026 at [PyPI](https://pypi.org/project/anndata/), [CRAN](https://cran.r-project.org/package=Seurat) and [Bioconductor](https://bioconductor.org/packages/SingleCellExperiment). The box of Seurat is a package of its own, SeuratObject 5.4.0. So a script may load Seurat 6 while the box says version 5. Nothing is wrong then.

## What changed, box by box

**anndata.** 0.12 took away `ad.read`. 0.13 took away `.concatenate` and shows `X` as the first of the layers, `None (.X)`. 0.14 took away `isview` and wants Python 3.13.

**mudata.** Since 0.4 `update()` no longer lifts the columns. You do it with `pull_obs()` and send them down with `push_obs()`.

**Seurat 5** (2023) turned slots into layers: `slot =` became `layer =`. **Seurat 6** (November 2026) kept the box and rewrote the engine: faster steps on several cores, and new tools that compare whole samples.

## Read the source

- [anndata: Access and store annotated data matrices](https://doi.org/10.21105/joss.04371)

  Virshup, Rybakov, Theis, Angerer and Wolf. Journal of Open Source Software, 2024

  Why the box looks as it does.

- [MUON: multimodal omics analysis framework](https://doi.org/10.1186/s13059-021-02577-8)

  Bredikhin, Kats and Stegle. Genome Biology, 2022

  Where MuData was born.

- [SpatialData: an open and universal data framework for spatial omics](https://doi.org/10.1038/s41592-024-02212-x)

  Marconato et al. Nature Methods, 2025

  Look at the first figure: photo, points, shapes, table.

- [Dictionary learning for integrative, multimodal and scalable single-cell analysis](https://doi.org/10.1038/s41587-023-01767-y)

  Hao et al. Nature Biotechnology, 2024

  The paper of Seurat 5, with its layers.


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


# What is a cell doing right now?

Count its molecules and put the numbers in a table. Every kind of molecule tells another part of the story.

## A palace that counted everything.

Here’s a [collection of clay records](https://persepolistablets.blogspot.com/) from Persepolis in Iran. Some track food rations. Imagine sorting a stack of grocery receipts. How could we compare them at a glance?

The archives of Persepolis are useful to us for one more reason: they were not complete. We only read the tablets that survived. Every count in biology has the same problem. You never see the cell itself, only the part of it that your method managed to catch.

> **Mirza: A till receipt tells you what somebody bought, not how hungry they are.**
>
> Each row is one cell’s receipt. Some receipts are half torn, so a missing item may just be on the lost half.

One tablet says very little. Put many in a table, one row for each group and one column for each food, and you can see how the place worked. These numbers are invented.

Switch to our example of [single-cell RNA sequencing](https://doi.org/10.15252/msb.20188746). I put cells in rows and genes in columns. Each entry counts what we detected for that gene in that cell.

How does a molecule become a number? The cell is opened in its own tiny drop. Each RNA is copied into DNA and gets two labels: one says which cell it came from, the other marks the single molecule, so that later copies of it are counted once. That second label is a UMI. A mammalian cell holds hundreds of thousands of messenger RNAs, and the method catches only a part, often around 5 to 30%. So a zero can mean “not there” or “there, but missed”.

Before you compare two rows, ask how much was counted in each one. If one cell was simply read more deeply, all its numbers are larger. Correcting for this is called normalization.

Try it with numbers. In cell A we counted 5,000 molecules, 10 of them from one gene. In cell B we counted 20,000, and 40 from that gene. Is B four times higher? Divide by the total and multiply by 10,000: both give 20. Then we usually take a logarithm, so that a few very busy genes do not rule the picture. But be careful. Some cells really do contain more RNA, and this step hides that difference.

> **Mirza: Two shopping baskets, one much bigger. Do not count the apples. Ask what share of the basket they are.**
>
> Basket A has 5,000 things and 10 apples. Basket B has 20,000 things and 40 apples. In every 10,000 things both have 20 apples. B did not have more, it was only a bigger basket.

<img src="figures/ledger-en.svg" style="width:62.0%" alt="Clay tablets becoming a table of counts" />

**From a count to a number you may compare**

``` math
y = \ln(1 + \frac{x}{T} \times 10^4)
```

First make the cells equally big, then calm the loud genes.

- $`x`$: The molecules of one gene that we counted in one cell.
- $`T`$: All molecules of this cell together. A cell with 20,000 is not busier, we only caught more of it.
- $`\frac{x}{T}`$: The share of the gene in its cell. Now a big and a small cell can be compared.
- $`10^4`$: Times 10,000, only to have nicer numbers. “Per 10,000 molecules” is easier to read than 0.002.
- $`1`$: One is added because the log of 0 does not exist, and most genes are 0. Now 0 stays 0.
- $`\ln`$: The natural log. It presses large numbers together, so a few loud genes do not drown the rest.
- $`y`$: The value you see in the colours of a UMAP. Do not take the log a second time.

``` python
import numpy as np

# rows are cells, columns are genes
cells = ["A", "B"]
genes = ["gene_1", "all_other_genes"]
counts = np.array([[10, 4990],
                   [40, 19960]])

total = counts.sum(axis=1, keepdims=True)
per_10k = counts / total * 10_000
logged = np.log1p(per_10k)

for i, cell in enumerate(cells):
    print(f"cell {cell}: total {total[i, 0]:6}  raw {counts[i, 0]:3}  "
          f"per 10,000 {per_10k[i, 0]:.0f}  log {logged[i, 0]:.2f}")
```

What it printed when we ran it:

``` default
cell A: total   5000  raw  10  per 10,000 20  log 3.04
cell B: total  20000  raw  40  per 10,000 20  log 3.04
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-transcriptomics)

## A mistake, or a real difference?

A sequencing machine reads DNA in short pieces and sometimes gets a letter wrong. The top row is the reference. Here is one read with a different letter. Would you believe it?

Each letter comes with a quality score, called Q. Q20 means one mistake in 100, Q30 one in 1,000, Q40 one in 10,000. A person has six billion letters in both copies together. Even with one mistake in 1,000, reading each place once would leave millions of errors. That is why we read every place many times. The number of reads over a place is its depth.

> **Mirza: One typing mistake in one copy of a letter, that was a tired finger. The same one in half of the copies was meant.**
>
> A real change keeps coming back in the same place. A mistake hops around.

Add more reads. Grey mistakes appear once, here and there. The orange letter keeps coming back in one place. About half the reads show it, as if it came from one parent.

Here 6 of 11 reads carry the new letter. If you inherited it from one parent you expect about half, so 6 is what we would hope to see. Could six machine errors agree by luck? With one error in 1,000 the chance is far below one in a billion. Yet a program can still be fooled. If the reads belong to a similar piece elsewhere in the genome, or are copies of one molecule, then six reads are not six witnesses.

> **Mirza: One witness can be wrong. Six who never met and tell the same story are hard to ignore.**
>
> But if the six read it in the same newspaper, you still have one witness. Copies of one molecule are such a newspaper.

A difference is not yet a cause. You carry millions of small differences, and most of them do no harm.

Compared with the reference, a person typically differs at four to five million places. How do we find the few that matter? We ask how common the letter is among healthy people, whether it changes a protein, whether relatives with the disease share it, and whether an experiment shows an effect. The reference itself is not a perfect human either. It is a map built from a few people.

<img src="figures/pileup-en.svg" style="width:62.0%" alt="Short reads stacked over a reference" />

``` python
from collections import Counter
from math import comb

reference = "GATTACA"
reads = ["GATTACA", "GATCACA", "GATCACA", "GATTACA", "GATCACA", "GCTTACA",
         "GATCACA", "GATTACA", "GATCACA", "GATTACA", "GATCACA"]

for i, ref in enumerate(reference):
    seen = Counter(read[i] for read in reads)
    other, n = max(((b, k) for b, k in seen.items() if b != ref),
                   key=lambda q: q[1], default=("-", 0))
    share = n / len(reads)
    call = "a real difference?" if share > 0.2 else "a mistake" if n else ""
    print(i + 1, ref, dict(seen), call)

# Six or more machine errors in 11 reads, with one error in 1,000 letters (Q30)
error = 10 ** (-30 / 10)
luck = sum(comb(11, k) * error**k * (1 - error)**(11 - k) for k in range(6, 12))
print(f"by luck: {luck:.1e}")
```

What it printed when we ran it:

``` default
1 G {'G': 11}
2 A {'A': 10, 'C': 1} a mistake
3 T {'T': 11}
4 T {'T': 5, 'C': 6} a real difference?
5 A {'A': 11}
6 C {'C': 11}
7 A {'A': 11}
by luck: 4.6e-16
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-genomics)

## Is the page open?

DNA is long, so the cell winds it around small spools made of protein. When it is packed tightly, the gene inside is hard to reach.

The spools are called nucleosomes. Around each one goes 147 letters of DNA, about one and two thirds of a turn. All the DNA of one human cell, laid end to end, is about two metres long, and it fits into a nucleus of a few thousandths of a millimetre. Packing is not only storage. It decides what the cell can read.

> **Mirza: The book is on your shelf, but a tight rubber band holds it shut.**
>
> Nobody tore out a page. It just cannot be read today. That is what closed DNA means.

Pull it open. Now the machinery can reach the gene and make copies. Epigenomics maps the open places and the small chemical marks on DNA and its spools.

How do we find the open places? In ATAC-seq an enzyme cuts DNA wherever it can reach. Open regions are cut often, closed ones rarely, so a pile of cuts marks an open page. A second kind of map looks at small chemical tags. A methyl group on C, where it is followed by G near the start of a gene, usually goes with silence. But open does not mean active. An open page has not been read yet.

<img src="figures/chromatin-en.svg" style="width:62.0%" alt="Packed DNA opening" />

``` python
# Every number is the place of one ATAC-seq cut. The numbers are invented
cuts = [12, 95, 210, 404, 409, 411, 417, 420, 422, 428, 433, 436, 441, 447, 610, 790]
window = 50

piles = {}
for cut in cuts:
    start = cut // window * window
    piles[start] = piles.get(start, 0) + 1

average = len(cuts) / (800 / window)
for start in range(0, 800, window):
    n = piles.get(start, 0)
    print(f"{start:3}-{start + window - 1:3} {'#' * n:12} {'open' if n > 5 * average else ''}")
```

What it printed when we ran it:

``` default
  0- 49 #
 50- 99 #
100-149
150-199
200-249 #
250-299
300-349
350-399
400-449 ###########  open
450-499
500-549
550-599
600-649 #
650-699
700-749
750-799 #
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-epigenomics)

## Weigh the pieces.

RNA is a plan. Proteins do most of the work. To find them, we cut proteins into short chains and weigh them in a mass spectrometer.

The scissors are usually trypsin, an enzyme that cuts after the blocks K and R. That gives pieces of a handy length. Why not simply use RNA counts? Because the two agree only in part. A protein can be made faster, live longer, move to another place, or be switched on by a small tag such as phosphate, which adds 80 units of mass. RNA shows none of this.

> **Mirza: The menu says what could be cooked. The plates on the table say what was.**
>
> RNA is the menu. Weigh the plates if you want to know what is really there.

Each piece is a little longer than the one before. The step in weight tells which block was added: 87 is S, 71 is A, 99 is V, 129 is E. Read the steps and you have read the chain.

Read our picture: 87, then 71, then 99, then 129 spells S-A-V-E. The numbers are rounded; a real instrument measures 87.03 or 71.04. Two blocks, leucine and isoleucine, have exactly the same mass, so this ladder cannot tell L from I. In practice a program compares the measured ladder with every ladder that known proteins could give, and it reports how often such a match would be false.

> **Mirza: Weigh yourself, pick up the cat, weigh again. The difference is the cat.**
>
> The machine never sees the block. It sees 87 more, then 71 more, and knows which blocks weigh that much.

The same kind of machine can weigh sugars, fats and other small molecules. That field is called metabolomics.

Metabolites sit closest to what the cell is doing this minute. Some change within seconds, so the way you freeze a sample can matter more than the way you measure it. Many peaks also stay without a name. When you read “we found 300 metabolites”, ask how many were identified with a pure standard and how many only by their weight.

<img src="figures/spectrum-en.svg" style="width:62.0%" alt="A peptide read by weighing its pieces" />

``` python
import re

# Weights of the blocks (monoisotopic, in daltons)
mass = {"G": 57.021, "A": 71.037, "S": 87.032, "P": 97.053, "V": 99.068, "T": 101.048,
        "L/I": 113.084, "N": 114.043, "D": 115.027, "Q": 128.059, "K": 128.095, "E": 129.043,
        "M": 131.040, "H": 137.059, "F": 147.068, "R": 156.101, "Y": 163.063, "W": 186.079}

# Each piece is one block longer than the one before
ladder = [0.0, 87.03, 158.07, 257.14, 386.18]
steps = [b - a for a, b in zip(ladder, ladder[1:])]
read = [min(mass, key=lambda block: abs(mass[block] - step)) for step in steps]
print([round(s, 2) for s in steps], "->", "".join(read))

# Trypsin cuts after K and R, but not when P comes next
protein = "MASVEKLLRPGTRSAVEK"
print(re.findall(r".*?(?:[KR](?!P)|$)", protein)[:-1])
```

What it printed when we ran it:

``` default
[87.03, 71.04, 99.07, 129.04] -> SAVE
['MASVEK', 'LLRPGTR', 'SAVEK']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-proteomics)

## One grew. Did the others shrink?

Four kinds of microbes live in one sample. The left column shows the share of each. The right column shows the real amount.

> **Mirza: My aunt takes a second piece of cake, and your share of the plate shrinks. Your piece is as big as before.**
>
> Shares always add up to 100. If one grows, all the others seem to lose.

Only the orange one grew. On the left the others seem to shrink. On the right nothing happened to them.

Do the sum with simple numbers. Four microbes, 100 of each: every share is 25%. One of them grows to 700. The total is now 1,000, so its share is 70% and the others fall to 10% each. They did not lose a single cell. Run a test on the shares and you would report four changes. There was only one.

> **Mirza: Your slice of the cake got thinner because a guest brought a huge second cake, not because somebody ate yours.**
>
> Your 100 grams are still 100 grams. Only the total grew, so your share fell from 25% to 10%.

Sequencing usually gives shares, not amounts. So when a paper says a microbe went down, ask: down compared with what?

Two ways out. First, compare ratios between microbes: the ratios between the quiet three are the same in both columns, and that is the truth. Methods based on log ratios do exactly this. Second, measure the total by another route, for example by counting cells or by adding a known amount of a foreign DNA. Without one of these, “it went down” only means “it went down as a share”.

<img src="figures/microbes-en.svg" style="width:62.0%" alt="Shares and real amounts of four microbes" />

``` python
import numpy as np

names = ["orange", "gold", "green", "blue"]
before = np.array([100, 100, 100, 100])
after  = np.array([700, 100, 100, 100])     # only the first one grew

for name, b, a in zip(names, before / before.sum(), after / after.sum()):
    print(f"{name:7} share {b:.0%} -> {a:.0%}")

# Shares fell for three microbes that did not change. Their ratio did not
print("gold / green:", before[1] / before[2], "->", after[1] / after[2])

# A known amount of foreign DNA brings the real numbers back
spike = 50
seen = np.append(after, spike) / (after.sum() + spike)      # what sequencing gives
print("real amounts:", np.round(seen[:-1] / seen[-1] * spike))
```

What it printed when we ran it:

``` default
orange  share 25% -> 70%
gold    share 25% -> 10%
green   share 25% -> 10%
blue    share 25% -> 10%
gold / green: 1.0 -> 1.0
real amounts: [700. 100. 100. 100.]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-metagenomics)

## Who holds it together?

Genes and proteins work in groups. A line here means two of them work together. The orange one knows almost everybody.

Always ask what a line means. It can say that two proteins touch, that two genes rise and fall together, that one switches the other, or only that two names appear in the same papers. These are very different claims, but on a slide they all look like a line. Two genes can also move together because a third one drives both, with no contact between them.

> **Mirza: Close the big crossing, and the whole town is late. Close my street, and only the cat notices.**
>
> But famous crossings also get more traffic reports. Many lines may only mean many reporters.

Take it away and the network falls into pieces. Such a point is called a hub. A damaged hub can matter more than many damaged edges.

The number of lines at a point is its degree. In many biological networks most points have a few lines and a small number have very many. Such a network survives the loss of a random point quite well, and suffers when a hub goes. You can test this in the picture: remove the orange point and count the pieces. Then imagine removing one at the edge.

One warning: famous proteins are studied more, so they also collect more lines. A hub in the data is not always a hub in the cell.

<img src="figures/network-en.svg" style="width:62.0%" alt="A network losing its busiest member" />

``` python
edges = [("hub", "a"), ("hub", "b"), ("hub", "c"), ("hub", "d"), ("hub", "e"),
         ("a", "b"), ("d", "f")]

def neighbours(edges, gone=()):
    links = {p: set() for e in edges for p in e if p not in gone}
    for p, q in edges:
        if p in links and q in links:
            links[p].add(q)
            links[q].add(p)
    return links

def pieces(links):
    left, found = set(links), []
    while left:
        group, queue = set(), [left.pop()]
        while queue:
            p = queue.pop()
            group.add(p)
            queue += links[p] - group
        left -= group
        found.append(sorted(group))
    return sorted(found)

links = neighbours(edges)
print("degree:", {p: len(q) for p, q in links.items()})
print("all points:     ", pieces(links))
print("without the hub:", pieces(neighbours(edges, gone={"hub"})))
print("without f:      ", pieces(neighbours(edges, gone={"f"})))
```

What it printed when we ran it:

``` default
degree: {'hub': 5, 'a': 2, 'b': 2, 'c': 1, 'd': 2, 'e': 1, 'f': 1}
all points:      [['a', 'b', 'c', 'd', 'e', 'f', 'hub']]
without the hub: [['a', 'b'], ['c'], ['d', 'f'], ['e']]
without f:       [['a', 'b', 'c', 'd', 'e', 'hub']]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb#scrollTo=section-network-and-pathway-analysis)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Give cell B half as many other molecules.**

  ``` default
  - [40, 19960]
  + [40, 9960]
  ```

  The raw count is still 40, but per 10,000 it is now 40 against 20. This time B really has a larger share.

  The same raw number told two different stories. Never compare counts before you look at the totals.

- **Let all four microbes double.**

  ``` default
  - [700, 100, 100, 100]
  + [200, 200, 200, 200]
  ```

  The shares do not move at all: 25% before and after. Only the known foreign DNA shows that everything doubled.

  A method that sees only shares is blind to this. The best program cannot bring back what nobody measured.

- **Use windows of 400 letters instead of 50.**

  ``` default
  - window = 50
  + window = 400
  ```

  The word “open” disappears. The pile is still there, spread over a window that is too wide.

  You chose the window, not the cell. Before you accept a result, try another window and see whether it survives.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/omics-data.ipynb) also runs in Jupyter. The files are in [`1-omics-data/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/1-omics-data/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4.

## Try it yourself

**Genomes.** Open a small public example in IGV. Find one difference and look at the reads that support it. Would you still believe it with half of them?

**Expression.** Take one small public RNA study. Repeat a single comparison. Then leave one sample out and see whether the answer stays.

**Proteins.** Compare the amount of a few proteins in two conditions. Count how many values are missing before you compare the rest.

## Read the source

- [Current best practices in single-cell RNA-seq analysis: a tutorial](https://doi.org/10.15252/msb.20188746)

  Luecken, Theis. Molecular Systems Biology, 2019

  The clearest first tutorial for single-cell data.

- [Moderated estimation of fold change and dispersion for RNA-seq data with DESeq2](https://doi.org/10.1186/s13059-014-0550-8)

  Love, Huber, Anders. Genome Biology, 2014

  How to compare gene counts when you only have a few samples.

- [The complete sequence of a human genome](https://doi.org/10.1126/science.abj6987)

  Nurk and others. Science, 2022

  The first human genome read from end to end.

- [ATAC-seq: finding open chromatin](https://doi.org/10.1038/nmeth.2688)

  Buenrostro and others. Nature Methods, 2013

  A quick way to find the open places in DNA.

- [Mass-spectrometric exploration of proteome structure and function](https://doi.org/10.1038/nature19949)

  Aebersold, Mann. Nature, 2016

  What we can learn by weighing proteins.

- [Microbiome Datasets Are Compositional: And This Is Not Optional](https://doi.org/10.3389/fmicb.2017.02224)

  Gloor and others. Frontiers in Microbiology, 2017

  Why shares can mislead you, with examples.

- [Network biology: understanding the cell’s functional organization](https://doi.org/10.1038/nrg1272)

  Barabási, Oltvai. Nature Reviews Genetics, 2004

  The classic introduction to networks in the cell.

### Tools, courses and books

This list is in English.

### Genomics

#### Key Concepts

- Whole Genome Sequencing (WGS) Analysis
- Variant Calling and Analysis
- Genome Assembly and Annotation
- Comparative Genomics
- Population Genomics

#### Recommended Resources

- **Tools and Software**:
  - [GATK](https://gatk.broadinstitute.org/) - Genome Analysis Toolkit
  - [BWA](http://bio-bwa.sourceforge.net/) - Burrows-Wheeler Aligner
  - [SAMtools](http://www.htslib.org/) - Sequence Alignment/Map tools
  - [IGV](https://software.broadinstitute.org/software/igv/) - Integrative Genomics Viewer
- **Learning Resources**:
  - [GATK Best Practices](https://gatk.broadinstitute.org/hc/en-us/articles/360035890711-Best-Practices-Tutorials)
  - [Galaxy Training Network](https://training.galaxyproject.org/training-material/)

### Transcriptomics

#### Key Concepts

- RNA-Seq Data Analysis
- Differential Expression Analysis
- Alternative Splicing Analysis
- Single-Cell RNA-Seq
- Long-Read RNA Sequencing

#### Recommended Resources

- **Tools and Software**:
  - [DESeq2](https://bioconductor.org/packages/release/bioc/html/DESeq2.html) - Differential Expression Analysis
  - [STAR](https://github.com/alexdobin/STAR) - RNA-Seq Aligner
  - [Seurat](https://satijalab.org/seurat/) - Single-Cell Analysis
  - [Scanpy](https://scanpy.readthedocs.io/) - Single-Cell Analysis in Python
- **Learning Resources**:
  - [RNA-Seq Analysis Course](https://www.ebi.ac.uk/training/online/courses/functional-genomics-ii-common-technologies-and-data-analysis-methods/rna-sequencing/)

### Proteomics

#### Key Concepts

- Mass Spectrometry Data Analysis
- Protein Identification and Quantification
- Post-Translational Modifications
- Protein-Protein Interactions
- Structural Proteomics

#### Recommended Resources

- **Tools and Software**:
  - [MaxQuant](https://maxquant.org/) - Quantitative Proteomics
  - [OpenMS](https://www.openms.de/) - Open Source Mass Spectrometry
  - [Perseus](https://cox-labs.github.io/coxdocs/perseus_instructions.html) - Proteomics Data Analysis
  - [STRING](https://string-db.org/) - Protein-Protein Interaction Networks
- **Learning Resources**:

### Metabolomics

#### Key Concepts

- Metabolite Identification
- Metabolic Pathway Analysis
- Flux Balance Analysis
- Metabolite Profiling
- Integration with Other Omics Data

#### Recommended Resources

- **Tools and Software**:
  - [XCMS Online](https://xcmsonline.scripps.edu/) - Metabolomics Data Processing
  - [MetaboAnalyst](https://www.metaboanalyst.ca/) - Comprehensive Metabolomics Analysis
  - [MZmine](http://mzmine.github.io/) - Mass Spectrometry Data Processing
  - [KEGG](https://www.genome.jp/kegg/) - Metabolic Pathways Database
- **Learning Resources**:
  - [Metabolomics Society Training](https://metabolomicssociety.org/resources/training)

### Epigenomics

#### Key Concepts

- DNA Methylation Analysis
- Chromatin Accessibility (ATAC-Seq)
- Histone Modification Analysis
- ChIP-Seq Analysis
- Epigenetic Regulation

#### Recommended Resources

- **Tools and Software**:
  - [Bismark](https://www.bioinformatics.babraham.ac.uk/projects/bismark/) - DNA Methylation Analysis
  - [MACS2](https://github.com/macs3-project/MACS) - ChIP-Seq Peak Calling
  - [HOMER](http://homer.ucsd.edu/homer/) - Motif Discovery
  - [DeepTools](https://deeptools.readthedocs.io/) - ChIP-Seq Data Analysis
- **Learning Resources**:

### Metagenomics

#### Key Concepts

- 16S rRNA Analysis
- Shotgun Metagenomics
- Taxonomic Classification
- Functional Profiling
- Microbial Community Analysis

#### Recommended Resources

- **Tools and Software**:
  - [QIIME2](https://qiime2.org/) - Microbiome Analysis
  - [MetaPhlAn](https://huttenhower.sph.harvard.edu/metaphlan/) - Metagenomic Profiling
  - [Kraken2](https://ccb.jhu.edu/software/kraken2/) - Taxonomic Classification
  - [MGnify](https://www.ebi.ac.uk/metagenomics) - Metagenomics Analysis at EMBL-EBI
- **Learning Resources**:
  - [QIIME2 Tutorials](https://docs.qiime2.org/)

### Network and Pathway Analysis

#### Key Concepts

- Gene Regulatory Networks
- Protein-Protein Interaction Networks
- Metabolic Networks
- Pathway Enrichment Analysis
- Network Visualization

#### Recommended Resources

- **Tools and Software**:
  - [Cytoscape](https://cytoscape.org/) - Network Visualization
  - [STRING](https://string-db.org/) - Protein Interaction Networks
  - [GSEA](https://www.gsea-msigdb.org/gsea/index.jsp) - Gene Set Enrichment Analysis
  - [Reactome](https://reactome.org/) - Pathway Database
- **Learning Resources**:
  - [Cytoscape Tutorials](https://cytoscape.org/documentation_users.html)


# Ten thousand cells went in. Which numbers can you believe?

This is the whole road of a single-cell study, from the drop to the last figure. At every stop we ask one thing: what could look like biology here, and is not? A little [Python](https://arashabadi.github.io/patoq/en/python.html) helps. The boxes that hold the data have [a lesson of their own](https://arashabadi.github.io/patoq/en/data-structures.html).

## One cell, one drop.

Think of a post office on a busy day. Thousands of parcels, all thrown onto one belt. That works only because every parcel has a label.

In the [droplet method](https://doi.org/10.1016/j.cell.2015.05.002) a small machine closes each cell into its own drop of water in oil, together with a bead. The bead carries thousands of short DNA labels. They all share one word, the barcode of this drop. So everything that is caught here says: I come from drop AAC.

> **Mirza: Ten people at a party tell the same story, but it happened only once.**
>
> The UMI is the name of the story. Hear “u1” three times from one cell, and it is still one molecule.

After that all drops are broken and read together. The barcode sorts them again, cell by cell.

To have enough to read, the machine copies every molecule many times. Some are copied more often than others, only by luck. The second label, the UMI, was put on before the copying. Same cell, same gene, same UMI: that is one molecule, seen again. Count it once.

There are other roads too. In a plate each cell has its own small well: few cells, but the whole length of each RNA. In [split and pool](https://doi.org/10.1126/science.aam8940) the cells are mixed and labelled again and again, without any drops. And when a tissue is frozen or hard to take apart, people read only the nuclei. The later steps are nearly the same, but nuclei hold more unfinished RNA, so say which one you used.

<img src="figures/cell-umi-en.svg" style="width:62.0%" alt="Eight reads become five molecules" />

``` python
from collections import Counter

# Each read carries three labels: the drop, the molecule, the gene
reads = [("AAC", "u1", "CD3E"), ("AAC", "u1", "CD3E"), ("AAC", "u1", "CD3E"),
         ("AAC", "u2", "CD3E"), ("AAC", "u3", "LYZ"),
         ("GGT", "u1", "LYZ"), ("GGT", "u1", "LYZ"), ("GGT", "u4", "LYZ")]

# Copies of one molecule agree in all three labels, and a set keeps each only once
molecules = set(reads)
table = Counter((drop, gene) for drop, _, gene in molecules)

assert len(molecules) <= len(reads)

for (drop, gene), found in sorted(table.items()):
    copies = sum(d == drop and g == gene for d, _, g in reads)
    print(f"{drop} {gene}: reads {copies}, molecules {found}")
```

What it printed when we ran it:

``` default
AAC CD3E: reads 4, molecules 2
AAC LYZ: reads 1, molecules 1
GGT LYZ: reads 3, molecules 2
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-one-cell-one-drop)

## When two cells share a drop.

Nobody can push exactly one cell into each drop. They fall in by luck, like raisins into cake. If you want hardly any pieces with two raisins, most pieces must have none.

> **Mirza: Raisin cake: no piece with two raisins? Then most pieces have none, and the guests complain.**
>
> Full drops against pure drops: you cannot have both. Decide before you load the machine.

So you choose. Load more cells, and you get more for your money, and more shared drops. These are called doublets. In one [comparison by the maker of a common machine](https://cdn.10xgenomics.com/image/upload/v1660261286/support-documents/CG000422_ChroumiumNextGEM_SingleCell3-_HT_v3.1_Reagent__Workflow___Data_Overview_Rev_A_.pdf), the usual kit gave about 0.8% doublets for every thousand cells recovered. With ten thousand cells that is about 8%.

A doublet of a T cell and a B cell looks like a wonderful new cell that is both. Programs such as [Scrublet](https://doi.org/10.1016/j.cels.2018.11.005) find them with a trick: they add real cells together by twos and look which cells lie near these invented pairs. Run them on each sample alone, because two cells from different tubes cannot meet in a drop. And they cannot see a T cell with a T cell. Nobody can.

<img src="figures/cell-load-en.svg" style="width:62.0%" alt="Drops with no cell, one cell, or more" />

**How many of the full drops are shared**

``` math
S = 1 - \frac{m \times \exp(-m)}{1 - \exp(-m)}
```

Of the drops that are not empty, take away those with exactly one cell. What is left is shared.

- $`m`$: The mean number of cells for each drop. You choose it when you load the machine.
- $`\exp(-m)`$: The share of empty drops. The more you load, the fewer stay empty.
- $`m \times \exp(-m)`$: The share of drops with exactly one cell. These are the ones we want!
- $`1 - \exp(-m)`$: All drops with something inside. The machine sees only these.
- $`S`$: The share of doublets among the full drops.

``` python
from math import exp, factorial

# The mean number of cells for each drop. You choose it when you load the machine
loads = [0.05, 0.1, 0.3]


def chance(k, load):
    return load**k * exp(-load) / factorial(k)


for load in loads:
    empty, one = chance(0, load), chance(1, load)
    more = 1 - empty - one
    shared = more / (one + more)
    assert 0 < shared < 1
    print(f"{load} cells per drop: {empty:.0%} of the drops empty, {shared:.1%} of the full ones shared")
```

What it printed when we ran it:

``` default
0.05 cells per drop: 95% of the drops empty, 2.5% of the full ones shared
0.1 cells per drop: 90% of the drops empty, 4.9% of the full ones shared
0.3 cells per drop: 74% of the drops empty, 14.3% of the full ones shared
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-two-in-one-drop)

## There is soup in every drop.

When a tissue is taken apart, some cells burst. Their RNA floats in the water, and a little of it gets into every drop, also into the empty ones. People call it ambient RNA. I call it soup.

That is why a T cell in blood may show the gene of haemoglobin. It is not a T cell with a secret.

> **Mirza: Fry onions, and every coat in the hall smells of onion. The coats did not cook.**
>
> The smell in the empty hall tells you what to subtract. The empty drops do the same.

The empty drops tell us the recipe of the soup, because there is nothing else in them. Then take a gene that this cell surely does not make. All of it must be soup. From that you know how much soup there is, and you can take it away from every gene. [SoupX](https://doi.org/10.1093/gigascience/giaa151) works like this, and CellBender learns it from the data.

The same empty drops help with another question: which barcodes are cells at all? A small cell and a rich soup can have the same number of molecules. [EmptyDrops](https://doi.org/10.1186/s13059-019-1662-y) therefore asks if the mix of genes differs from the soup, and not only if there is much of it.

<img src="figures/cell-soup-en.svg" style="width:62.0%" alt="What the cell made, and what floated in" />

``` python
import numpy as np

genes = ["HBB", "CD3E", "LYZ"]
empty_drops = np.array([[6, 1, 3], [5, 1, 4], [7, 1, 2]])
t_cell = np.array([12, 82, 6])

soup = empty_drops.sum(axis=0) / empty_drops.sum()
# A T cell makes no haemoglobin, so all of its HBB came with the soup
share = t_cell[0] / soup[0] / t_cell.sum()
clean = t_cell - share * t_cell.sum() * soup

assert np.all(clean > -1e-9)
print("the soup:", dict(zip(genes, soup.round(2).tolist())))
print(f"soup in this drop: {share:.0%}")
print("the cell alone:", dict(zip(genes, clean.round().astype(int).tolist())))
```

What it printed when we ran it:

``` default
the soup: {'HBB': 0.6, 'CD3E': 0.1, 'LYZ': 0.3}
soup in this drop: 20%
the cell alone: {'HBB': 0, 'CD3E': 80, 'LYZ': 0}
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-soup-in-every-drop)

## Who may stay?

Now some barcodes must go. We look at three numbers for each: how many molecules, how many different genes, and which share comes from mitochondria. When the wall of a cell breaks, its RNA flows out, but the mitochondria are too large and stay. So a very high share often means a dying cell.

Tutorials write “below 5%”. That number was made for blood.

> **Mirza: A door for children at a basketball club: “nobody above 1.40 m”. The whole team stands outside.**
>
> A limit belongs to one group. First ask what is normal here, and then who is strange.

A heart cell works all day and is full of mitochondria. With the rule for blood you throw a healthy heart into the bin. So do not copy a limit. Ask the data: what is usual here, and how far from it is this cell? A common choice is five typical distances (MAD) from the middle.

Draw the numbers before you cut, one sample at a time. Be gentle at first: you can throw a cell out later, but you cannot bring it back. The [chapter on quality in the best-practices book](https://www.sc-best-practices.org/preprocessing_visualization/quality_control.html) goes through it with real data.

<img src="figures/cell-limit-en.svg" style="width:62.0%" alt="One limit for blood, heart and dying cells" />

``` python
import numpy as np

rng = np.random.default_rng(0)
# The share of mitochondrial RNA, in percent. A heart cell is full of mitochondria
blood = rng.normal(4, 1, 200)
heart = rng.normal(30, 4, 200)
dying = np.array([58, 61, 63, 66, 70])


def too_high(share, others):
    middle = np.median(others)
    spread = 1.4826 * np.median(np.abs(others - middle))
    return share > middle + 5 * spread


tissue = np.concatenate([heart, dying])
assert np.median(tissue) > np.median(blood)
print(f"one limit of 5% for all: {np.mean(heart > 5):.0%} of the healthy heart is thrown away")
print(f"a limit from the heart itself: {np.mean(too_high(heart, tissue)):.0%} healthy cells lost,",
      f"{too_high(dying, tissue).sum()} of {len(dying)} dying ones found")
```

What it printed when we ran it:

``` default
one limit of 5% for all: 100% of the healthy heart is thrown away
a limit from the heart itself: 0% healthy cells lost, 5 of 5 dying ones found
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-who-stays)

## PCA, step by step.

Every cell is now a row with thousands of genes. Many of them say the same thing: where CD3D is high, CD3E is high too. Why keep two words for one idea? PCA writes a shorter text with fewer words. [The idea with a picture](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html#pca) is in the lesson on numbers. Here we do it by hand.

Each dot is a cell. Its shadow falls on the line. On a bad line all shadows lie in one heap.

> **Mirza: A school report has twelve marks, but two words say most of it: “likes numbers, hates sport”.**
>
> PCA finds such words by itself. The weights say which subjects are inside each word.

Turn it until the shadows spread most. This line is the first component, PC1. The next one stands at a right angle to it and takes the most of what is left. And so on.

Four steps, then: take the mean of each gene away, find the directions, let every cell fall onto them, and look at how much each one explains. The recipe of a direction is a list of weights, one for each gene. Read it! In our small table PC1 gives plus to the T genes and minus to the B genes. Nobody told it what a T cell is.

How many components should you keep? Often 10 to 50. Draw the shares and look where the curve becomes flat, then try a few more and a few less. If your answer depends on whether you took 20 or 25, it is not an answer yet. And read the genes behind each one: PC1 is often only “big cell or small cell”, or the day of the experiment.

<img src="figures/cell-axis-en.svg" style="width:62.0%" alt="A line turning through a cloud of cells" />

**Where one cell stands on PC1**

``` math
z = \sum_{g} w_g \times (x_g - m_g)
```

For each gene: how unusual is it in this cell, times how much this gene counts. Then add everything up.

- $`x_g`$: How much of gene g we found in this cell.
- $`m_g`$: The mean of this gene over all cells. What is ordinary.
- $`(x_g - m_g)`$: More or less than ordinary? Zero says: nothing special.
- $`w_g`$: The weight of the gene in this direction. Plus pulls one way, minus the other.
- $`\sum_{g}`$: Do this for every gene and add it all.
- $`z`$: One number instead of thousands: the place of the cell on this line.

``` python
import numpy as np

genes = ["CD3D", "CD3E", "MS4A1", "CD79A"]
cells = np.array([[5, 4, 0, 1], [4, 5, 1, 0], [6, 5, 0, 0],
                  [0, 1, 5, 4], [1, 0, 4, 6], [0, 0, 6, 5]], dtype=float)

centred = cells - cells.mean(axis=0)
_, size, recipes = np.linalg.svd(centred, full_matrices=False)
# A direction may point either way. Let CD3D be positive, so that everybody sees the same signs
recipes *= np.sign(recipes[:, [0]])
scores = centred @ recipes.T
spread = size**2 / np.sum(size**2)

assert np.allclose(scores @ recipes, centred)
print("recipe of PC1:", dict(zip(genes, recipes[0].round(2).tolist())))
print("cells on PC1:", scores[:, 0].round(1).tolist())
print("share of the spread:", spread.round(2).tolist())
```

What it printed when we ran it:

``` default
recipe of PC1: {'CD3D': 0.51, 'CD3E': 0.47, 'MS4A1': -0.51, 'CD79A': -0.51}
cells on PC1: [4.1, 4.1, 5.6, -3.9, -4.4, -5.4]
share of the spread: [0.95, 0.04, 0.01, 0.0]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-pca-step-by-step)

## A map is not a ruler.

With the components we ask each cell for its nearest neighbours and draw a line to each. Where many lines cross, there is a group. That is how [Leiden](https://doi.org/10.1038/s41598-019-41695-z) finds clusters, on this net and not on the picture. How many groups there are depends on a number that you choose, the resolution. So a cluster is a suggestion.

Then comes the picture that everybody knows, the UMAP. It presses the net onto paper. Somebody takes a ruler and says: these two groups are close, so they are related.

> **Mirza: On the map of the underground two stations are a finger apart. On foot it is forty minutes, in the rain.**
>
> The map is right about who comes next on the line. It never promised you metres.

Look at the same cells again, with another random start. In our invented data all kinds are equally far from each other. The map cannot show that, because paper has only two directions. So it keeps the close neighbours and gives up the long distances, the sizes and the shapes.

Use it as a place to colour things in, and nothing more. For “how far?”, “how many?” and “which first?” go back to the components or to the counts. [Chari and Pachter](https://doi.org/10.1371/journal.pcbi.1011288) show how large the mistake can be.

<img src="figures/cell-ruler-en.svg" style="width:62.0%" alt="Two flat maps of the same six kinds of cells" />

``` python
import numpy as np
from scipy.spatial.distance import pdist
from sklearn.manifold import TSNE

rng = np.random.default_rng(0)
kinds, each = 8, 40
# Every kind has a gene of its own, so all kinds are equally far from each other
middles = 10 * np.eye(kinds)
cells = np.repeat(middles, each, axis=0) + rng.normal(0, 1, (kinds * each, kinds))
flat = TSNE(random_state=0).fit_transform(cells)


def longest_to_shortest(space):
    gaps = pdist(space.reshape(kinds, each, -1).mean(axis=1))
    return gaps.max() / gaps.min()


assert longest_to_shortest(cells) < 1.1
print(f"real distances, longest to shortest: {longest_to_shortest(cells):.1f}")
print(f"on the flat map: {longest_to_shortest(flat):.1f}")
```

What it printed when we ran it:

``` default
real distances, longest to shortest: 1.1
on the flat map: 3.1
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-a-map-is-not-a-ruler)

## Monday’s cells and Tuesday’s cells.

The same cells, measured on two days, do not agree. Another bottle, another hand, another temperature. On the map they make two islands, and it looks like two kinds of cells. This is a batch effect.

Normalization does not repair it. That only makes the baskets equally large. Here the balance itself is different.

> **Mirza: Two scales in two kitchens: one always shows 300 grams too much. The flour is the same.**
>
> Weigh the same cup on both. Now you know the difference, and you subtract only that.

The quick idea is to give both days the same mean. But on Monday came mostly T cells and on Tuesday mostly B cells. Force the means together, and T cells lie beside nobody. We have made a new mistake, and it looks tidy.

Compare like with like instead. [Harmony](https://doi.org/10.1038/s41592-019-0619-0), scVI and the anchors of Seurat all do this, each in its own way: find cells that belong together, learn the shift from them, and remove only that.

Two warnings. If all patients were measured on Monday and all healthy people on Tuesday, no program can help you: the day and the illness are one thing now. And use the corrected numbers for the map and the groups. To ask which genes differ, go back to the raw counts and tell the test which day it was.

> **Mirza: Two shops, one full of apples, one full of melons. Do not say the melon shop has a broken scale.**
>
> The mean of a day also knows who came that day. So compare T with T and B with B.

<img src="figures/cell-days-en.svg" style="width:62.0%" alt="Two days of measuring, moved against each other" />

``` python
import numpy as np

rng = np.random.default_rng(0)
level = {"T": 0.0, "B": 4.0}
monday = np.repeat(["T", "B"], [160, 40])
tuesday = np.repeat(["T", "B"], [40, 160])


def measure(day, extra):
    return np.array([level[k] for k in day]) + extra + rng.normal(0, 0.2, len(day))


def gap(first, second):
    return second[tuesday == "T"].mean() - first[monday == "T"].mean()


one, two = measure(monday, 0), measure(tuesday, 3)
assert abs(gap(one, two) - 3) < 0.2
print(f"as measured: T cells differ by {gap(one, two):.1f}")
print(f"both days forced to one mean: {gap(one - one.mean(), two - two.mean()):.1f}")
shift = np.mean([two[tuesday == k].mean() - one[monday == k].mean() for k in level])
print(f"like compared with like: {abs(gap(one, two - shift)):.1f}")
```

What it printed when we ran it:

``` default
as measured: T cells differ by 3.0
both days forced to one mean: -2.4
like compared with like: 0.0
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-two-days)

## Give the groups a name.

Now there are groups with numbers. To name them we look at marker genes, those that only one kind of cell uses. CD3D and CD3E together say T cell. One marker alone is weak, because a gene is often missed, and because cells do not read our books. CD45 was the classic sign of blood cells, until it turned up in [some cells of the gut wall](https://doi.org/10.64898/2026.07.24.740376) (preprint).

> **Mirza: White coat, stethoscope, tired eyes: a doctor. Only a white coat? It may be the baker.**
>
> Two or three signs together make a name. And “I do not know him” is a good answer.

And if nothing fits? Then say “unknown” and look at the genes that this group does use. In our example they belong to the walls of vessels, which nobody had put on the list. Programs such as CellTypist, SingleR or Azimuth compare your cells with a known collection. That is quick and good, but a cell that is not in the collection gets the name of its nearest relative.

Two full names in one group? Think of doublets first and of a discovery last. AI models can suggest names from a list of genes too. Use them like a colleague who has read a lot: ask for the reason, and check the genes yourself.

<img src="figures/cell-markers-en.svg" style="width:62.0%" alt="Which genes speak in which group" />

``` python
markers = {"T cell": ["CD3D", "CD3E"], "B cell": ["MS4A1", "CD79A"], "monocyte": ["LYZ", "S100A8"]}
groups = {
    0: {"CD3D": 2.1, "CD3E": 1.8, "LYZ": 0.2},
    1: {"MS4A1": 2.4, "CD79A": 2.0, "CD3E": 0.1},
    2: {"PECAM1": 2.2, "VWF": 1.9, "LYZ": 0.3},
    3: {"CD3D": 1.9, "CD3E": 1.7, "MS4A1": 2.0, "CD79A": 1.8},
}

for group, level in groups.items():
    score = {kind: sum(level.get(g, 0) for g in genes) / len(genes) for kind, genes in markers.items()}
    second, best = sorted(score, key=score.get)[-2:]
    assert score[best] >= score[second]
    if score[best] < 1:
        name = "unknown. Look at its own top genes"
    elif score[second] > score[best] / 2:
        name = f"{best} and {second}. Two cells in one drop?"
    else:
        name = best
    print(f"group {group}: {name}")
```

What it printed when we ran it:

``` default
group 0: T cell
group 1: B cell
group 2: unknown. Look at its own top genes
group 3: B cell and T cell. Two cells in one drop?
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-name-the-cells)

## More of them, or fewer of the others?

With names we can compare people. First question: which kinds of cells became more? The machine gives you ten thousand cells from everybody, whether there were a thousand in the tube or a billion. So you only see shares.

> **Mirza: Five friends share a pizza, then five more come. Your slice is smaller. You did not lose weight.**
>
> When one share grows, the others must shrink. Ask for the whole number before you worry.

And shares hang together. In this ill person only the monocytes grew. Yet the T cells “fell” from 50% to 28%, although not one of them was lost. Tools such as [scCODA](https://doi.org/10.1038/s41467-021-27150-6) know this trap. A real count from the clinic, cells per litre of blood, solves it.

Second question: which genes changed inside one kind of cell? Here the witnesses are people, not cells. Add up the counts of each person and compare the persons: [a thousand cells are not a thousand patients](https://arashabadi.github.io/patoq/en/python-omics.html#cells-are-not-patients).

<img src="figures/cell-pie-en.svg" style="width:62.0%" alt="Only one kind grows, and all shares move" />

``` python
healthy = {"T cell": 500, "B cell": 300, "monocyte": 200}
ill = {"T cell": 500, "B cell": 300, "monocyte": 1000}


def share(blood):
    total = sum(blood.values())
    return {kind: n / total for kind, n in blood.items()}


before, after = share(healthy), share(ill)
assert abs(sum(after.values()) - 1) < 1e-9
for kind in healthy:
    print(f"{kind}: {before[kind]:.0%} -> {after[kind]:.0%}, but in truth {healthy[kind]} -> {ill[kind]}")
print(f"T cells for each B cell: {before['T cell'] / before['B cell']:.2f} -> {after['T cell'] / after['B cell']:.2f}")
```

What it printed when we ran it:

``` default
T cell: 50% -> 28%, but in truth 500 -> 500
B cell: 30% -> 17%, but in truth 300 -> 300
monocyte: 20% -> 56%, but in truth 200 -> 1000
T cells for each B cell: 1.67 -> 1.67
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-more-or-fewer)

## Where is this cell going?

A single-cell dataset is a photograph. But cells in a tissue are not all at the same point of their life. Put them in a row from the most alike to the next most alike, and you get a road, from stem cell to blood cell. The place on this road is called pseudotime.

It is a road and not a clock. The program does not know where the start is. You tell it, and if you choose the wrong end, everything runs backwards without an error. It will also draw a road between cells that never turn into each other. In a [large comparison](https://doi.org/10.1038/s41587-019-0071-9) no method was best everywhere, so try two.

> **Mirza: A photo of the stairs: one person on step five. Going up or down? Look at the feet.**
>
> Fresh RNA is the foot in the air. It tells you the next step, not the whole journey.

Can the photo tell us the direction? A little. Fresh RNA still has its introns. Much fresh RNA and little finished RNA means: this gene was just switched on. That is [RNA velocity](https://doi.org/10.1038/s41586-018-0414-6). Our gene has the same amount of finished RNA at two moments, and the arrow points up at one and down at the other.

It looks only a few hours ahead, and it guesses speeds that nobody measured. The pretty arrows on a UMAP are smoothed on top of that. Believe a direction when a time course, a genetic mark or a known order of genes says the same.

<img src="figures/cell-velocity-en.svg" style="width:62.0%" alt="Young and finished RNA of one gene over twenty hours" />

**Up or down in the next hours**

``` math
v = \beta \times u - \gamma \times s
```

What comes in, minus what goes out. Like the water in a bath.

- $`u`$: Young RNA with its introns still inside. u stands for unspliced.
- $`\beta`$: How fast young RNA is finished, for each hour.
- $`\beta \times u`$: What comes in: new finished RNA.
- $`s`$: Finished RNA, s for spliced.
- $`\gamma`$: How fast finished RNA breaks. Nobody measured it here, the program guesses it.
- $`\gamma \times s`$: What goes out.
- $`v`$: The arrow. Plus: there will be more. Minus: less.

``` python
beta, gamma = 0.6, 0.3
young = finished = 0.0
step = 0.01

for i in range(2001):
    hour = i * step
    made = 6 if hour < 10 else 0
    velocity = beta * young - gamma * finished
    if i in (333, 1474):
        print(f"hour {hour:.1f}: young {young:.1f}, finished {finished:.1f}, velocity {velocity:+.1f}")
    young += step * (made - beta * young)
    finished += step * velocity

assert velocity < 0
```

What it printed when we ran it:

``` default
hour 3.3: young 8.7, finished 8.0, velocity +2.8
hour 14.7: young 0.6, finished 8.0, velocity -2.1
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-a-road-not-a-clock)

## Who talks to whom?

One cell sends a signal, another has the receiver. So people look for pairs: a signal gene high in monocytes, its receiver high in T cells. Multiply the two, and you have a score.

> **Mirza: Everybody in the street has a phone. That does not mean the baker calls the dentist.**
>
> Ask who has a phone that nobody else has. And then ask if somebody picked up.

But a gene that everybody uses gives an even higher score, and it says nothing about these two. So shuffle the names of the cells and calculate again. Only what luck cannot reach is worth a second look.

Even then it is a possibility. RNA is not protein, and the two cells may live in different corners of the tissue. Different tools with different lists of pairs give different answers ([a good overview](https://doi.org/10.1038/s41576-023-00685-8)). Ask three things: are the cells near each other, is the protein there, and does the receiver change its genes?

<img src="figures/cell-talk-en.svg" style="width:62.0%" alt="The real score beside 260 shuffles" />

``` python
import numpy as np

rng = np.random.default_rng(0)
kind = np.repeat(["monocyte", "T cell", "B cell"], 100)
# For each pair: the mean level of the signal and of its receiver in the three kinds
pairs = {"a signal of its own": ([4, 0.2, 0.2], [0.2, 3, 0.2]),
         "genes that all cells use": ([9, 9, 9], [8, 8, 8])}


def score(signal, receiver, names):
    return signal[names == "monocyte"].mean() * receiver[names == "T cell"].mean()


for name, (send, hear) in pairs.items():
    signal = rng.poisson(np.repeat(send, 100))
    receiver = rng.poisson(np.repeat(hear, 100))
    real = score(signal, receiver, kind)
    luck = np.array([score(signal, receiver, rng.permutation(kind)) for _ in range(1000)])
    beaten = np.mean(luck >= real)
    assert 0 <= beaten <= 1
    print(f"{name}: score {real:.0f}, luck does as well in {beaten:.0%} of the shuffles")
```

What it printed when we ran it:

``` default
a signal of its own: score 13, luck does as well in 0% of the shuffles
genes that all cells use: score 77, luck does as well in 27% of the shuffles
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-who-talks)

## One cell, many layers.

So far we read only RNA, what the cell orders at this moment. The same drop can also read other layers, each with its own question.

> **Mirza: To know a family you can read the recipe book, the shopping list, or look at the table.**
>
> DNA is the book, RNA the list, protein the dinner. The list may say soup, and they eat pizza.

[CITE-seq](https://doi.org/10.1038/nmeth.4380) ties a short DNA label to an antibody, so that proteins on the surface are counted like RNA. This helps at once: the RNA of CD4 is often missed in helper T cells, and its protein nearly never.

Each layer has another kind of zero. Of DNA there are only two copies, so in scATAC-seq a zero mostly means “missed”. Do not treat it like RNA. And when two layers were read in the same cell, join them by the name of the cell. When they come from different cells, the partner is only a guess.

<img src="figures/cell-layers-en.svg" style="width:62.0%" alt="Six things you can read from one cell" />

``` python
import numpy as np

rng = np.random.default_rng(0)
cells = 1000
# Invented, but of a usual size: how much each method catches of CD4 in one cell
seen = {"open DNA": rng.binomial(2, 0.1, cells),
        "RNA": rng.poisson(0.5, cells),
        "protein": rng.poisson(120, cells)}

for layer, counts in seen.items():
    assert len(counts) == cells
    print(f"{layer}: CD4 seen in {np.mean(counts > 0):.0%} of the cells, at most {counts.max()} in one")
```

What it printed when we ran it:

``` default
open DNA: CD4 seen in 20% of the cells, at most 2 in one
RNA: CD4 seen in 37% of the cells, at most 3 in one
protein: CD4 seen in 100% of the cells, at most 157 in one
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-every-layer)

## Which layer answers what?

| Layer and method | Its question | Look out |
|----|----|----|
| RNA `scRNA-seq`, `snRNA-seq` | What does the cell order now? | Soup, doublets, missed genes |
| Open DNA `scATAC-seq` | Which switches can be reached? | Nearly all zeros |
| Marks on the DNA `snmC-seq`, `scCUT&Tag` | What is kept silent or ready? | Few cells, high price |
| Surface proteins `CITE-seq` | What does it show outside? | Antibodies that stick anywhere |
| All proteins `SCoPE-MS` | What works in there? | Weighed, not copied, so few are seen |
| Receptors `scTCR-seq`, `scBCR-seq` | Which cells are one family? | Often only one of two chains |
| Metabolites `MALDI` | What does it burn? | They change in seconds |
| A push `Perturb-seq` | What follows from what? | Did the push arrive in this cell? |
| Place spatial methods | Who are its neighbours? | Edges of the cells |

Many kits read two layers of the same cell at once, most often RNA with open DNA, or RNA with proteins. [Hao and colleagues](https://doi.org/10.1016/j.cell.2021.04.048) show how both decide together who is a neighbour of whom. With [Perturb-seq](https://doi.org/10.1016/j.cell.2016.11.038) you do more than watch: you switch a gene off in each cell and see what follows. Place has [a lesson of its own](https://arashabadi.github.io/patoq/en/spatial-omics.html).

## Will my laptop do?

Everybody asks this first, so here is the sum. Nineteen of twenty numbers in the table are zero. A good format writes down only the others. Then a hundred thousand cells need about 1.2 GB. With every zero written out it is 24 GB, and the computer stops.

So 8 GB of memory is fine for learning, and 16 GB for many real studies. Keep three to four times the size of the table free, because every step makes copies. What fills the memory is one careless line, such as scaling all genes instead of the 2,000 most variable ones. For an atlas use a server, or [Colab](https://arashabadi.github.io/patoq/en/colab.html) for a first look.

``` python
from scipy import sparse

genes, filled = 30_000, 0.05
# A small real table first: 4 bytes for a number and 4 for its place
small = sparse.random(1000, genes, filled, format="csr", dtype="float32", random_state=0)
bytes_used = small.data.nbytes + small.indices.nbytes
assert bytes_used == 8 * small.nnz

for cells in (10_000, 100_000, 1_000_000):
    full = cells * genes * 8 / 1e9
    light = cells * genes * filled * 8 / 1e9
    print(f"{cells:>9,} cells: {light:.1f} GB, or {full:.0f} GB with every zero written out")
```

What it printed when we ran it:

``` default
   10,000 cells: 0.1 GB, or 2 GB with every zero written out
  100,000 cells: 1.2 GB, or 24 GB with every zero written out
1,000,000 cells: 12.0 GB, or 240 GB with every zero written out
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb#scrollTo=section-will-my-laptop-do)

## Which tool for which stop?

| Stop | Python | R |
|----|----|----|
| Reads to counts | `STARsolo`, `kb-python`, `alevin-fry` | the same |
| The usual road | [`Scanpy`](https://scanpy.readthedocs.io/) | [`Seurat`](https://satijalab.org/seurat/), [`scran`](https://bioconductor.org/packages/scran) |
| Soup | `CellBender` | `SoupX`, `DropletUtils` |
| Doublets | `Scrublet` | [`scDblFinder`](https://bioconductor.org/packages/scDblFinder) |
| Several days or studies | [`scvi-tools`](https://scvi-tools.org/), `harmonypy` | `harmony`, `Seurat` |
| Names | [`CellTypist`](https://www.celltypist.org/) | [`SingleR`](https://bioconductor.org/packages/SingleR), `Azimuth` |
| Which genes changed | `PyDESeq2`, `decoupler` | `DESeq2`, `edgeR`, `muscat` |
| More or fewer cells | [`pertpy`](https://pertpy.readthedocs.io/) (`scCODA`) | [`miloR`](https://bioconductor.org/packages/miloR), `sccomp` |
| Roads and directions | `scVelo`, [`CellRank`](https://cellrank.readthedocs.io/) | `slingshot`, `monocle3` |
| Who talks | [`LIANA+`](https://liana-py.readthedocs.io/), `CellPhoneDB` | `CellChat`, `nichenetr` |
| Who gives the orders | `pySCENIC`, `SCENIC+` | `SCENIC` |
| Open DNA | `SnapATAC2` | `Signac`, `ArchR` |
| Several layers | [`muon`](https://muon.readthedocs.io/), `MOFA+` | `Seurat`, `MOFA2` |
| Receptors | [`scirpy`](https://scirpy.scverse.org/) | `scRepertoire` |
| Very many cells | [`rapids-singlecell`](https://rapids-singlecell.readthedocs.io/) (GPU) | `BPCells` |

Do not collect tools. Learn one road well, in the language that your group speaks. Three open books walk it with you: [Single-cell best practices](https://www.sc-best-practices.org/) (Python), [OSCA](https://bioconductor.org/books/release/OSCA/) (R and Bioconductor) and the [Harvard course](https://hbctraining.github.io/Intro-to-scRNAseq/) (Seurat). For a first dataset take one that is small and well known, such as the 3,000 blood cells of the Scanpy and Seurat tutorials. After that, choose a paper with open data, repeat one figure and compare. Data lives in [GEO](https://www.ncbi.nlm.nih.gov/geo/) and [CELLxGENE](https://cellxgene.cziscience.com/).

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Load ten times as many cells: 1.0 for each drop instead of 0.1.**

  ``` default
  - loads = [0.05, 0.1, 0.3]
  + loads = [0.05, 0.1, 1.0]
  ```

  Now only 37% of the drops are empty, but 41.8% of the full ones hold two or more.

  “More cells for the same price” is an offer with a hidden cost. Ask for the doublet rate before you accept it.

- **Let the dying cells be less extreme: 38 to 46% instead of 58 to 70%.**

  ``` default
  - dying = np.array([58, 61, 63, 66, 70])
  + dying = np.array([38, 40, 42, 44, 46])
  ```

  The limit finds none of them any more. They hide among the healthy heart cells.

  No limit is perfect. When an AI writes one into your script, ask which cells it can never catch, and look at other signs too, such as very few genes.

- **Let the same mix of cells come on both days: 160 T and 40 B.**

  ``` default
  - tuesday = np.repeat(["T", "B"], [40, 160])
  + tuesday = np.repeat(["T", "B"], [160, 40])
  ```

  Now the quick repair works too: the T cells of the two days differ by about 0.

  A simple correction is fine when the days have the same mix. So look at who came on which day before you, or an AI, choose a method.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/single-cell.ipynb) also runs in Jupyter. The files are in [`2-single-cell/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/2-single-cell/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4, SciPy 1.16, scikit-learn 1.7.

## Try it yourself

Take a paper with a UMAP that you like. Find four numbers: how many people, how many cells were thrown away, which limit was used for mitochondria, and how many doublets were removed. Then choose one sentence of the text that needs a distance on the map to be true. Would it survive without the map?

## Read the source

- [Best practices for single-cell analysis across modalities](https://doi.org/10.1038/s41576-023-00586-w)

  Heumos and others. Nature Reviews Genetics, 2023

  If you read only one: every step, with a reason.

- [Highly Parallel Genome-wide Expression Profiling of Individual Cells Using Nanoliter Droplets](https://doi.org/10.1016/j.cell.2015.05.002)

  Macosko and others. Cell, 2015

  Drop-seq. One of the papers that put cells into drops.

- [Massively parallel digital transcriptional profiling of single cells](https://doi.org/10.1038/ncomms14049)

  Zheng and others. Nature Communications, 2017

  The machine that most laboratories use today, in its first version.

- [The specious art of single-cell genomics](https://doi.org/10.1371/journal.pcbi.1011288)

  Chari and Pachter. PLoS Computational Biology, 2023

  Why flat maps mislead. Not everybody agrees with it, and that makes it worth reading.

- [RNA velocity of single cells](https://doi.org/10.1038/s41586-018-0414-6)

  La Manno and others. Nature, 2018

  Where the arrows come from.

- [Over 1000 tools reveal trends in the single-cell RNA-seq analysis landscape](https://doi.org/10.1186/s13059-021-02519-4)

  Zappia and Theis. Genome Biology, 2021

  For the evening when you feel that you must know all tools.


# You know who is in the room. Do you know where they sit?

Spatial biology asks both questions at once. This page is the way in: no code until the last part.

## The map we used to throw away.

Look at this little tissue. The orange cells sit together, the gold ones make a ring around them. You saw that at once, didn’t you?

> **Mirza: Put a salad into the blender, and you still know how many tomatoes there were.**
>
> But who lay beside the cucumber? Nobody can say it any more. Look at the plate before you press the button.

For [single-cell sequencing](https://arashabadi.github.io/patoq/en/single-cell.html) we first pull the tissue apart. I still know how many cells of each kind there were. But who sat beside whom? That is gone.

Spatial methods measure the genes while the cells are still in their places.

Pulling a tissue apart does more harm than losing the map. Enzymes and warmth switch on stress genes within minutes, and fragile cells, such as neurons and fat cells, often do not survive. So the list of cells you get is not only without addresses, it is also a little biased. Many studies now use both: single cells for depth, and a slice of the same tissue for place.

> **Mirza: A list of guests tells you who came to the wedding. Only the seating plan tells you who sat with whom.**
>
> Take the tissue apart and you keep the list and lose the plan. Spatial methods keep both.

<img src="figures/dissolve-en.svg" style="width:62.0%" alt="A tissue taken apart into loose cells" />

``` python
import numpy as np

# The same cells in two tissues: 1 is an orange cell, 0 a gold one
together = np.array([[0, 0, 0, 0, 0],
                     [0, 1, 1, 1, 0],
                     [0, 1, 1, 1, 0],
                     [0, 1, 1, 1, 0],
                     [0, 0, 0, 0, 0]])
mixed = np.random.default_rng(1).permutation(together.ravel()).reshape(5, 5)

def orange_beside_orange(tissue):
    t = np.pad(tissue, 1)
    around = t[:-2, 1:-1] + t[2:, 1:-1] + t[1:-1, :-2] + t[1:-1, 2:]
    return (around * tissue).sum() / (4 * tissue.sum())

for name, tissue in (("together", together), ("mixed", mixed)):
    share = orange_beside_orange(tissue)
    print(f"{name:8}  orange cells: {tissue.sum()}  orange neighbours of orange: {share:.0%}")
# Pull the tissue apart and only the first number is left
```

What it printed when we ran it:

``` default
together  orange cells: 9  orange neighbours of orange: 67%
mixed     orange cells: 9  orange neighbours of orange: 39%
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-why-space)

## How small is one measurement?

Think of a mosaic floor. From far away you see only a colour. Here each square gives one answer for everything inside it. A spot in [Visium](https://www.10xgenomics.com/platforms/visium), one well-known method, is about 55 micrometres wide, so several cells share it.

Do the sum. A round spot 55 micrometres wide covers about 2,400 square micrometres. A cell 10 micrometres wide covers about 80. In a tightly packed tissue some thirty cells could lie under one spot; in practice it is often between one and ten, because tissue has gaps and a slice cuts many cells. The centres of the spots are 100 micrometres apart, so the space between them is not measured at all.

> **Mirza: From the plane you see a green field. From the fence you see that half of it is mint.**
>
> Fly lower, but not too low: with your nose on one leaf you lose the field.

Smaller squares, about 10 micrometres. Now most squares hold one cell or part of one. The hidden group shows up.

> **Mirza: From a plane you see a forest. From the ground you see leaves. Somewhere between, you see trees.**
>
> Too far and everything mixes. Too close and you must glue the pieces together again. Choose the height that fits your question.

Smaller still, and one cell covers many squares. More detail, but a new job: which squares belong to the same cell?

Small squares have a price: each one catches few molecules, so a single square is mostly zeros. Molecules also drift a little before they are caught, so some land in the neighbour’s square. People therefore join squares again, either in blocks of a fixed size or along the drawn edges of cells. Resolution on the box of the machine and resolution of your answer are two different numbers.

<img src="figures/zoom-en.svg" style="width:62.0%" alt="The same tissue seen through larger or smaller squares" />

``` python
import math

import numpy as np

spot = math.pi * (55 / 2) ** 2
cell = math.pi * (10 / 2) ** 2
print(f"spot {spot:.0f} µm², cell {cell:.0f} µm², at most about {spot / cell:.0f} cells under a spot")

# 300 cells in a square of 200 µm. A small group near one corner is of another kind
rng = np.random.default_rng(0)
where = rng.uniform(0, 200, (300, 2))
rare = np.linalg.norm(where - [150, 150], axis=1) < 15

for width in (100, 50, 10):
    square = (where // width).astype(int)
    ids = square[:, 0] * 1000 + square[:, 1]
    purest = max(rare[ids == i].mean() for i in np.unique(ids))
    per = len(where) / len(np.unique(ids))
    print(f"squares of {width:3} µm: {per:5.1f} cells in each, the rare kind fills at most {purest:.0%} of one")
```

What it printed when we ran it:

``` default
spot 2376 µm², cell 79 µm², at most about 30 cells under a spot
squares of 100 µm:  75.0 cells in each, the rare kind fills at most 2% of one
squares of  50 µm:  18.8 cells in each, the rare kind fills at most 8% of one
squares of  10 µm:   1.4 cells in each, the rare kind fills at most 100% of one
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-resolution)

## Two families of methods

**Read the address.** The slide is covered with tiny addresses. RNA sticks to the nearest one, and a sequencer reads both. You can look at almost every gene, but a square may hold no cell, one, or many. [Visium](https://www.10xgenomics.com/platforms/visium) and Slide-seq work this way.

**Take photographs.** You choose a list of genes, and a microscope finds their molecules one by one. You see inside the cell, but only what was on your list. [Xenium](https://www.10xgenomics.com/platforms/xenium) and MERFISH work this way.

Neither is better. If you do not know which genes matter, start wide. If you already know, and the place matters most, go close. Proteins can be photographed too, for example with [COMET](https://lunaphore.com/products/comet/).

How does a photograph name a gene? Each molecule is lit up and washed in several rounds, and each gene has its own pattern of light and dark over those rounds, a barcode in time. With 16 rounds and carefully spaced codes, a few hundred to thousands of genes can be told apart, and a single wrong flash can still be recognised as an error. The limit is crowding: when too many molecules glow in one place, their dots melt together.

## One cell, three records.

A spatial dataset keeps a picture, a table of counts, and the coordinates. The number of the cell ties them together, like a student number on an exam, a photo and a seating plan.

Two coordinate systems cause most of the trouble. The picture counts in pixels, usually from the top left corner with y going down. The biology is in micrometres, often with y going up. A number called pixel size joins them, for example 0.5 micrometres per pixel. Write the unit in the name of the column, `x_um` or `x_px`, and half of the classic mistakes disappear.

> **Mirza: One photo counts from the top of the page, the other map from the bottom. Put them together and everybody stands on their head.**
>
> Before the big analysis, find three people you know in the photo, in the list and on the map. If they agree, go on.

So before any clever analysis, I pick a few cells and follow them by hand through all three. A shifted number gives no error message. It only gives a beautiful wrong map.

In Python, [AnnData](https://anndata.readthedocs.io/) holds the table and [SpatialData](https://spatialdata.scverse.org/) holds everything together.

<img src="figures/linked-en.svg" style="width:62.0%" alt="One cell in the picture, the table and the map" />

``` python
import numpy as np

# Three records of the same cells, joined by the number of the cell
picture = np.zeros((40, 40), int)                 # each pixel holds a cell number, 0 is empty
picture[5:12, 6:14] = 1
picture[20:30, 18:26] = 2
table = {1: {"CD3E": 7, "MS4A1": 0}, 2: {"CD3E": 0, "MS4A1": 9}}
place_um = {1: (4.75, 4.0), 2: (10.75, 12.25)}    # x, y in micrometres
pixel_um = 0.5

for cell in table:
    rows, cols = np.nonzero(picture == cell)
    centre = (float(cols.mean() * pixel_um), float(rows.mean() * pixel_um))
    miss = np.hypot(centre[0] - place_um[cell][0], centre[1] - place_um[cell][1])
    print(f"cell {cell}: {table[cell]}  picture {centre}  table {place_um[cell]}  miss {miss:.2f} µm")

assert set(np.unique(picture)) - {0} == set(table) == set(place_um), "the records do not fit"
```

What it printed when we ran it:

``` default
cell 1: {'CD3E': 7, 'MS4A1': 0}  picture (4.75, 4.0)  table (4.75, 4.0)  miss 0.00 µm
cell 2: {'CD3E': 0, 'MS4A1': 9}  picture (10.75, 12.25)  table (10.75, 12.25)  miss 0.00 µm
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-three-records)

## From picture to cells

Before you can count a cell, someone has to draw its edge. This is called segmentation. A model such as [Cellpose](https://www.cellpose.org/) does the drawing, but people make choices before it and after it. Here are two that quietly change the answer.

## What counts as dark?

Your phone does this too: it looks at the whole photo and decides what is black and what is white. We do the same to a tissue before the model sees it.

> **Mirza: Your phone photographs a white cat in the snow, and the cat turns grey.**
>
> The cat did not change. The phone looked at all that snow. Empty glass is snow.

Now put more empty glass in the picture. The cells did not change, but one row of them looks different. The model gets that row.

So write down which pixels set the scale. Only then can two slides be compared.

A common choice is to map the 1st percentile of the pixels to black and the 99th to white. If half of the picture is empty glass, those percentiles describe glass, not tissue. Compute them on tissue only, or use one fixed scale for all slides of a study. And keep the raw picture. The stretched one is for the eye and for the model, never for measuring how much protein there was.

<img src="figures/scale-en.svg" style="width:62.0%" alt="Blank glass changes how bright the cells look" />

``` python
import numpy as np

rng = np.random.default_rng(0)
tissue = rng.normal(400, 80, 10_000)              # pixels of cells
glass = rng.normal(100, 5, 40_000)                # empty glass around them

def scale(pixels, based_on):
    low, high = np.percentile(based_on, [1, 99])
    return np.clip((pixels - low) / (high - low), 0, 1)

print("tissue only:       ", scale(tissue, tissue).mean().round(2))
print("with a lot of glass:", scale(tissue, np.concatenate([tissue, glass])).mean().round(2))
# The cells did not change. Only the pixels that set the scale did
```

What it printed when we ran it:

``` default
tissue only:        0.51
with a lot of glass: 0.7
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-intensity-scale)

## A cell on the border.

A whole slide is too big for one go, so we cut it into tiles. Each tile looks a little past its edge, or it would see half a cell. But now two tiles see the same cell.

How far should a tile look past its edge? At least as far as the largest cell is wide, and better a little more, because the model also uses what is around a cell. For cells of 20 micrometres and pixels of 0.5, that is 40 pixels at the very least; people often take 60 to 100. A quick check afterwards: draw the density of cells along the slide. A stripe that repeats at the tile size is a seam, not biology.

> **Mirza: You count sheep in two photos, and one sheep stands exactly on the edge.**
>
> Counted twice, or never. My rule: the sheep belongs to the photo with its middle.

We need a rule. Mine is simple: the tile that holds the centre keeps the cell. Other tools join the two outlines into one. Either is fine, if you know which one you used and you check the seams.

<img src="figures/seam-en.svg" style="width:62.0%" alt="A cell on the border between two tiles" />

``` python
# Cells of 20 µm on a strip of 1,000 pixels, cut into tiles of 250. One pixel is 0.5 µm
centres = [60, 130, 245, 252, 330, 495, 505, 610, 748, 760, 880]
half_cell, tile, overlap = 20, 250, 40

def tiles_that_see(centre):
    return [t for t in range(4)
            if centre + half_cell <= (t + 1) * tile + overlap and centre - half_cell >= t * tile - overlap]

seen = [(c, t) for c in centres for t in tiles_that_see(c)]
kept = [(c, t) for c, t in seen if t * tile <= c < (t + 1) * tile]    # the tile with the centre keeps it

print("real cells:", len(centres))
print("seen by all tiles together:", len(seen))
print("after the rule:", len(kept))
assert [c for c, _ in kept] == centres
```

What it printed when we ran it:

``` default
real cells: 11
seen by all tiles together: 17
after the rule: 11
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-tile-borders)

## Before you book the machine

Four questions are cheaper on paper than on a slide:

1.  **How many animals or people?** Ten thousand cells from one mouse are still [one mouse](https://arashabadi.github.io/patoq/en/spatial-python.html#cells-or-animals). Two slices of the same block are not two animals either.
2.  **Which slide goes when?** If all patients run on Monday and all healthy people on Friday, you measured the day.
3.  **Where was the slice cut?** The top and the middle of an organ can look like two different diseases.
4.  **What would change your mind?** Write the comparison and the distance before you see the picture. Pretty pictures are persuasive.

## Your first spatial question in Python

How many B cells are near each T cell? Five cells are enough to see the whole idea. Read it first, and guess the two printed lines.

``` python
import numpy as np

# five cells: where they are (in micrometres) and what they are
where = np.array([[10, 10], [18, 12], [25, 30], [60, 55], [66, 50]])
kind = np.array(["T", "B", "B", "T", "B"])

# the distance from every cell to every other cell
gap = np.linalg.norm(where[:, None] - where[None, :], axis=2)

for reach in (10, 30):
    close = (gap <= reach) & (gap > 0)
    print(reach, "µm:", close[kind == "T"][:, kind == "B"].sum(axis=1))
```

### See what it prints

``` text
10 µm: [1 1]
30 µm: [2 1]
```

Same cells, another distance, another answer. That is why the next page starts with [choosing the distance](https://arashabadi.github.io/patoq/en/spatial-python.html#lab).

With real data you will not write this by hand. [Squidpy](https://squidpy.scverse.org/) builds the neighbours for a million cells. But now you know what to ask it.

``` python
import numpy as np

# five cells: where they are (in micrometres) and what they are
where = np.array([[10, 10], [18, 12], [25, 30], [60, 55], [66, 50]])
kind = np.array(["T", "B", "B", "T", "B"])

# the distance from every cell to every other cell
gap = np.linalg.norm(where[:, None] - where[None, :], axis=2)

for reach in (10, 30):
    close = (gap <= reach) & (gap > 0)
    print(reach, "µm:", close[kind == "T"][:, kind == "B"].sum(axis=1))
```

What it printed when we ran it:

``` default
10 µm: [1 1]
30 µm: [2 1]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb#scrollTo=section-first-python)

## Where this road goes

We are building a full course here, in Python, for biologists. Three pages are ready. The rest will come one by one:

- **Ready.** The map (this page) and [Inside a tissue](https://arashabadi.github.io/patoq/en/spatial-python.html): distance, borders, slices, replicates. Then [Every layer in its place](https://arashabadi.github.io/patoq/en/spatial-omics.html): proteins, sugars, quality, patterns, regions and tools.
- **Next.** One real public dataset, from the file to the figure.
- **Later.** Unmixing spots, whole tissues in 3D, comparing many samples.

You do not have to wait for us. [OSTA](https://lmweber.org/OSTA/) teaches the whole subject in R, and [Single-cell best practices](https://www.sc-best-practices.org/spatial/introduction) has spatial chapters in Python. Both are free.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Look 60 micrometres around each T cell instead of 30.**

  ``` default
  - (10, 30)
  + (10, 60)
  ```

  The second T cell now has two B neighbours, like the first. The difference between them is gone.

  You chose the distance, so you also chose the answer. Say it, and say why.

- **Leave only 100 pixels of glass in the picture.**

  ``` default
  - 40_000)
  + 100)
  ```

  The mean of the tissue is 0.61 instead of 0.70. We did not touch one cell.

  If a slide has more empty glass, its cells look brighter. Check what set the scale before you compare two slides.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/spatial-intro.ipynb) also runs in Jupyter. The files are in [`3-spatial-intro/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/3-spatial-intro/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4.

## Try it yourself

Choose a spatial figure from a paper you like. Find three things: how wide is one measurement, how many animals or people are behind it, and who drew the edges of the cells. Which one was hardest to find?

## Read the source

- [Orchestrating Spatial Transcriptomics Analysis with Bioconductor](https://doi.org/10.1101/2025.11.20.688607)

  Crowell and others. bioRxiv, 2025 (preprint)

  The book OSTA in a paper. Its order helped us plan this section.

- [Best practices for single-cell analysis across modalities](https://doi.org/10.1038/s41576-023-00586-w)

  Heumos and others. Nature Reviews Genetics, 2023

  What experienced people do at each step, and why.

- [Visualization and analysis of gene expression in tissue sections by spatial transcriptomics](https://doi.org/10.1126/science.aaf2403)

  Ståhl and others. Science, 2016

  The paper that put gene counts back on the tissue.

## Where this comes from

We looked at how two open books order the subject: [OSTA](https://lmweber.org/OSTA/) (CC BY 4.0) and [Single-cell best practices](https://www.sc-best-practices.org/) (Apache 2.0). The words, pictures, invented data and code here are our own. The authors of those books did not check or approve this page.


# Two cells stand side by side. Are they talking?

Perhaps. Being close is where the question begins, not where it ends.

## Near is not the same as together.

I drew this row after the [carvings on the Apadana stairs](https://www.livius.org/articles/place/persepolis/persepolis-photos/persepolis-apadana-east-stairs) at Persepolis, an ancient palace complex in Iran. Think of people waiting in line at a coffee shop. Who came together? Drag the light to find a clue.

> **Mirza: Every morning you stand beside the same person at the bus stop. You have never said a word.**
>
> Near is only a chance to talk. Look for the hand, not for the metres.

In my drawing, only one pair is holding hands. Measuring the gaps alone would miss that clue. On the stairs, a courtier takes a visitor by the hand.

> **Mirza: Two people in a lift stand close. That does not make them friends.**
>
> You need a sign: a word, a smile, a hand. For cells that is a signal on one side and a receiver on the other.

Cells are the same. A map of a tissue shows who is near whom. To say that two cells talk, you need more: a signal, a receiver, and an experiment.

Signals travel different distances. Some need the two membranes to touch, as when a T cell reads another cell. Others are small proteins that spread a few cell widths before they are caught. So “near” should follow the signal you have in mind. And finding the gene for a signal in one cell and its receiver in the next is still only a possibility: RNA is not protein, and a protein may never be sent out.

<img src="figures/relief-en.svg" style="width:62.0%" alt="Two men hand in hand beside others who only stand near" />

``` python
# Seven people in a row. Near is a distance; together is something you must see
place = {"a": 0.0, "b": 1.1, "c": 2.0, "d": 3.1, "e": 3.9, "f": 5.0, "g": 5.9}
holding_hands = {("d", "e")}

names = list(place)
near = [(p, q) for p, q in zip(names, names[1:]) if place[q] - place[p] < 1.0]
print("near:    ", near)
print("together:", [pair for pair in near if pair in holding_hands])

# For cells: near, one sends the signal, and the other one can hear it
cells = {1: {"x": 0, "sends": True, "hears": False}, 2: {"x": 12, "sends": False, "hears": True},
         3: {"x": 15, "sends": False, "hears": False}, 4: {"x": 90, "sends": False, "hears": True}}
print("could talk:", [(i, j) for i, p in cells.items() for j, q in cells.items()
                      if i != j and abs(p["x"] - q["x"]) <= 30 and p["sends"] and q["hears"]])
```

What it printed when we ran it:

``` default
near:     [('b', 'c'), ('d', 'e'), ('f', 'g')]
together: [('d', 'e')]
could talk: [(1, 2)]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-near-is-not-contact)

## How far away is a neighbour?

You decide. With a small circle, the cell in the middle is surrounded by its own kind.

> **Mirza: Is my family noisy? Ask in the next room, and then ask three houses away.**
>
> The family is the same, only your circle grew. Choose the circle first, then ask.

Drag the edge of the circle outward. The very same tissue now gives another answer.

> **Mirza: In a town where six of ten people wear a hat, six of your ten neighbours will wear one too. It says nothing about you.**
>
> So mix all the hats at random and count again, many times. Only if you beat that game is there something to tell.

So choose the distance before you look, for a reason from biology. Then try a few other distances and say honestly whether the answer survives.

A number of neighbours means nothing without a comparison. If 60% of all cells are B cells, then 60% of anybody’s neighbours are B cells by luck. So shuffle the labels, keep the positions, and count again, a thousand times. If the real count is higher than in almost all shuffles, the two types meet more often than luck allows. Shuffle inside each region of the tissue, or you only rediscover that a tissue has regions.

<img src="figures/radius-en.svg" style="width:62.0%" alt="Choosing how far a neighbour can be" />

``` python
import numpy as np

rng = np.random.default_rng(7)

# A ball of T cells inside a tissue of B cells
where = rng.uniform(0, 300, (600, 2))
kind = np.where(np.linalg.norm(where - 150, axis=1) < 60, "T", "B")
gap = np.linalg.norm(where[:, None] - where[None, :], axis=2)

def b_share(kind, reach):
    """Among the neighbours of T cells, how many are B cells?"""
    close = (gap <= reach) & (gap > 0)
    around_t = close[kind == "T"]
    return around_t[:, kind == "B"].sum() / around_t.sum()

for reach in (15, 30, 60, 100):
    real = b_share(kind, reach)
    luck = [b_share(rng.permutation(kind), reach) for _ in range(200)]
    lower = np.mean([q <= real for q in luck])
    print(f"{reach:3} µm: {real:.0%} B cells, by luck {np.mean(luck):.0%}, "
          f"shuffles as low as this: {lower:.1%}")
```

What it printed when we ran it:

``` default
 15 µm: 7% B cells, by luck 89%, shuffles as low as this: 0.0%
 30 µm: 23% B cells, by luck 89%, shuffles as low as this: 0.0%
 60 µm: 48% B cells, by luck 89%, shuffles as low as this: 0.0%
100 µm: 68% B cells, by luck 89%, shuffles as low as this: 0.0%
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-lab)

## Where does one cell end?

Every dot is [one RNA molecule](https://www.genome.gov/genetics-glossary/RNA-Ribonucleic-Acid). The computer draws a wall between the cells and says which dot belongs to whom.

> **Mirza: Move the garden fence half a metre, and suddenly you own the neighbour’s cherry tree.**
>
> You planted nothing. If a T cell suddenly has the fruit of a B cell, look at the fence.

Move the wall a little. The left cell now seems to use a gene that it never used. Nothing in the tissue has changed.

Drawing these walls is called segmentation. When a cell shows two identities at once, check the wall before you announce a new kind of cell.

Here is a test you can do on any dataset. List pairs of genes that should never share a cell, for example CD3E of T cells and MS4A1 of B cells. Count how many cells show both. In well separated single-cell data that share is small. If your spatial data shows many more, the walls are leaking. You can shrink the outlines a little and see whether the strange cells disappear.

<img src="figures/border-en.svg" style="width:62.0%" alt="Moving the wall between two cells" />

``` python
# Each dot is one RNA molecule: its place on a line and its gene
dots = [(2, "CD3E"), (5, "CD3E"), (8, "CD3E"), (11, "CD3E"),
        (13, "MS4A1"), (16, "MS4A1"), (19, "MS4A1"), (22, "MS4A1")]

def count(wall):
    cells = {"left": {}, "right": {}}
    for x, gene in dots:
        cell = cells["left" if x < wall else "right"]
        cell[gene] = cell.get(gene, 0) + 1
    return cells

for wall in (12, 17):
    cells = count(wall)
    double = [name for name, genes in cells.items() if {"CD3E", "MS4A1"} <= set(genes)]
    print(f"wall at {wall}: {cells}  two identities at once: {double or 'nobody'}")
```

What it printed when we ran it:

``` default
wall at 12: {'left': {'CD3E': 4}, 'right': {'MS4A1': 4}}  two identities at once: nobody
wall at 17: {'left': {'CD3E': 4, 'MS4A1': 2}, 'right': {'MS4A1': 2}}  two identities at once: ['left']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-spatial-foundation-labs)

## A slice has a top and a bottom.

Seen from above, these two cells touch.

> **Mirza: In the holiday photo you hold the tower between two fingers.**
>
> The photo is flat, the tower was far behind you. A slice of tissue plays the same trick.

Drag to look from the side. One is near the top of the slice and the other near the bottom. A flat picture hides the depth.

A slice is typically 5 to 10 micrometres thick, about as thick as a small cell is wide. So most cells you see are cut, and some of their molecules went to the next slice. Two cells can overlap in the picture without touching. Thicker slices and microscopes that focus at several depths help. For thin slices, say “close in the picture”, and do not say “in contact”.

<img src="figures/depth-en.svg" style="width:62.0%" alt="Two cells seen from above and from the side" />

``` python
import math

# Two cells in a slice: x, y and depth of the centre, and the radius, all in micrometres
a = (10, 10, 2, 4)
b = (15, 10, 12, 4)

flat = math.dist(a[:2], b[:2])
real = math.dist(a[:3], b[:3])
touch = a[3] + b[3]

print(f"from above: {flat:.1f} µm apart ->", "they touch" if flat <= touch else "apart")
print(f"in depth:  {real:.1f} µm apart ->", "they touch" if real <= touch else "apart")
```

What it printed when we ran it:

``` default
from above: 5.0 µm apart -> they touch
in depth:  11.2 µm apart -> apart
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-flat-pictures)

## One spot, many cells.

Some methods do not measure single cells. They measure a spot that covers several cells and give one answer for all of them. Drag the spot.

> **Mirza: Taste a soup and guess what is in it. If you never heard of saffron, you will say: turmeric.**
>
> The guess sounds sure and is wrong, because the right answer was not on your list. Unmixing spots works like this.

The colour below is the mix that the machine reports. Two very different neighbourhoods can give nearly the same colour.

Can the mix be taken apart again? Partly. If you know from single-cell data what each pure type looks like, a program searches for the shares that together give the measured spot. That is called deconvolution. It fails quietly when a type is missing from your reference, because its signal is then handed to the most similar type. So always check one share against a marker that you can see in the picture.

<img src="figures/spot-en.svg" style="width:62.0%" alt="One measuring spot covering several cells" />

``` python
import numpy as np

# What each pure kind looks like (columns), for five genes (rows)
pure = np.array([[9, 1, 0],
                 [8, 0, 1],
                 [1, 9, 1],
                 [0, 8, 2],
                 [1, 1, 9]], float)
share = np.array([0.6, 0.3, 0.1])
spot = pure @ share                                  # the machine sees only this mix

def unmix(pure, spot, rounds=5000):
    """Shares that are never negative and rebuild the spot (multiplicative updates)."""
    w = np.ones(pure.shape[1])
    for _ in range(rounds):
        w *= (pure.T @ spot) / (pure.T @ (pure @ w) + 1e-12)
    return w / w.sum(), np.abs(pure @ w - spot).max()

shares, miss = unmix(pure, spot)
print("all kinds known:   ", shares.round(2), "largest miss", round(miss, 2))
shares, miss = unmix(pure[:, :2], spot)
print("third kind missing:", shares.round(2), "largest miss", round(miss, 2))
```

What it printed when we ran it:

``` default
all kinds known:    [0.6 0.3 0.1] largest miss 0.0
third kind missing: [0.65 0.35] largest miss 0.87
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-mixed-spots)

## Lay one slice over another.

Often one slice shows RNA and the next one shows proteins. To compare them, they must lie exactly on top of each other.

> **Mirza: You put the plastic film on the phone. A tiny shift, and the hole is no longer over the camera.**
>
> Ten micrometres are one cell. That is a big hole on the wrong eye.

Drag until the rings fall on the dots. A miss of ten micrometres is about one cell, enough to give a signal to the wrong neighbour.

Laying slices over each other is called registration. First turn and shift the whole slice, then, if needed, stretch it gently, because tissue shrinks and folds. More freedom always gives a prettier match, so do not judge it with the same points you used for the fit. Keep a few landmarks aside, such as the corner of a vessel, and report how far apart they are after the fit, in micrometres.

<img src="figures/align-en.svg" style="width:62.0%" alt="Laying one tissue slice over another" />

``` python
import numpy as np

rng = np.random.default_rng(0)
first = rng.uniform(0, 100, (12, 2))                 # landmarks in the first slice
angle = np.radians(20)
turn = np.array([[np.cos(angle), -np.sin(angle)], [np.sin(angle), np.cos(angle)]])
second = first @ turn.T + [30, -10] + rng.normal(0, 0.5, first.shape)

def fit(a, b):
    """The best turn and shift from a to b (Kabsch)."""
    ca, cb = a.mean(axis=0), b.mean(axis=0)
    u, _, vt = np.linalg.svd((a - ca).T @ (b - cb))
    flip = np.diag([1, np.sign(np.linalg.det(vt.T @ u.T))])
    r = vt.T @ flip @ u.T
    return r, cb - r @ ca

use, keep = slice(0, 8), slice(8, 12)                # four landmarks stay aside for the check
r, shift = fit(first[use], second[use])
miss = np.linalg.norm(first @ r.T + shift - second, axis=1)
print("before:", np.linalg.norm(first - second, axis=1).mean().round(1), "µm")
print("turn:", np.degrees(np.arctan2(r[1, 0], r[0, 0])).round(1), "degrees")
print("after, landmarks used:      ", miss[use].mean().round(2), "µm")
print("after, landmarks kept aside:", miss[keep].mean().round(2), "µm")
```

What it printed when we ran it:

``` default
before: 19.5 µm
turn: 20.2 degrees
after, landmarks used:       0.38 µm
after, landmarks kept aside: 0.75 µm
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-line-up-two-slices)

## More cells, or more animals?

Three mice in the upper row, twelve in the lower one. The bar shows how unsure we still are. Shorter is better.

> **Mirza: Ask one person a thousand times which tea is best. You now have one opinion, very exactly.**
>
> To know what the town drinks, ask more people, not more often.

Measure ten thousand cells from every mouse. After a while the bar stops shrinking, because [three mice are still only three mice](https://doi.org/10.1038/s41467-021-25960-2).

Cells of one mouse are alike because they share a mouse. The spread has two parts: between mice, and inside a mouse. More cells shrink only the second part. With 3 mice, a spread between mice of 2 and inside them of 8, the uncertainty is the square root of 2² ÷ 3 + 8² ÷ (all cells). With 100 cells per mouse it is 1.24. With 10,000 it is 1.16. With 12 mice and only 100 cells each it is 0.62.

> **Mirza: Ask one family a hundred questions. You know that family very well, and still nothing about the city.**
>
> To know the city, ring at more doors. For us the doors are mice and people, not cells.

<img src="figures/animals-en.svg" style="width:62.0%" alt="More cells or more animals" />

**More cells, or more animals?**

``` math
SE = \sqrt{\frac{B^2}{m} + \frac{W^2}{m \times c}}
```

Two kinds of luck under one root: which mice you got, and which cells you got from them.

- $`B`$: How much the mice differ from each other. B for between.
- $`m`$: The number of mice.
- $`\frac{B^2}{m}`$: The luck of the mice. Only more mice make it smaller. Cells do not appear here at all!
- $`W`$: How much the cells of one mouse differ. W for within.
- $`c`$: The cells you measured in each mouse.
- $`\frac{W^2}{m \times c}`$: The luck of the cells, shared by all cells together. With thousands of cells it is nearly zero.
- $`SE`$: How far the mean of your group may be off.

``` python
import math

def unsure(mice, cells_per_mouse, between=2, inside=8):
    return math.sqrt(between**2 / mice + inside**2 / (mice * cells_per_mouse))

for mice in (3, 12):
    for cells in (10, 100, 10_000):
        print(f"{mice:2} mice, {cells:6,} cells from each: ± {unsure(mice, cells):.2f}")
# Ten thousand cells from three mice are worse than ten cells from twelve
```

What it printed when we ran it:

``` default
 3 mice,     10 cells from each: ± 1.86
 3 mice,    100 cells from each: ± 1.24
 3 mice, 10,000 cells from each: ± 1.16
12 mice,     10 cells from each: ± 0.93
12 mice,    100 cells from each: ± 0.62
12 mice, 10,000 cells from each: ± 0.58
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-cells-or-animals)

## The average looked fine.

A model predicts genes from a picture of the tissue. Its average score is 0.85. Good enough?

> **Mirza: My head is in the oven, my feet are in the fridge. On average I feel fine.**
>
> Open the average and look for the coldest foot. Perhaps it is your gene.

Open the average and look at each gene. One of them failed completely. If that gene is the one you need, the model is useless to you.

Compare with the lazy guess too. Many genes simply follow how many cells are in a place, and a crowded place looks dark in the picture. A model can score well by counting nuclei and knowing no biology. So report the score of every gene, name the simple rival, and test on patients and hospitals the model has never seen, because staining differs from one laboratory to the next.

<img src="figures/average-en.svg" style="width:62.0%" alt="A good average hiding one failure" />

``` python
import numpy as np

rng = np.random.default_rng(1)
places = 400
crowd = rng.gamma(5, 1, places)                      # how many cells are in each place
genes = {f"gene_{i}": crowd + rng.normal(0, 0.8, places) for i in range(1, 8)}
genes["the_one_you_need"] = rng.normal(5, 1, places)      # does not follow the crowd

truth = np.array(list(genes.values()))
model = np.array([crowd + rng.normal(0, 0.5, places) for _ in genes])  # it only learned the crowd

scores = [np.corrcoef(m, t)[0, 1] for m, t in zip(model, truth)]
lazy = [np.corrcoef(crowd, t)[0, 1] for t in truth]       # counting nuclei, nothing else
print(f"average score {np.mean(scores):.2f}, lazy guess {np.mean(lazy):.2f}")
for name, s in zip(genes, scores):
    print(f"  {name:17} {s:5.2f}", "<- failed" if s < 0.3 else "")
```

What it printed when we ran it:

``` default
average score 0.78, lazy guess 0.80
  gene_1             0.90
  gene_2             0.90
  gene_3             0.91
  gene_4             0.91
  gene_5             0.92
  gene_6             0.90
  gene_7             0.91
  the_one_you_need  -0.11 < failed
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb#scrollTo=section-a-good-average)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Let the mice be almost the same: a spread of 0.2 between them.**

  ``` default
  - between=2, inside=8
  + between=0.2, inside=8
  ```

  Now more cells do help: from 1.47 with 10 cells to 0.12 with 10,000. Before, three mice stopped at 1.16.

  What limits you decides what to buy. Find the largest spread first, then spend your money there.

- **Move the wall to the left instead of the right.**

  ``` default
  - (12, 17)
  + (12, 9)
  ```

  Now the right cell has two identities. One molecule in the wrong cell was enough.

  A strange new cell type may be a wall in the wrong place. Look at the picture before you give it a name.

- **Add many more easy genes to the test.**

  ``` default
  - for i in range(1, 8)}
  + for i in range(1, 40)}
  ```

  The average rises from 0.78 to 0.89. The gene you need fails exactly as before, and the lazy guess is still a little better.

  An average can be improved without improving anything. Ask for the score of the thing you care about.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/spatial-python.ipynb) also runs in Jupyter. The files are in [`4-spatial-python/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/4-spatial-python/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4.

## Try it yourself

Take a small public spatial dataset. Draw the cells. Choose a distance, count the neighbours of one cell type, and write the number down.

Then double the distance and count again. Tell a friend both numbers, not only the nicer one.

## Read the source

- [Visualization and analysis of gene expression in tissue sections by spatial transcriptomics](https://doi.org/10.1126/science.aaf2403)

  Ståhl and others. Science, 2016

  The paper that put gene counts back on the tissue.

- [Exploring tissue architecture using spatial transcriptomics](https://doi.org/10.1038/s41586-021-03634-9)

  Rao and others. Nature, 2021

  A readable overview of the methods and their limits.

- [Museum of spatial transcriptomics](https://doi.org/10.1038/s41592-022-01409-2)

  Moses, Pachter. Nature Methods, 2022

  The history of the field, with a large collection of examples.

- [Squidpy: a scalable framework for spatial omics analysis](https://doi.org/10.1038/s41592-021-01358-2)

  Palla and others. Nature Methods, 2022

  The Python tool for neighbours, distances and images.

- [SpatialData: an open and universal data framework for spatial omics](https://doi.org/10.1038/s41592-024-02212-x)

  Marconato and others. Nature Methods, 2024

  How to keep images, cells and coordinates together.

- [High resolution mapping of the tumor microenvironment using integrated single-cell, spatial and in situ analysis](https://doi.org/10.1038/s41467-023-43458-x)

  Janesick and others. Nature Communications, 2023

  Several methods on one breast tumour. A good dataset for practice.

- [Confronting false discoveries in single-cell differential expression](https://doi.org/10.1038/s41467-021-25960-2)

  Squair and others. Nature Communications, 2021

  Why cells cannot stand in for animals or patients.

### Multimodal Spatial Biology by DigitalSreeni

سه جور عکس از همون برش‌های بافت: رنگ‌آمیزی معمولی (H&E)، پروتئین با کامت (COMET) و آران‌ای با زنیوم (Xenium). ویدیوها قدم‌به‌قدم نشون می‌دن چطور عکس‌ها رو روی هم بندازی، سلول‌ها رو جدا کنی و سیگنال‌ها رو با هم مقایسه کنی.

Three kinds of pictures of the same tissue slices: ordinary H&E staining, proteins with COMET, and RNA with Xenium. Step by step, the videos line the pictures up, separate the cells and compare the signals.

- [YouTube playlist](https://www.youtube.com/playlist?list=PLH_6wD9oP3kc)
- [Companion code and notebooks](https://github.com/bnsreenu/Multimodal-Spatial-Biology)

### More about neighbours, for later

**Say what you count.** Pairs of cells, the mix around one cell, the nearest cell, or the distance to an airway? They are different questions. The distance to the middle of an airway is not the distance to its wall.

**A fixed distance or a fixed number?** With a fixed distance, crowded places give more neighbours. With the nearest six, a lonely cell gets neighbours that are far away. Look at both on the tissue before you choose.

**Shuffling needs a reason.** A common test shuffles the names of the cells and asks if the pattern was luck. But if some cells can only live in one part of the tissue, shuffling them everywhere is an unfair comparison. Decide where they may move from the biology, not from the p value.

**Compare samples, not cells.** First get one number for each animal or person. Then compare those numbers.


# A tissue has many maps. Which one do you need?

RNA, proteins, sugars and fats, open DNA: today all of them can be measured in their places. This page walks the road from the picture to the answer. Its order follows the free book [OSTA](https://bioconductor.org/books/release/OSTA/). If the subject is new to you, begin with [who sits where](https://arashabadi.github.io/patoq/en/spatial-intro.html).

## Which map answers which question?

A city has a street map, a map of the underground and a map of the rents. None is the true one. You take the one that fits your question, and it is the same with a tissue.

| Layer and method | Good for | Its price |
|----|----|----|
| RNA, read by a sequencer `Visium`, `Visium HD`, `Slide-seq`, `Stereo-seq` | Nearly every gene, when you do not know what to look for | A spot or square is not a cell |
| RNA, seen by a microscope `Xenium`, `CosMx`, `MERSCOPE` | Single molecules inside cells | Only the genes on your list |
| Proteins, with light `COMET`, `PhenoCycler` (CODEX), `CyCIF` | Who a cell is and what it does | Every antibody must be tested |
| Proteins, with metals `IMC`, `MIBI` | About 40 at once, without glow | Small areas, slowly |
| Proteins, weighed [`Deep Visual Proteomics`](https://doi.org/10.1038/s41587-022-01302-5), [`openDVP`](https://doi.org/10.1038/s41592-026-03262-z) | Thousands of proteins without antibodies | Cut out cell by cell |
| Metabolites and fats `MALDI`, `DESI` | What the tissue burns and builds | A weight is not yet a name |
| Open DNA [`spatial-ATAC-seq`](https://doi.org/10.1038/s41586-022-05094-1) | Which switches are open, and where | Very few pieces in each square |
| Two layers on one slice [`spatial CITE-seq`](https://doi.org/10.1038/s41587-023-01676-0), `DBiT-seq` | How RNA and protein agree | Each layer is a little weaker |

Three words decide: how many things (plex), how small (resolution), how many of the real molecules are found (sensitivity). No machine wins in all three, and the brochures talk about the one where they win. [A comparison on the same tumours](https://doi.org/10.1038/s41467-025-63414-1) is worth more than three brochures.

## A word made of light.

How does a microscope tell a thousand genes apart when it knows only a few colours? Like a lighthouse: not by its colour, but by its rhythm. The slide is photographed many times, and in each round every molecule is either on or off.

> **Mirza: On a bad phone line you say “B as in Berlin”. One crackle, and the other still understands.**
>
> The words of the genes are long for the same reason. And “blank” is the name nobody has.

The words are chosen far apart, so that one wrong light still leads to the right gene. In our small book each two words differ in four rounds. One mistake is repaired. Two mistakes and nobody knows, so the dot is thrown away.

Some words belong to no gene at all. If they are “found”, you are counting your own mistakes, and that is wonderful: now you know how many there are. [Negative probes](https://bioconductor.org/books/release/OSTA/pages/img-introduction.html) do the same for sticking. A gene that is not clearly above these controls was not measured, whatever the table says.

<img src="figures/tissue-code-en.svg" style="width:62.0%" alt="Five dots over eight rounds of light" />

``` python
# On (1) or off (0) in each of eight rounds of photographs
book = {"CD3E": "11110000", "MS4A1": "11001100", "LYZ": "10101010", "blank": "00111100"}
dots = ["11110000", "11010000", "10101011", "11000000", "00111100"]


def differences(a, b):
    return sum(x != y for x, y in zip(a, b))


def read(dot):
    best = min(book, key=lambda gene: differences(dot, book[gene]))
    # The words differ in four rounds, so one mistake still leads home, and two do not
    return best if differences(dot, book[best]) <= 1 else "thrown away"


words = list(book.values())
assert all(differences(a, b) >= 4 for a in words for b in words if a != b)
for dot in dots:
    print(dot, "->", read(dot))
```

What it printed when we ran it:

``` default
11110000 -> CD3E
11010000 -> CD3E
10101011 -> LYZ
11000000 -> thrown away
00111100 -> blank
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-a-code-of-light)

## Forty proteins, one slice.

A protein is found by an antibody that carries a colour. But a camera separates only a few colours at a time. So machines such as [COMET](https://doi.org/10.1038/s41598-023-43435-w) work in turns: stain two proteins, take a photo, wash the antibodies off, stain the next two. Twenty turns make forty proteins, all on the same cells.

Tissue also glows by itself, above all red blood cells, collagen and old, fatty cells. In the raw photo a red blood cell looks as if it had CD3.

> **Mirza: A white shirt at a party with blue lamps looks blue. First look at it in the empty room.**
>
> The photo before the antibody is the empty room. Subtract the lamps, not the shirt.

That is why the first photo is taken without any antibody. Scale it to the exposure time and take it away. Pull further, and you remove too much: dark holes appear, and holes are as wrong as glow.

Then look with your own eyes, protein by protein. Is the colour where biology expects it, CD3 on the skin of the cell and FOXP3 in the nucleus? Did the last photo of the round before really become dark? Did the tissue move or fold? A stain that fails gives no error. It gives a picture. How the tissue was prepared matters as much as the machine: [a test of 24 recipes with 27 markers](https://doi.org/10.1038/s41592-026-03317-1) found clear winners, so use one recipe for all samples of a study. The [workflow for such images](https://doi.org/10.1038/s41596-023-00881-0) and [MCMICRO](https://doi.org/10.1038/s41592-021-01308-y) show every step.

<img src="figures/tissue-glow-en.svg" style="width:62.0%" alt="Taking the glow of the tissue away" />

**Taking the glow of the tissue away**

``` math
S = R - \frac{t_2}{t_1} \times A
```

The photo with the antibody, minus the photo before it, stretched to the same time.

- $`R`$: What the camera saw with the antibody. R for raw.
- $`A`$: The same pixel in the photo before. The tissue glowed all alone!
- $`t_1`$: How long the first photo took.
- $`t_2`$: How long the second one took. Longer collects more light.
- $`\frac{t_2}{t_1}`$: How many times longer? Stretch the glow by this much.
- $`S`$: The signal that belongs to the antibody.

``` python
import numpy as np

cells = ["fibroblast", "T cell", "red blood cell", "T cell"]
before = np.array([10, 12, 90, 11])
after = np.array([24, 124, 184, 322])
time_before, time_after = 100, 200

# Twice the time gives twice the glow, so scale it before you take it away
glow = before * time_after / time_before
signal = after - glow
limit = 50

assert signal.min() >= 0
print("without the first photo:", [c for c, v in zip(cells, after) if v > limit])
print("with it:", [c for c, v in zip(cells, signal) if v > limit])
```

What it printed when we ran it:

``` default
without the first photo: ['T cell', 'red blood cell', 'T cell']
with it: ['T cell', 'T cell']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-forty-proteins)

## Two cells in a hug.

Everything that follows depends on one drawing: where does each cell end? This is [segmentation](https://arashabadi.github.io/patoq/en/spatial-intro.html#picture-to-cells). When cells stand apart, it is easy. Whatever is connected is one cell.

> **Mirza: Two people under one blanket: from the door it is one large sleeper. Count the noses.**
>
> The tops of the hills are the noses. Where there is no nose to see, no program can count well.

But in a lymph node they lie cheek to cheek. Then an old trick helps: ask each pixel how far it is from the dark. Cells become hills, and two tops mean two cells.

Push them closer and even the hills melt. Here models that have seen a million cells are better: [Cellpose](https://doi.org/10.1038/s41592-020-01018-x) and its newer form [Cellpose-SAM](https://doi.org/10.1101/2025.04.28.651001), [CellSAM](https://doi.org/10.1038/s41592-025-02879-w), or [Mesmer](https://doi.org/10.1038/s41587-021-01094-0), which was trained on tissue. If you have only nuclei, the machine draws a wider ring around each. In one common system this ring was 15 micrometres and is [now 5](https://bioconductor.org/books/release/OSTA/pages/img-segmentation.html). The same slide, two versions, two results!

With RNA there is one more witness: the molecules themselves. [Baysor](https://doi.org/10.1038/s41587-021-01044-w) and [Proseg](https://doi.org/10.1038/s41592-025-02697-0) move the wall until it explains the molecules best. Whatever you use, draw fifty cells by hand and compare. The overlap (IoU) says how well two drawings agree.

<img src="figures/tissue-hills-en.svg" style="width:62.0%" alt="Two touching cells and the hills inside them" />

**How well two drawings of a cell agree**

``` math
J = \frac{c}{a + b - c}
```

What both drawings share, divided by all that they cover together.

- $`a`$: Pixels in the drawing of the program.
- $`b`$: Pixels in your drawing by hand.
- $`c`$: Pixels that lie in both.
- $`a + b - c`$: All pixels together. The shared ones were counted twice, so take them away once.
- $`J`$: 1 means the same drawing, 0 means they never met. People call it IoU.

``` python
import numpy as np
from scipy import ndimage

y, x = np.mgrid[0:60, 0:90]
left = (x - 32) ** 2 + (y - 30) ** 2 < 15**2
right = ((x - 58) ** 2 + (y - 30) ** 2 < 15**2) & ~left
tissue = left | right

_, simple = ndimage.label(tissue)

# The middle of a cell is far from the dark. Two hills mean two cells
depth = ndimage.distance_transform_edt(tissue)
tops = (depth == ndimage.maximum_filter(depth, size=15)) & (depth > 8)
seeds, found = ndimage.label(tops)
nearest = ndimage.distance_transform_edt(seeds == 0, return_distances=False, return_indices=True)
cells = np.where(tissue, seeds[tuple(nearest)], 0)


def overlap(drawn, true):
    return (drawn & true).sum() / (drawn | true).sum()


assert found == 2
print("connected pixels:", simple, "cell")
print("hills:", found, "cells")
print("overlap with the truth:", [round(float(overlap(cells == k, t)), 2) for k, t in ((1, left), (2, right))])
```

What it printed when we ran it:

``` default
connected pixels: 1 cell
hills: 2 cells
overlap with the truth: [0.98, 0.98]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-draw-the-cell)

## When the walls leak.

No drawing is perfect, and a slice has cells above and below each other. So some molecules of a B cell are counted for the T cell next door.

> **Mirza: The neighbour plays the trumpet. Someone listens at your door and writes: “owns a trumpet”.**
>
> Ask who lives next door before you believe a strange sound in a quiet flat.

How bad can that be? Let only 5% of the molecules lie in the wrong cell. With ten molecules of a gene in each cell, four of ten T cells now show a gene of B cells. No new cell type was born.

It gets worse: T cells beside a tumour now “switch on” tumour genes. Compare T cells near and far from the tumour, and you find a hundred genes that are only the neighbours. [Mitchel and colleagues](https://doi.org/10.1038/s41588-025-02497-4) show this on real data.

First measure the leak: how many cells carry two genes that never live together? Then try the nuclei only, where walls matter less. Programs such as [SPLIT](https://doi.org/10.1038/s41592-026-03089-8), cellAdmix and [ResolVI](https://doi.org/10.1038/s41592-026-03212-9) take the foreign part away, mostly with the help of single-cell data. A result that survives both ways is a result.

<img src="figures/tissue-leak-en.svg" style="width:62.0%" alt="T cells beside leaking B cells" />

``` python
import numpy as np

rng = np.random.default_rng(0)
cells, molecules = 2000, 10


def both(leak):
    own = rng.poisson(molecules * (1 - leak), cells)
    foreign = rng.poisson(molecules * leak, cells)
    return np.mean((own > 0) & (foreign > 0))


assert both(0) == 0
for leak in (0.01, 0.05, 0.2):
    print(f"{leak:.0%} of the molecules in the wrong cell: {both(leak):.0%} of the T cells look like B cells too")
```

What it printed when we ran it:

``` default
1% of the molecules in the wrong cell: 9% of the T cells look like B cells too
5% of the molecules in the wrong cell: 41% of the T cells look like B cells too
20% of the molecules in the wrong cell: 86% of the T cells look like B cells too
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-when-walls-leak)

## Strange, or only from another street?

With [single cells](https://arashabadi.github.io/patoq/en/single-cell.html#who-stays) we threw out those with very few molecules. In a tissue that is dangerous, because quiet places can be healthy. In the brain, white matter has few cell bodies and few molecules. One limit for the whole slide deletes it, and leaves a neat hole in your map.

> **Mirza: At a library whispering is normal, at a football match it is a sign of illness.**
>
> Judge a spot by its own street. A quiet spot in a loud street deserves a visit.

So compare each spot with its neighbours. Strange means: different from its own street. [SpotSweeper](https://doi.org/10.1038/s41592-025-02713-3) does this in R and Python. Draw what you remove on the tissue. Lost spots that form a shape are anatomy, or a scratch, a bubble, a fold. Your eye can tell which.

Images have questions of their own: how large is each cell, how many molecules for its size, how near is it to the edge of a photo? [OSTA has a chapter on it](https://bioconductor.org/books/release/OSTA/pages/img-quality-control.html), and [a study of many Xenium datasets](https://doi.org/10.1038/s41592-025-02617-2) says which steps matter.

<img src="figures/tissue-limit-en.svg" style="width:62.0%" alt="One limit for the whole slide, or the neighbours" />

``` python
import numpy as np
from scipy import ndimage

rng = np.random.default_rng(0)
# Counts in 10 x 10 spots of a brain. White matter has few cell bodies, so it is quiet by nature
counts = np.where(np.arange(10) < 6, 1000, 300) + rng.normal(0, 15, (10, 10))
counts[4, 2] = 300

one_limit = counts < 500

around = np.ones((3, 3)); around[1, 1] = 0
usual = ndimage.generic_filter(counts, np.median, footprint=around, mode="nearest")
own_street = counts < usual / 2

assert own_street[4, 2]
print("one limit for all:", one_limit.sum(), "spots thrown away")
print("compared with the neighbours:", own_street.sum(), "spot thrown away")
```

What it printed when we ran it:

``` default
one limit for all: 41 spots thrown away
compared with the neighbours: 1 spot thrown away
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-quality-on-the-map)

## Is there a pattern, or do I only see one?

We see faces in clouds. So a pattern needs a number. The oldest one is from Moran: does a spot stand on the same side of the mean as its neighbours? If nearly always, the number comes close to 1.

> **Mirza: In a street where all fences are green, you guess the colour of the next fence. That is a pattern.**
>
> If the neighbour tells you nothing, there is none. If he tells you the opposite, that is one too!

Now the same numbers, mixed. The mean is the same, and every test without a map gives the same answer as before. Only Moran’s number falls to about 0. That is why there are two lists of interesting genes: those that vary at all, and those that vary with the place (spatially variable genes).

And a chessboard gives -1: every neighbour is the opposite. The number also depends on whom you call a neighbour, so write it down. Many of the genes you find will only repeat where the cell types live. To learn more, ask inside one cell type or one region. `nnSVG` and `Voyager` do this in R, `Squidpy` in Python.

<img src="figures/tissue-moran-en.svg" style="width:62.0%" alt="The same numbers in order, mixed, and as a chessboard" />

**Moran’s question to the neighbours**

``` math
I = \frac{n}{p} \times \frac{C}{V}
```

Are neighbours on the same side of the mean? And how strongly, compared with how much the numbers vary at all?

- $`C`$: For each pair of neighbours: the distance of one from the mean times that of the other. All added. Same side gives plus.
- $`p`$: How many pairs of neighbours there are, each counted from both sides.
- $`V`$: How much the numbers vary: all distances from the mean, squared and added.
- $`n`$: How many spots.
- $`I`$: Near 1: alike. Near 0: no pattern. Below 0: opposites.

``` python
import numpy as np

rng = np.random.default_rng(0)
row, column = np.mgrid[0:10, 0:10]
maps = {"gradient": column.astype(float),
        "shuffled": rng.permutation(column.ravel()).reshape(10, 10).astype(float),
        "chessboard": ((row + column) % 2).astype(float)}


def moran(z):
    away = z - z.mean()
    together = 2 * ((away[:, 1:] * away[:, :-1]).sum() + (away[1:] * away[:-1]).sum())
    pairs = 2 * (away[:, 1:].size + away[1:].size)
    return z.size / pairs * together / (away**2).sum()


assert moran(maps["gradient"]) > moran(maps["shuffled"]) > moran(maps["chessboard"])
for name, z in maps.items():
    print(f"{name}: Moran's I = {moran(z):+.2f}, mean {z.mean():.1f}")
```

What it printed when we ran it:

``` default
gradient: Moran's I = +0.89, mean 4.5
shuffled: Moran's I = +0.09, mean 4.5
chessboard: Moran's I = -1.00, mean 0.5
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-near-things-are-alike)

## From the cell to the street.

Here are two regions. Both have both kinds of cells, only in another mix. Colour each cell by its own kind, and the border is hard to see.

> **Mirza: One person with a surfboard says little. Ten in a row? You are near the beach.**
>
> Ask too many, up to the next town, and the beach is gone again.

Now ask ten neighbours too. The border appears, because one cell knows only its kind, but the street knows the city. This one idea stands behind most methods for tissue domains and niches: [BANKSY](https://doi.org/10.1038/s41588-024-01664-3), BayesSpace, [CellCharter](https://doi.org/10.1038/s41588-023-01588-4), and [UTAG](https://doi.org/10.1038/s41592-022-01657-2) for pictures of proteins.

More neighbours give a smoother map, and they swallow small things. A thin layer or a lone group of ten cells disappears into its surroundings. There is no best number and no best method for all tissues. Try two sizes, look which regions stay, and give each a name only after you have seen it on the H&E picture.

<img src="figures/tissue-street-en.svg" style="width:62.0%" alt="Two regions found by asking the neighbours" />

``` python
import numpy as np
from scipy.spatial import cKDTree

rng = np.random.default_rng(0)
place = rng.uniform(0, 1000, (2000, 2))
follicle = place[:, 0] < 500
# Both regions have both kinds of cells. Only the mix is different
b_cell = rng.random(2000) < np.where(follicle, 0.75, 0.25)

tree = cKDTree(place)


def right(neighbours):
    _, who = tree.query(place, k=neighbours)
    share = b_cell[who].reshape(2000, -1).mean(axis=1)
    return np.mean((share > 0.5) == follicle)


assert right(31) > right(1)
for neighbours in (1, 11, 31):
    print(f"{neighbours - 1:>2} neighbours: {right(neighbours):.0%} of the cells in the right region")
```

What it printed when we ran it:

``` default
 0 neighbours: 75% of the cells in the right region
10 neighbours: 95% of the cells in the right region
30 neighbours: 98% of the cells in the right region
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-streets-and-cities)

## Sugars and fats have no barcode.

A metabolite cannot be sequenced, and there is hardly an antibody for it. So it is weighed. In MALDI imaging a thin layer of helper crystals covers the slice. A laser walks over it, spot by spot, lifts molecules out, and a very fine balance weighs them. Each pixel becomes a list of weights.

> **Mirza: Your suitcase weighs 23.0 kilos. Books or cheese? The balance has no opinion.**
>
> A finer balance throws out some guesses. For twins with the same weight you must open the case.

A weight is not yet a name. With a coarse balance, a sugar and an asthma drug are the same. With a fine one the drug drops out. How far off you may be is given in parts per million, ppm.

And glucose and fructose stay together for ever, because they are built of the same atoms. So a paper should write “a hexose” and not “glucose”, unless a second experiment took the molecule apart. [METASPACE](https://doi.org/10.1038/nmeth.4072) looks up the weights and tests with impossible molecules how often it would be wrong.

Three more habits of this layer. Metabolites change within seconds, so freeze the tissue at once. A weak spot may only mean that something else took the charge. And a pixel is often larger than a cell. For proteins there is a lovely trick: [let the tissue itself swell](https://doi.org/10.1038/s41586-025-09734-0) before the laser comes, and the same pixel covers 1 to 5 micrometres. In R, [Cardinal](https://doi.org/10.1038/s41592-023-02070-z) reads such data. The next steps, from normalization to regions, you know already.

<img src="figures/tissue-mass-en.svg" style="width:62.0%" alt="A balance that gets finer" />

**How far off is the balance?**

``` math
E = \frac{m - t}{t} \times 10^{6}
```

The mistake, compared with the weight itself, counted in millionths.

- $`m`$: The weight that the machine measured.
- $`t`$: The weight that the molecule should have. t for true.
- $`m - t`$: How far off we are.
- $`10^{6}`$: One million. Otherwise the number would be too small to read.
- $`E`$: The mistake in ppm. Close to zero is good.

``` python
atom = {"C": 12.0, "H": 1.00782503, "N": 14.00307400, "O": 15.99491462}
proton = 1.00727647
known = {"glucose": {"C": 6, "H": 12, "O": 6},
         "fructose": {"C": 6, "H": 12, "O": 6},
         "theophylline": {"C": 7, "H": 8, "N": 4, "O": 2}}
measured = 181.0708


def ppm(name):
    true = sum(atom[a] * n for a, n in known[name].items()) + proton
    return (measured - true) / true * 1e6


assert ppm("glucose") == ppm("fructose")
for limit in (10, 3):
    print(f"within {limit} ppm:", [name for name in known if abs(ppm(name)) <= limit])
```

What it printed when we ran it:

``` default
within 10 ppm: ['glucose', 'fructose', 'theophylline']
within 3 ppm: ['glucose', 'fructose']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-weigh-the-molecules)

## The order is not the dinner.

Now put two layers on one map, RNA and protein of the same gene. Cell by cell they hardly agree, and many papers conclude that RNA is useless. Careful! We caught only one or two molecules in each cell. Small numbers jump.

> **Mirza: Read one receipt and look at one plate: they do not match. Read those of a whole week, and they do.**
>
> First collect enough. Then ask what still does not match. There is the story.

Let fifty cells of a region speak together, and the two layers agree well. What still disagrees now is interesting: a protein that lives for weeks after its RNA is gone, or one that was made elsewhere and swam here.

Best are both layers from the same slice. After the RNA was read, a slide can often go under the microscope once more, and [the new photo also gives better edges of the cells](https://doi.org/10.1186/s13059-025-03624-4). From two neighbouring slices you must first [lay one over the other](https://arashabadi.github.io/patoq/en/spatial-python.html#line-up-two-slices), and then compare regions and not cells, because the next slice cut other cells. With only an H&E picture, models can guess genes. [A test of many such models](https://arxiv.org/abs/2609.05956) is a good place to see how far that goes, gene by gene.

<img src="figures/tissue-layers-en.svg" style="width:62.0%" alt="RNA and protein, cell by cell and region by region" />

``` python
import numpy as np

rng = np.random.default_rng(0)
regions, each = 30, 50
active = np.repeat(rng.uniform(0.2, 3, regions), each)
rna = rng.poisson(0.5 * active)
protein = 100 * active * rng.lognormal(0, 0.5, regions * each)


def agree(a, b):
    return np.corrcoef(a, b)[0, 1]


def by_region(layer):
    return layer.reshape(regions, each).mean(axis=1)


assert agree(by_region(rna), by_region(protein)) > agree(rna, protein)
print(f"cell by cell: {agree(rna, protein):.2f}")
print(f"region by region: {agree(by_region(rna), by_region(protein)):.2f}")
```

What it printed when we ran it:

``` default
cell by cell: 0.28
region by region: 0.94
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-rna-is-not-protein)

## Neighbours in the photo, strangers in the house.

A slice has a thickness, and a photo has none. Two cells can lie on top of each other and look like a couple. You met this [in the lesson before](https://arashabadi.github.io/patoq/en/spatial-python.html#flat-pictures). Now a number for it.

> **Mirza: From above, the man on the third floor stands beside the woman in the cellar. They never met.**
>
> Before you write “in contact”, ask how thick the slice was.

In a usual slice of 5 micrometres nearly all neighbours of the photo are real. At 30 micrometres more than half of them are not. So a thick slice needs depth: photos at many heights, or it tells you fairy tales.

Three roads lead to whole tissue. Cut a hundred thin slices and stack them again in the computer, as [CODA](https://doi.org/10.1038/s41592-022-01650-9) does. Photograph thick slices at many heights: [proteins in tumours, in slices eight to ten times thicker](https://doi.org/10.1038/s41592-025-02824-x), or [RNA through a block of tissue](https://doi.org/10.1038/s41592-025-02867-0). Or make the organ clear like glass and light it from the side with a sheet of light: a whole lung, but only a few colours. And always write down in which direction the organ was cut.

<img src="figures/depth-en.svg" style="width:62.0%" alt="Two cells seen from above and from the side" />

``` python
import numpy as np
from scipy.spatial import cKDTree

rng = np.random.default_rng(0)
crowd = 0.0005
reach = 12


def really_near(thick):
    n = int(300 * 300 * thick * crowd)
    cells = rng.uniform(0, [300, 300, thick], (n, 3))
    flat = cKDTree(cells[:, :2]).query_pairs(reach, output_type="ndarray")
    true = np.linalg.norm(cells[flat[:, 0]] - cells[flat[:, 1]], axis=1)
    return np.mean(true <= reach)


assert really_near(5) > really_near(30)
for thick in (5, 10, 30):
    print(f"{thick} µm thick: {really_near(thick):.0%} of the neighbours in the photo really are")
```

What it printed when we ran it:

``` default
5 µm thick: 96% of the neighbours in the photo really are
10 µm thick: 89% of the neighbours in the photo really are
30 µm thick: 44% of the neighbours in the photo really are
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb#scrollTo=section-flat-or-deep)

## The road and its tools.

These are the stops of OSTA, with a tool for each side. Its [chapter on R and Python together](https://bioconductor.org/books/release/OSTA/pages/bkg-python-interoperability.html) shows how to walk with one foot in each.

| Stop | R | Python |
|----|----|----|
| The box | [`SpatialExperiment`](https://bioconductor.org/packages/SpatialExperiment), `Giotto`, `Seurat` | [`SpatialData`](https://spatialdata.scverse.org/), `AnnData` |
| Look at the picture | `cytomapper`, `ggspavis` | [`napari`](https://napari.org/), [`QuPath`](https://qupath.github.io/) |
| Draw the cells | [see OSTA](https://bioconductor.org/books/release/OSTA/pages/img-segmentation.html) | [`Cellpose`](https://www.cellpose.org/), `CellSAM`, `Mesmer`, `Baysor`, `Proseg` |
| From image to table | `SpatialExperimentIO` | [`Sopa`](https://doi.org/10.1038/s41467-024-48981-z), `MCMICRO` |
| Quality | `SpotSweeper`, `SpaceTrooper` | `Squidpy`, `SpotSweeper-py` |
| Leaks | `SPLIT`, `cellAdmix` | `ResolVI`, `segger` |
| What is in a spot | `spacexr` (RCTD), `SPOTlight` | [`cell2location`](https://doi.org/10.1038/s41587-021-01139-4), `Tangram` |
| Genes with a pattern | `nnSVG`, `DESpace`, [`Voyager`](https://pachterlab.github.io/voyager/) | `Squidpy`, `SpatialDE` |
| Regions and niches | `BANKSY`, `BayesSpace`, `imcRtools` | `CellCharter`, `NicheCompass`, `UTAG` |
| Who talks | `CellChat` | `COMMOT`, `LIANA+` |
| Compare people | `spicyR`, `smoothclust` | `Squidpy`, `statsmodels` |
| Metabolites | `Cardinal` | [`METASPACE`](https://metaspace2020.org/) |

Spots with many cells have a lesson part of their own: [one spot, many cells](https://arashabadi.github.io/patoq/en/spatial-python.html#mixed-spots). For all methods there is [a large comparison](https://doi.org/10.1038/s41467-023-37168-7). And the last stop is always the same: give each person or animal one number, and compare those, because [more cells are not more animals](https://arashabadi.github.io/patoq/en/spatial-python.html#cells-or-animals).

The pictures are heavy. One slide can be larger than your whole laptop. Learn on a small cut-out, keep the raw picture untouched, and write down the version of every program, also of the one inside the machine.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Take a busier gene: 100 molecules in each cell instead of 10.**

  ``` default
  - cells, molecules = 2000, 10
  + cells, molecules = 2000, 100
  ```

  With the same leak of 5%, now 99% of the T cells carry the B gene.

  The stronger the neighbour’s gene, the more cells it dirties. If an AI reports a strong tumour gene in immune cells, ask for the number in the nuclei.

- **Be generous: accept a dot with two mistakes.**

  ``` default
  - differences(dot, book[best]) <= 1
  + differences(dot, book[best]) <= 2
  ```

  The fourth dot now gets the name CD3E. But it is just as near to MS4A1. The program took the first one in the list.

  More dots look like a better experiment. When an AI loosens a limit to save data, ask how many of the new names are only a coin toss.

- **Forget that the second photo took twice as long.**

  ``` default
  - time_before, time_after = 100, 200
  + time_before, time_after = 100, 100
  ```

  The red blood cell is back among the T cells, although we did take the glow away.

  A correction with the wrong scale looks like a correction. Ask where the exposure times are written, and look at one red blood cell yourself.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/spatial-omics.ipynb) also runs in Jupyter. The files are in [`5-spatial-omics/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/5-spatial-omics/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4, SciPy 1.16.

## Try it yourself

Take a paper with a picture of proteins in a tissue. Look for four things in the methods: who drew the cells, how the glow of the tissue was removed, how thick the slice was, and how many people are behind the picture. Then find one sentence with the word “interact”. Which of the four could break it?

## Read the source

- [Orchestrating Spatial Transcriptomics Analysis with Bioconductor](https://bioconductor.org/books/release/OSTA/)

  Crowell, Robinson, Hicks, Weber and others. Bioconductor, 2026

  The free book behind the order of this page. Its code runs.

- [A practical guide to spatial transcriptomics: lessons from over 1000 samples](https://doi.org/10.1016/j.tibtech.2025.08.020)

  Grases and Porta-Pardo. Trends in Biotechnology, 2026

  What goes wrong before the computer is even on.

- [Method of the Year 2024: spatial proteomics](https://doi.org/10.1038/s41592-024-02565-3)

  Nature Methods, 2024

  Two pages that explain why proteins in place matter.

- [Fully automated sequential immunofluorescence (seqIF) for hyperplex spatial proteomics](https://doi.org/10.1038/s41598-023-43435-w)

  Rivest and others. Scientific Reports, 2023

  How COMET works, written by its makers. Read it with that in mind.

- [Impact and correction of segmentation errors in spatial transcriptomics](https://doi.org/10.1038/s41588-025-02497-4)

  Mitchel and others. Nature Genetics, 2026

  How far a wrong wall travels into the results.

- [FDR-controlled metabolite annotation for high-resolution imaging mass spectrometry](https://doi.org/10.1038/nmeth.4072)

  Palmer and others. Nature Methods, 2017

  How impossible molecules keep us honest.

## Where this comes from

The order of the stops comes from [OSTA](https://bioconductor.org/books/release/OSTA/), and we name it where we use a fact from it. The words, pictures, invented data and code are our own. The authors of OSTA did not check or approve this page. OSTA works in R. A Python road through the same stops is in the spatial chapters of [Single-cell best practices](https://www.sc-best-practices.org/spatial/introduction).


# Can you understand a thing by building a small copy of it?

Often, yes. As long as you remember what you left out.

## Water comes in, water goes out.

In the garden of Cyrus at Pasargadae, narrow stone channels carried water, with a small square basin about every 14 metres. The first rule of any basin: water comes in and water goes out.

> **Mirza: A shop with ten customers coming in and ten going out each hour looks as if nothing happens.**
>
> The number inside stays the same, and yet everybody inside is new. Steady does not mean still.

Open the exit wider. The level falls, then stops at a new height, where in and out are equal again. This is a steady state.

Write it as one line: change = inflow − k × level, where k says how open the exit is. When nothing changes, level = inflow ÷ k. With an inflow of 10 and k = 0.1 the water stands at 100. Double k and it settles at 50. The speed of settling depends only on k: a wide exit brings the basin to its new level sooner, whatever the inflow.

RNA in a cell behaves the same way. It is made and destroyed all the time. If the level goes up, either more is made or less is removed. One measurement cannot tell which.

Two experiments can separate the two causes. Stop the inflow with a drug that blocks transcription and watch how fast the level falls: that gives the loss. Or feed the cell a marked letter for a short time and count how much new RNA carries the mark: that gives the making. In single cells, comparing raw and finished RNA gives a rough hint of the direction. This is the idea behind RNA velocity.

<img src="figures/basin-en.svg" style="width:62.0%" alt="Water entering and leaving a garden basin" />

**How fast the level moves**

``` math
\frac{\Delta L}{\Delta t} = F - k L
```

Change is what comes in, minus what goes out. Your bank account works the same way.

- $`F`$: The inflow: what comes in each hour, whatever the level is.
- $`L`$: The level now: water in the basin, or copies in a cell.
- $`k`$: How open the exit is. 0.1 means: a tenth of what is there leaves each hour.
- $`k L`$: The outflow. A fuller basin loses more. This is why it finds its balance by itself.
- $`\frac{\Delta L}{\Delta t}`$: Delta means “change of”. So: how much the level changes in one step of time.

``` python
def basin(inflow, k, level=0.0, hours=200, dt=0.1):
    """change = inflow - k * level"""
    path = [level]
    for _ in range(int(hours / dt)):
        level += (inflow - k * level) * dt
        path.append(level)
    return path

print("k = 0.1 settles at", round(basin(10, 0.1)[-1], 1))
print("k = 0.2 settles at", round(basin(10, 0.2)[-1], 1))

# How long until half of the way? Only k decides
for inflow, k in [(10, 0.1), (50, 0.1), (10, 0.2)]:
    path = basin(inflow, k)
    half = next(i for i, x in enumerate(path) if x >= path[-1] / 2) * 0.1
    print(f"inflow {inflow}, k {k}: half way after {half:.1f} hours")
```

What it printed when we ran it:

``` default
k = 0.1 settles at 100.0
k = 0.2 settles at 50.0
inflow 10, k 0.1: half way after 6.9 hours
inflow 50, k 0.1: half way after 6.9 hours
inflow 10, k 0.2: half way after 3.5 hours
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-steady-state)

## What if the news arrives late?

Some genes slow themselves down: when there is enough product, they make less. If the news travels quickly, the level becomes steady.

This is negative feedback, and it is everywhere: body temperature, blood sugar, the number of ribosomes. Besides keeping a level, it makes the answer faster. A gene that slows itself can start with full power and brake near the goal, while a gene without feedback must creep up slowly to reach the same level.

> **Mirza: The shower is cold, you turn. Nothing. You turn more. Then it boils. You turn back, too far.**
>
> You are not clumsy, the pipe is long. A late answer makes waves, in bathrooms and in cells.

Now delay the news. The cell makes too much, then too little, then too much again. It is like a shower whose hot water arrives late.

Why is there a delay at all? The gene must be copied, the RNA finished and carried out, the protein built, folded and brought back to the gene. In our cells that takes from many minutes to hours. Waves need two things: a delay that is long enough and a reaction that is steep enough. Weaken either one in the picture and the waves die away.

> **Mirza: The hot water arrives late, so you turn the tap too far. Then you burn yourself and turn it too far back.**
>
> Nobody wants the waves. They come because you answer to old news. A cell with a slow feedback does the same.

Nobody put a clock inside. The rhythm comes from the loop. In 2000, two scientists built a loop like this in bacteria, and the cells began to blink.

That circuit is called the repressilator: three genes in a ring, each one silencing the next. Its waves lasted for hours, longer than the life of one bacterium, so the rhythm passed from mother to daughter. It was also irregular, because small numbers of molecules bring luck into the cell. The clock that makes you sleepy at night works on the same principle, a delayed loop, with many more parts.

<img src="figures/feedback-en.svg" style="width:62.0%" alt="Delay turning a steady level into waves" />

``` python
# The cell makes less when it sees much product. But it sees the level of some time ago
def loop(delay, steepness=6, hours=120, dt=0.05):
    level = [0.2]
    for i in range(int(hours / dt)):
        old = level[max(0, i - int(delay / dt))]
        made = 2 / (1 + old**steepness)
        level.append(level[-1] + (made - level[-1]) * dt)
    return level

for delay, steepness in [(0, 6), (3, 6), (3, 1)]:
    end = loop(delay, steepness)[-800:]           # the last 40 hours
    wave = max(end) - min(end)
    print(f"delay {delay} h, steepness {steepness}: level {min(end):.2f} to {max(end):.2f}",
          "-> waves" if wave > 0.05 else "-> steady")
```

What it printed when we ran it:

``` default
delay 0 h, steepness 6: level 1.00 to 1.00 -> steady
delay 3 h, steepness 6: level 0.13 to 1.93 -> waves
delay 3 h, steepness 1: level 1.00 to 1.00 -> steady
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-systems-biology)

## Why does a chain fold?

A protein begins as a chain. Some of its blocks like water and some avoid it, like oil. The orange ones avoid water.

Oil does not really hate water. Water molecules hold on to each other, and around an oily block they must arrange themselves in an orderly way, which costs freedom. When the oily blocks come together, fewer water molecules are held in order. So much of the push to fold comes from the water, not from the chain. Hydrogen bonds and charges then fix the details.

> **Mirza: It starts to rain at the market, and everybody without an umbrella crowds under one roof.**
>
> They do not love each other. They all avoid the water. The orange blocks do the same.

Drag, and the chain folds. The orange ones meet in the middle, away from the water. The shape decides what the protein can do.

How does the chain find its shape so quickly? If 100 blocks each had only 3 positions, there would be 3 multiplied by itself 100 times possible shapes, more than it could try in the age of the universe. Yet many proteins fold in less than a second. They do not search blindly. Each small step downhill in energy makes the next one easier, like water that finds a valley.

This drawing is flat and simple. [AlphaFold](https://doi.org/10.1038/s41586-021-03819-2) can now predict many real shapes from the sequence alone. It gives a still picture, while a real protein keeps moving.

AlphaFold learned mainly from evolution. If two blocks touch, a change in one is often answered by a change in the other, so related sequences carry a hidden map of contacts. It gives each block a confidence from 0 to 100, called pLDDT. Below about 50, treat the drawing as unknown; such parts are often loose in real life. High confidence still does not tell you what one mutation does, or which shape appears when a drug binds.

<img src="figures/fold-en.svg" style="width:62.0%" alt="A chain folding with oily beads inside" />

``` python
# A chain on a grid. O avoids water, w likes it. Two O side by side win one point
from itertools import product

chain = "OwOwwOwO"
moves = {"R": (1, 0), "L": (-1, 0), "U": (0, 1), "D": (0, -1)}

def walk(path):
    spots = [(0, 0)]
    for m in path:
        x, y = spots[-1]
        spot = (x + moves[m][0], y + moves[m][1])
        if spot in spots:                      # two blocks cannot share a place
            return None
        spots.append(spot)
    return spots

def points(spots):
    return sum(chain[i] == chain[j] == "O" and
               abs(spots[i][0] - spots[j][0]) + abs(spots[i][1] - spots[j][1]) == 1
               for i in range(len(spots)) for j in range(i + 2, len(spots)))

shapes = [s for p in product("RLUD", repeat=len(chain) - 2) if (s := walk("R" + "".join(p)))]
best = max(shapes, key=points)
print(len(shapes), "possible shapes, straight chain:", points(walk("R" * 7)), "best:", points(best))

for y in range(max(q[1] for q in best), min(q[1] for q in best) - 1, -1):
    print(" ".join(chain[best.index((x, y))] if (x, y) in best else "."
                   for x in range(min(q[0] for q in best), max(q[0] for q in best) + 1)))
print("shapes of 100 blocks with 3 positions each:", f"{3**100:.0e}")
```

What it printed when we ran it:

``` default
543 possible shapes, straight chain: 0 best: 3
w O w
O O w
O w .
shapes of 100 blocks with 3 positions each: 5e+47
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-molecular-modeling-and-dynamics)

## Close, but not too close.

Many medicines work by sitting in a pocket of a protein. Far away, the two hardly feel each other. Bring the orange molecule closer.

> **Mirza: A good armchair: you sink in and do not want to get up. Push deeper, and you feel the wood.**
>
> That lowest, softest point is where the drug stays. But nobody bought a chair from a drawing only.

At the right distance the energy is lowest, and the molecule likes to stay. Push further and the two repel each other.

The curve has two parts. The pull comes from small, changing charges and grows as the molecules approach. The push appears when their electron clouds begin to overlap, and it rises like a wall. Charges, hydrogen bonds and water add to this. How tightly a drug sits is written as Kd: the concentration at which half of the pockets are full. Smaller is tighter: 1 nM is a thousand times tighter than 1 µM.

Computers try millions of molecules in this way. A good fit on the screen is only a candidate. It still has to work in a cell, and be safe in a person.

The scores are rough. They often treat the protein as stiff and the water as an average, so they are better at throwing away bad molecules than at ranking good ones. And binding is only the first gate. The molecule must dissolve, pass into the cell, survive the liver and leave other proteins alone. Of the drugs that enter human trials, only about one in ten is finally approved.

<img src="figures/dock-en.svg" style="width:62.0%" alt="A small molecule approaching its pocket" />

**How many pockets are full**

``` math
\theta = \frac{C}{C + K_d}
```

Think of chairs and guests. The more guests in the room, the fewer empty chairs, but never less than none.

- $`C`$: The concentration of the free drug: how many guests are walking around.
- $`K_d`$: How easily a guest stands up again. Small Kd: a guest who sits down stays.
- $`C + K_d`$: When C equals Kd, this is two times C, so exactly half of the pockets are full.
- $`\theta`$: Theta: the share of pockets with a drug inside, from 0 to 1.

``` python
import numpy as np

# Lennard-Jones: a wall when too close, a pull when near, nothing when far
def energy(distance, size=3.4, depth=1.0):
    q = (size / distance) ** 6
    return 4 * depth * (q * q - q)

for r in (3.2, 3.4, 3.8, 5.0, 8.0):
    print(f"{r} Å: {energy(r):6.2f}")

r = np.linspace(3, 10, 7001)
print("best distance:", round(r[energy(r).argmin()], 2), "Å")

# Kd is the concentration at which half of the pockets are full
kd = 10
for drug in (1, 10, 100, 1000):
    print(f"{drug:4} nM: {drug / (drug + kd):.0%} of the pockets are full")
```

What it printed when we ran it:

``` default
3.2 Å:   2.52
3.4 Å:   0.00
3.8 Å:  -1.00
5.0 Å:  -0.36
8.0 Å:  -0.02
best distance: 3.82 Å
   1 nM: 9% of the pockets are full
  10 nM: 50% of the pockets are full
 100 nM: 91% of the pockets are full
1000 nM: 99% of the pockets are full
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-computational-pharmacology-and-drug-design)

## Copies slowly drift apart.

One word is copied again and again. Drag to let time pass.

> **Mirza: A recipe goes from aunt to aunt, always by hand. In one branch of the family sugar became salt.**
>
> All who cook it salty learned from the same aunt. That is how a tree is drawn from mistakes.

Every line makes its own small mistakes and keeps them. Lines that separated recently still look alike.

Counting differences sounds easy: 3 changes in 100 letters, 6 in 100. But the same place can change twice, and even change back, so distant relatives look closer than they are. A model of change corrects for this. If you also know one date, for example from a fossil or from the day a virus sample was taken, differences can be turned into time. That is the molecular clock, and it does not tick equally fast in every branch.

> **Mirza: Grandmother’s recipe was copied by hand in every branch of the family. The shared mistakes show who copied from whom.**
>
> Two cousins both write “salt” where it said “sugar”. They surely had the same mother’s copy. Trees of species are built the same way.

In real life we only see the words at the end. From them we work backwards and draw the [most likely tree](https://doi.org/10.1038/nrg3186). We do this for species, for viruses, and for the cells of a tumour.

The number of possible trees explodes: 3 for four species, 2,027,025 for ten. No program tries them all for a large set. It climbs step by step to better trees and can stop on a hill that is not the highest. So we repeat the work on reshuffled data and write on each branch how often it came back. A branch with 95 of 100 is solid. One with 40 is a guess, however beautiful the drawing.

<img src="figures/tree-en.svg" style="width:62.0%" alt="Copies of a word growing apart" />

**Changes that hide other changes**

``` math
d = -\frac{3}{4} \ln(1 - \frac{4}{3} p)
```

A wall painted twice shows one colour. This formula guesses how many coats there were.

- $`p`$: The share of places where the two sequences differ. This is what you can see.
- $`\frac{4}{3} p`$: Two random sequences still agree at one place of four. So the largest possible p is 3/4, not 1.
- $`\ln(1 - \frac{4}{3} p)`$: The log undoes the hiding. It falls without end as p comes near 3/4: then the past is lost.
- $`-\frac{3}{4}`$: Turns the sign around and brings the scale back to “changes per place”.
- $`d`$: The changes that really happened, per place. This model, Jukes–Cantor, takes all changes as equally likely.

``` python
import math

words = {"mirza": "GATTACAGATTACAGATTACA",
         "sara":  "GATTACAGATCACAGATTACA",
         "omid":  "GATTGCAGATTACACATTGCA",
         "roya":  "GATTGCAGATTACACATCGCA"}

def distance(a, b):
    share = sum(x != y for x, y in zip(a, b)) / len(a)
    return -0.75 * math.log(1 - 4 / 3 * share)      # Jukes-Cantor: some places changed twice

# UPGMA: join the two closest groups, again and again
groups = {name: [name] for name in words}
def gap(p, q):
    pairs = [(a, b) for a in groups[p] for b in groups[q]]
    return sum(distance(words[a], words[b]) for a, b in pairs) / len(pairs)

while len(groups) > 1:
    names = list(groups)
    d, p, q = min((gap(p, q), p, q) for i, p in enumerate(names) for q in names[i + 1:])
    print(f"join {p} and {q} at {d:.3f}")
    groups[f"({p},{q})"] = groups.pop(p) + groups.pop(q)
print("tree:", next(iter(groups)))

# The number of possible unrooted trees for n species
for n in (4, 10):
    print(n, "species:", math.prod(range(1, 2 * n - 4, 2)), "trees")
```

What it printed when we ran it:

``` default
join mirza and sara at 0.049
join omid and roya at 0.049
join (mirza,sara) and (omid,roya) at 0.221
tree: ((mirza,sara),(omid,roya))
4 species: 3 trees
10 species: 2027025 trees
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-computational-ecology-evolution-and-phylogenetics)

## One number decides.

If each sick person infects fewer than one other person, the disease fades away by itself.

The simplest model has three boxes: people who can catch it, people who are ill, and people who are over it. Two speeds move people between the boxes: how fast it spreads and how fast people recover. Their ratio is R0, the number of new cases from one case when nobody is immune. With 0.8, a hundred cases give 80, then 64, then 51, and the outbreak burns out.

> **Mirza: You tell a joke to two friends, and each tells it to two more. By evening the town laughs.**
>
> If each tells it to less than one, it dies on the sofa. Like most of mine.

Above one, it grows. A small change in contacts makes a large change in the height of the wave.

With 2, a hundred become 200, 400, 800. The wave turns when enough people are immune, and that share is 1 − 1 ÷ R0. For 2 it is half of the people, for 4 three quarters, and for measles, with values often given as 12 to 18, well above 90%. This is why one disease disappears with moderate vaccination and another comes back as soon as a few people skip it.

> **Mirza: A rumour lives as long as each person tells more than one other.**
>
> Everybody tells two: 1, 2, 4, 8, and soon the whole town knows. When most people have already heard it, it finds nobody new and dies.

The model leaves out age, places and habits. It does not predict tomorrow. It shows which push matters.

Use such a model to compare, not to foretell. Run it twice, once with 20% fewer contacts, and look at the difference between the two waves. Then change the numbers you are least sure of and see whether your conclusion survives. If it flips, you have learned which thing to measure next. That is often the best result a model can give.

<img src="figures/epidemic-en.svg" style="width:62.0%" alt="An outbreak with more or fewer contacts" />

**One number for an outbreak**

``` math
R_0 = \frac{\beta}{\gamma}
```

How many people one ill person infects before getting well, when nobody is immune yet.

- $`\beta`$: Beta: how many people one ill person infects each day. Masks and distance make it smaller.
- $`\gamma`$: Gamma: which share of the ill gets well each day. 0.2 means about five days of illness.
- $`\frac{\beta}{\gamma}`$: New cases for each day, times the days: 0.4 each day for five days is 2.
- $`R_0`$: We say “R naught”. Above 1 it grows, below 1 it burns out. The line between them is thin.

``` python
def wave(r0, days_ill=5, people=10_000, days=400, dt=0.1):
    can_catch, ill, total_ill, peak = people - 10, 10.0, 10.0, 10.0
    for _ in range(int(days / dt)):
        new = r0 / days_ill * can_catch * ill / people * dt
        can_catch -= new
        ill += new - ill / days_ill * dt
        total_ill += new
        peak = max(peak, ill)
    return round(peak), round(total_ill)

for r0 in (0.8, 1.5, 2.0, 4.0):
    peak, total = wave(r0)
    immune = f"{1 - 1 / r0:.0%}" if r0 > 1 else "none"
    print(f"R0 {r0}: at most {peak:5} ill at once, {total:5} in all, immune share needed: {immune}")

# The question the model is good for: what do 20% fewer contacts change?
print("R0 2.0 with 20% fewer contacts:", wave(2.0 * 0.8))
```

What it printed when we ran it:

``` default
R0 0.8: at most    10 ill at once,    49 in all, immune share needed: none
R0 1.5: at most   639 ill at once,  5845 in all, immune share needed: 33%
R0 2.0: at most  1547 ill at once,  7983 in all, immune share needed: 50%
R0 4.0: at most  4077 ill at once,  9811 in all, immune share needed: 75%
R0 2.0 with 20% fewer contacts: (821, 6436)
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb#scrollTo=section-mathematical-modeling-of-biological-systems)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Shorten the delay from 3 hours to 1.**

  ``` default
  - (3, 6), (3, 1)]
  + (1, 6), (3, 1)]
  ```

  The waves are still there, but smaller: from 0.59 to 1.47 instead of 0.13 to 1.93.

  Before you change a number, say what you expect. A model teaches you most in the moment when it disagrees with you.

- **Try 20% fewer contacts for a weaker disease, with R0 of 1.2.**

  ``` default
  - wave(2.0 * 0.8)
  + wave(1.2 * 0.8)
  ```

  There is no wave: never more than 10 ill at once and 198 in all. With R0 of 2 the same rule still left 6,436 ill.

  The same action can be enough or nearly useless. It depends on which side of one you land.

- **Make every block one that likes water.**

  ``` default
  - chain = "OwOwwOwO"
  + chain = "wwwwwwww"
  ```

  The best shape wins 0 points, so the straight chain is as good as any other. Nothing pulls it together.

  The rule was there, but the sequence decides whether it matters. A model shows you which part does the work.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/modeling-simulation.ipynb) also runs in Jupyter. The files are in [`6-modeling-simulation/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/6-modeling-simulation/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4.

## Try it yourself

**Structure.** Find one protein in both the [AlphaFold database](https://alphafold.ebi.ac.uk/) and the [PDB](https://www.rcsb.org/). Lay one over the other and look at where they disagree.

**A loop.** Write the delayed loop above in ten lines of code. Change one number and find where the waves begin.

**A tree.** Build a small tree from a few sequences. Leave one out and see which branches move.

## Read the source

- [A synthetic oscillatory network of transcriptional regulators](https://doi.org/10.1038/35002125)

  Elowitz, Leibler. Nature, 2000

  The blinking bacteria.

- [Network motifs: theory and experimental approaches](https://doi.org/10.1038/nrg2102)

  Alon. Nature Reviews Genetics, 2007

  Small loops that appear again and again in living cells.

- [The Protein-Folding Problem, 50 Years On](https://doi.org/10.1126/science.1219021)

  Dill, MacCallum. Science, 2012

  Why folding was such a hard question.

- [Highly accurate protein structure prediction with AlphaFold](https://doi.org/10.1038/s41586-021-03819-2)

  Jumper and others. Nature, 2021

  The model that changed structural biology.

- [Molecular Dynamics Simulation for All](https://doi.org/10.1016/j.neuron.2018.08.011)

  Hollingsworth, Dror. Neuron, 2018

  How computers make proteins move, for readers without physics.

- [Molecular phylogenetics: principles and practice](https://doi.org/10.1038/nrg3186)

  Yang, Rannala. Nature Reviews Genetics, 2012

  How trees are built, and how they go wrong.

- [A contribution to the mathematical theory of epidemics](https://doi.org/10.1098/rspa.1927.0118)

  Kermack, McKendrick. Proceedings of the Royal Society A, 1927

  The original paper behind the epidemic curve above.

### Tools, courses and books

This list is in English.

### Molecular Modeling and Dynamics

#### Key Concepts

- Protein Structure Prediction
- Molecular Docking
- Molecular Dynamics Simulations
- Free Energy Calculations
- Protein-Ligand Interactions

#### Recommended Resources

- **Tools and Software**:
  - [GROMACS](https://www.gromacs.org/) - Molecular Dynamics
  - [AutoDock](http://autodock.scripps.edu/) - Molecular Docking
  - [PyMOL](https://pymol.org/) - Molecular Visualization
  - [AMBER](https://ambermd.org/) - Molecular Dynamics
- **Learning Resources**:
  - [GROMACS Tutorials](https://tutorials.gromacs.org/)

### Systems Biology

#### Key Concepts

- Mathematical Modeling of Biological Systems
- Network Analysis
- Dynamic Systems
- Metabolic Network Modeling
- Cell Signaling Networks

#### Recommended Resources

- **Tools and Software**:
  - [COPASI](https://copasi.org/) - Biochemical Network Simulator
  - [CellDesigner](https://www.celldesigner.org/) - Network Modeling
  - [SBML](http://sbml.org/) - Systems Biology Markup Language
  - [BioNetGen](https://bionetgen.org/) - Rule-based Modeling
- **Learning Resources**:

### Computational Ecology, Evolution and Phylogenetics

#### Key Concepts

- Phylogenetic Tree Construction
- Population Genetics
- Evolutionary Analysis
- Ecological Modeling
- Species Distribution Modeling

#### Recommended Resources

- **Tools and Software**:
  - [BEAST2](https://www.beast2.org/) - Bayesian Evolutionary Analysis
  - [RAxML](https://cme.h-its.org/exelixis/web/software/raxml/) - Phylogenetic Analysis
  - [BEAST](https://beast.community/) - Bayesian Evolutionary Analysis
  - [PhyloBayes](http://www.phylobayes.org/) - Bayesian Phylogenetic Inference
- **Learning Resources**:

### Computational Pharmacology and Drug Design

#### Key Concepts

- Structure-Based Drug Design
- Virtual Screening
- ADME/Tox Prediction
- Pharmacophore Modeling
- Drug-Target Interactions

#### Recommended Resources

- **Tools and Software**:
  - [OpenEye](https://www.eyesopen.com/) - Drug Design Software
  - [Schrödinger](https://www.schrodinger.com/) - Drug Discovery Platform
  - [MOE](https://www.chemcomp.com/) - Molecular Operating Environment
  - [RDKit](https://www.rdkit.org/) - Cheminformatics Toolkit
- **Learning Resources**:

### Mathematical Modeling of Biological Systems

#### Key Concepts

- Differential Equations
- Stochastic Modeling
- Agent-Based Modeling
- Spatial Modeling
- Multi-Scale Modeling

#### Recommended Resources

- **Tools and Software**:
  - [MATLAB](https://www.mathworks.com/products/matlab.html) - Numerical Computing
  - [Python SciPy](https://scipy.org/) - Scientific Computing
  - [R](https://www.r-project.org/) - Statistical Computing
  - [NetLogo](https://ccl.northwestern.edu/netlogo/) - Agent-Based Modeling
- **Learning Resources**:


# Can we build something new from parts nature already has?

Sometimes. The hard part is finding out whether it really works.

## An eagle, a lion and an idea.

Stone carvers at [Persepolis](https://www.livius.org/articles/place/persepolis/) made griffins: the head of an eagle, the body of a lion. Every part was known. The animal was new. Drag the parts together.

> **Mirza: Good salt, good chocolate, good fish. Together? You have to taste it.**
>
> Parts that work alone may quarrel in one pot. A cell is a very small pot.

Two such heads, back to back, were carved to stand on top of a column. In stone, any combination will stand.

Synthetic biology joins parts of genes: one that senses, one that switches, one that makes something. In a living cell the parts disturb each other, so every design has to be tested.

Why do parts disturb each other? They share one kitchen. Every new gene uses the ribosomes and energy that the cell needs for itself, so the cell grows more slowly, and cells that lose your circuit take over. A switch may also behave differently beside another neighbour. Engineers therefore work in a circle: design, build, test, learn. A model tells them which of a thousand variants to build first.

<img src="figures/griffin-en.svg" style="width:62.0%" alt="A griffin put together from an eagle and a lion" />

``` python
# A switch made of two genes that silence each other. Every new gene also costs the cell something
def switch(a, b, push_a=0.0, hours=60, dt=0.01):
    for _ in range(int(hours / dt)):
        da = 4 / (1 + b**2) + push_a - a
        db = 4 / (1 + a**2) - b
        a, b = a + da * dt, b + db * dt
    return a, b

start = switch(0.1, 3.0)
print("start:           A %.1f  B %.1f" % start)
pushed = switch(*start, push_a=4.0)
after = switch(*pushed)
print("after a push:    A %.1f  B %.1f" % after, "(it remembers)")

# Cells that lose the circuit grow 10% faster. After some generations they rule
with_circuit, without = 0.999, 0.001
for generation in range(1, 101):
    without *= 1.1
    if generation % 50 == 0:
        print(f"generation {generation}: {with_circuit / (with_circuit + without):.0%} still carry it")
```

What it printed when we ran it:

``` default
start:           A 0.3  B 3.7
after a push:    A 3.7  B 0.3 (it remembers)
generation 50: 89% still carry it
generation 100: 7% still carry it
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb#scrollTo=section-synthetic-biology)

## Search and cut.

CRISPR carries a short guide. The guide slides along DNA and looks for its match. Drag it. The real guide has 20 letters, this one has 10.

> **Mirza: The postman needs the right name on the door and also a doorbell. No bell, no letter.**
>
> The guide is the name, GG is the bell. But a street with almost the same name can get your letter.

All the letters match, and the letters GG sit right beside it. Both are needed. Then the protein Cas9 cuts here.

Those two letters are part of the PAM, written NGG: any letter, then G, G. Cas9 first looks for a PAM, then opens the DNA and compares. It cuts both strands three letters before it. What happens next is the work of the cell. It usually glues the ends together in a hurry and loses or adds a few letters, which breaks the gene. If you supply a template, some cells copy it and make an exact change, but fewer of them.

> **Mirza: A key made for your door may also open a neighbour’s door that is almost the same.**
>
> The exact door exists once. The dangerous ones differ by a single notch. That is why people check them all before and after.

A genome has three billion letters. Another place can match almost as well, and may also be cut. Finding such places is a job for a computer.

A sequence of 20 letters is long enough to be rare: 4 multiplied by itself 20 times is about a trillion, far more than the genome. The danger is not the exact copy, it is the near one. Cas9 often accepts one or a few wrong letters, above all at the end far from the PAM. A program lists such places, but its list is a prediction. The laboratory must then read the DNA of the edited cells and look.

<img src="figures/guide-en.svg" style="width:62.0%" alt="A guide searching DNA for its match" />

``` python
guide = "GACGTTACCA"                       # a real guide has 20 letters
dna = "TTGACGTTACCATGGCATTAGACGTAACCAAGGTTCGACGTTACCATCAGG"

def matches(dna, guide, allowed=2):
    n = len(guide)
    for i in range(len(dna) - n - 2):
        place, pam = dna[i:i + n], dna[i + n:i + n + 3]
        wrong = sum(a != b for a, b in zip(place, guide))
        if wrong <= allowed:
            yield i, place, pam, wrong

for i, place, pam, wrong in matches(dna, guide):
    if pam[1:] == "GG":                    # the PAM is NGG
        print(f"{i:2} {place} {pam}  wrong letters: {wrong}  cut after letter {i + len(guide) - 3}")
    else:
        print(f"{i:2} {place} {pam}  wrong letters: {wrong}  no PAM, no cut")

print(f"different words of 20 letters: {4**20:,}")
# Search the other strand too before you use a guide
```

What it printed when we ran it:

``` default
 2 GACGTTACCA TGG  wrong letters: 0  cut after letter 9
20 GACGTAACCA AGG  wrong letters: 1  cut after letter 27
36 GACGTTACCA TCA  wrong letters: 0  no PAM, no cut
different words of 20 letters: 1,099,511,627,776
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb#scrollTo=section-genetic-engineering)

## The student who memorised the answers.

The full dots are examples the model has seen. The curve is what it learned. A stiff curve misses the shape.

Learning here means turning knobs. The model has numbers inside, called parameters. It makes a guess, measures how wrong it was, and turns every knob a little in the direction that makes the mistake smaller. After many rounds the curve bends towards the dots. A stiff curve has few knobs. A deep network may have millions.

> **Mirza: A pupil learns the answers of last year’s exam by heart. This year the questions are new.**
>
> Ask Big Brain something he has never seen. Before that, his good marks mean nothing.

Give it more freedom and it touches every dot. But look at the empty dots, which it has never seen. There it does much worse. It memorised instead of learning. This is called [overfitting](https://scikit-learn.org/stable/modules/cross_validation.html).

The dots contain the pattern and also noise, the small accidents of measuring. A curve that is free enough learns both. You see it when the error on the training dots keeps falling while the error on hidden dots begins to rise. That turning point is where to stop. Other cures are more data, a simpler model, or a penalty on extreme knobs, which is called regularisation.

> **Mirza: A student who learns the answers by heart shines in the old exam and fails the new one.**
>
> Give both students last year’s questions and you cannot tell them apart. Only a question nobody has seen shows who understood.

So keep some data hidden and test on it at the end. In biology, hide whole patients or whole experiments, not just a few cells.

Hiding data is easy to do wrong. If you split the cells of one patient between training and test, the model can recognise the patient instead of the disease. If you choose the best genes on all the data and split afterwards, the answer has already leaked. The rule is simple: everything that learns, including the choice of genes and the scaling, sees the training part only. The test set is opened once.

<img src="figures/overfit-en.svg" style="width:62.0%" alt="A curve that learns the points by heart" />

``` python
import numpy as np

rng = np.random.default_rng(4)
x = np.sort(rng.uniform(-1, 1, 40))
y = np.sin(3 * x) + rng.normal(0, 0.25, 40)       # a pattern plus noise

hidden = np.zeros(40, bool)
hidden[rng.choice(40, 25, replace=False)] = True   # keep 25 points away from the model

def error(knobs, points):
    curve = np.polynomial.Polynomial.fit(x[~hidden], y[~hidden], knobs, domain=[-1, 1])
    return np.sqrt(np.mean((curve(x[points]) - y[points]) ** 2))

for knobs in (1, 3, 8):
    seen, new = error(knobs, ~hidden), error(knobs, hidden)
    print(f"degree {knobs}: error on seen points {seen:.2f}, on hidden points {new:.2f}")
```

What it printed when we ran it:

``` default
degree 1: error on seen points 0.46, on hidden points 0.53
degree 3: error on seen points 0.19, on hidden points 0.25
degree 8: error on seen points 0.18, on hidden points 0.32
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb#scrollTo=section-artificial-intelligence)

## Your test is positive. Are you ill?

A thousand people take a test. It finds 90 of every 100 ill people, and it is wrong for only 5 of every 100 healthy people. That sounds good.

These two numbers have names. Sensitivity is the share of ill people that the test finds, here 90%. Specificity is the share of healthy people it leaves alone, here 95%. Both belong to the test. Neither answers the question of the person who holds the paper: “I am positive. How likely is it that I am ill?” That answer is the positive predictive value.

> **Mirza: The gate at the shop door beeps. Most people who set it off are no thieves, there are just so many of us.**
>
> Rare thief, busy shop: many false beeps. Your own result you discuss with a doctor, not with a robot.

But the disease is rare. Five healthy people in every hundred make many more gold dots than orange ones. Most positive results are false.

Count people, not percentages. Suppose 10 of 1,000 are ill. The test finds 9 of them. Of the 990 healthy people it wrongly marks 5%, about 50. So 59 people hold a positive result and 9 are ill: about 15%. That is why a first positive test is followed by a second, different one, and why testing everybody for a rare disease can do harm.

> **Mirza: A very good smoke alarm in a town without fires rings only for toast.**
>
> The alarm is not bad. Fires are just rarer than toast. So when it rings, look first, and only then run.

Make the disease more common. The test is exactly the same, but now a positive result means much more. Always ask: how common is it?

Now let 300 of 1,000 be ill. The test finds 270 and wrongly marks 35 of the 700 healthy people. A positive result now means illness in 270 of 305 people, about 89%. Same tube, same chemistry. This is Bayes’ rule in plain clothes: what you believed before, updated by what you saw. The same sum tells you how far to trust a program that searches a genome for rare mutations.

<img src="figures/rare-en.svg" style="width:62.0%" alt="A good test used for a rare disease" />

``` python
def positive_means(ill, people=1000, sensitivity=0.90, specificity=0.95):
    healthy = people - ill
    true_alarm = ill * sensitivity
    false_alarm = healthy * (1 - specificity)
    return true_alarm, false_alarm, true_alarm / (true_alarm + false_alarm)

for ill in (10, 100, 300):
    t, f, share = positive_means(ill)
    print(f"{ill:3} ill of 1,000: {t:.0f} true and {f:.1f} false alarms -> ill if positive: {share:.0%}")
```

What it printed when we ran it:

``` default
 10 ill of 1,000: 9 true and 49.5 false alarms -> ill if positive: 15%
100 ill of 1,000: 90 true and 45.0 false alarms -> ill if positive: 67%
300 ill of 1,000: 270 true and 35.0 false alarms -> ill if positive: 89%
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb#scrollTo=section-clinical-bioinformatics)

## One pill, two bodies.

The same pill, every twelve hours. In this body the medicine stays in the helpful range.

Each dose lifts the level and the body brings it down by a fixed share per hour, so we speak of a half-life. After about five half-lives of regular doses, what comes in equals what goes out. It is the basin from the lesson on models once more. The helpful range has two edges: below it the drug does too little, above it the harm begins.

> **Mirza: One coffee at five: I sleep like a stone, my neighbour paints the ceiling at midnight.**
>
> The same cup, two bodies. So never copy somebody’s dose, ask the doctor.

Some people carry a gene version that clears the drug slowly. It builds up and can harm them.

Many drugs are cleared by liver enzymes called cytochrome P450. The gene CYP2D6 comes in versions that do not work at all, and some people carry extra copies of the working one. If the clearance is half, the steady level is about double with the same pill. That is a dose problem, not a wrong drug.

> **Mirza: You pour in one cup every hour. In one house the sink drains well, in the other it is half blocked.**
>
> The same cup, the same hour, and only one kitchen is flooded. The cure is a smaller cup, not another drink.

Others clear it so fast that it hardly works. For some drugs, a genetic test already helps doctors choose the dose.

Sometimes the story is reversed. Codeine does little by itself; CYP2D6 turns it into morphine. A person with a silent gene gets no relief, and one with extra copies can get a dangerous amount from a normal dose. So “fast” and “slow” are good or bad only for a particular drug. Genes are also one part of the answer. Age, kidneys, other drugs and even grapefruit juice count too. Never change a dose on your own.

<img src="figures/dose-en.svg" style="width:62.0%" alt="The same dose in slow and fast bodies" />

``` python
import math

def level(half_life, dose=100, every=12, days=10, low=60, high=250):
    left = 0.5 ** (every / half_life)          # the share that stays until the next pill
    before = 0.0
    for _ in range(days * 24 // every):
        after = before + dose                  # just after the pill
        before = after * left                  # just before the next one
    if after > high:
        verdict = "too high"
    elif before < low:
        verdict = "too low before the next pill"
    else:
        verdict = "in the helpful range"
    return round(before), round(after), verdict

for name, half_life in [("usual", 12), ("slow", 24), ("fast", 4)]:
    print(name, "body:", level(half_life))

# Half the clearance, twice the average level
print("average level, usual and slow:",
      [round(100 / 12 / (math.log(2) / h)) for h in (12, 24)])
```

What it printed when we ran it:

``` default
usual body: (100, 200, 'in the helpful range')
slow body: (241, 341, 'too high')
fast body: (14, 114, 'too low before the next pill')
average level, usual and slow: [144, 289]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb#scrollTo=section-personalized-medicine)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Make the test wrong for only 1 healthy person in 1,000.**

  ``` default
  - specificity=0.95
  + specificity=0.999
  ```

  For the rare disease a positive result now means 90% instead of 15%. We did not touch how many ill people it finds.

  For something rare, false alarms decide everything. Ask for the specificity before you praise the sensitivity.

- **Give the model 12 degrees of freedom instead of 8.**

  ``` default
  - (1, 3, 8)
  + (1, 3, 12)
  ```

  On the points it saw, the error falls to 0.04. On the hidden ones it explodes to about 320.

  The number that looks best is the one that lies. This is why you must know which data a model has seen.

- **Make the circuit cheaper: cells without it grow only 2% faster.**

  ``` default
  - without *= 1.1
  + without *= 1.02
  ```

  After 100 generations 99% still carry it. At 10% it was only 7%.

  A design can be correct and still disappear, because evolution also reads it. Always count the cost of what you add.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/specialized-topics.ipynb) also runs in Jupyter. The files are in [`7-specialized-topics/code/`](https://github.com/arashabadi/patoq/tree/main/book/4-fields/7-specialized-topics/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4.

## Try it yourself

Find one published design, for example a small protein or a gene switch. Before you read the results, write down what would count as success.

Then compare it with the simplest thing that could have worked.

## Read the source

- [A Programmable Dual-RNA-Guided DNA Endonuclease in Adaptive Bacterial Immunity](https://doi.org/10.1126/science.1225829)

  Jinek and others. Science, 2012

  The paper that turned a bacterial defence into a tool.

- [A brief history of synthetic biology](https://doi.org/10.1038/nrmicro3239)

  Cameron, Bashor, Collins. Nature Reviews Microbiology, 2014

  How the field grew, told as a story.

- [Deep learning: new computational modelling techniques for genomics](https://doi.org/10.1038/s41576-019-0122-6)

  Eraslan and others. Nature Reviews Genetics, 2019

  Deep learning explained for people who know genes.

- [Medicine’s Uncomfortable Relationship With Math](https://doi.org/10.1001/jamainternmed.2014.1059)

  Manrai and others. JAMA Internal Medicine, 2014

  The positive test question, asked in a real hospital. Most answers were wrong.

- [CPIC: Clinical Pharmacogenetics Implementation Consortium](https://doi.org/10.1038/clpt.2010.279)

  Relling, Klein. Clinical Pharmacology & Therapeutics, 2011

  The group that turns gene results into dosing advice.

- [De novo design of protein structure and function with RFdiffusion](https://doi.org/10.1038/s41586-023-06415-8)

  Watson and others. Nature, 2023

  Proteins that never existed, designed by a model and tested in the lab.

### Tools, courses and books

This list is in English.

### Artificial Intelligence

See [Research in the AI era](https://arashabadi.github.io/patoq/en/research-directions.html) for recent evidence, competing perspectives and the implications for learning bioinformatics.

#### Key Concepts

- Machine Learning in Bioinformatics
- Deep Learning for Genomics
- Natural Language Processing
- Computer Vision in Biology
- Reinforcement Learning

#### Recommended Resources

- **Tools and Software**:
  - [TensorFlow](https://www.tensorflow.org/) - Deep Learning Framework
  - [PyTorch](https://pytorch.org/) - Machine Learning Library
  - [scikit-learn](https://scikit-learn.org/) - Machine Learning in Python
  - [Keras](https://keras.io/) - Deep Learning API
- **Learning Resources**:

### Clinical Bioinformatics

#### Key Concepts

- Clinical Genomics
- Precision Medicine
- Medical Imaging Analysis
- Clinical Decision Support
- Healthcare Data Integration

#### Recommended Resources

- **Tools and Software**:
  - [OMIM](https://www.omim.org/) - Online Mendelian Inheritance in Man
  - [ClinVar](https://www.ncbi.nlm.nih.gov/clinvar/) - Clinical Variants Database
  - [cBioPortal](https://www.cbioportal.org/) - Cancer Genomics
  - [Monarch Initiative](https://monarchinitiative.org/) - Disease Analysis
- **Learning Resources**:

### Agricultural Bioinformatics

#### Key Concepts

- Plant Genomics
- Crop Improvement
- Agricultural Metagenomics
- Plant-Microbe Interactions
- Agricultural Biotechnology

#### Recommended Resources

- **Tools and Software**:
  - [Ensembl Plants](https://plants.ensembl.org/) - Plant Genomics
  - [Gramene](https://www.gramene.org/) - Plant Comparative Genomics
  - [Phytozome](https://phytozome.jgi.doe.gov/) - Plant Genomics
  - [PlantGDB](http://www.plantgdb.org/) - Plant Genome Database
- **Learning Resources**:

### Synthetic Biology

#### Key Concepts

- DNA Synthesis
- Genetic Circuit Design
- Metabolic Engineering
- Cell-Free Systems
- Bioprinting

#### Recommended Resources

- **Tools and Software**:
  - [SnapGene](https://www.snapgene.com/) - Molecular Biology Software
  - [Benchling](https://www.benchling.com/) - Molecular Biology Platform
  - [iGEM](https://igem.org/) - Synthetic Biology Competition
  - [SynBioHub](https://synbiohub.org/) - Synthetic Biology Repository
- **Learning Resources**:

### Personalized Medicine

#### Key Concepts

- Pharmacogenomics
- Individualized Treatment
- Patient Stratification
- Biomarker Discovery
- Clinical Decision Making

#### Recommended Resources

- **Tools and Software**:
  - [PharmGKB](https://www.pharmgkb.org/) - Pharmacogenomics Knowledge Base
  - [CPIC](https://cpicpgx.org/) - Clinical Pharmacogenetics Implementation Consortium
  - [DGIdb](https://www.dgidb.org/) - Drug-Gene Interaction Database
  - [OncoKB](https://www.oncokb.org/) - Precision Oncology Knowledge Base
- **Learning Resources**:

### Environmental Bioinformatics & Epidemiology

#### Key Concepts

- Environmental Genomics
- Disease Surveillance
- Pathogen Tracking
- Environmental Monitoring
- Public Health Informatics

#### Recommended Resources

- **Tools and Software**:
  - [NCBI Pathogen Detection](https://www.ncbi.nlm.nih.gov/pathogens/) - Pathogen Analysis
  - [GISAID](https://www.gisaid.org/) - Global Initiative on Sharing All Influenza Data
  - [BV-BRC](https://www.bv-brc.org/) - Bacterial and Viral Bioinformatics Resource Center
  - [EpiCollect](https://five.epicollect.net/) - Field Data Collection
- **Learning Resources**:

### Biomolecular Engineering

#### Key Concepts

- Protein Engineering
- Enzyme Design
- Biomaterials
- Bioprocessing
- Metabolic Engineering

#### Recommended Resources

- **Tools and Software**:
  - [Rosetta](https://www.rosettacommons.org/) - Protein Structure Prediction
  - [FoldX](http://foldxsuite.crg.eu/) - Protein Design
  - [PyRosetta](https://www.pyrosetta.org/) - Python Interface to Rosetta
  - [Modeller](https://salilab.org/modeller/) - Protein Structure Modeling
- **Learning Resources**:

### Genetic Engineering

#### Key Concepts

- CRISPR-Cas9
- Gene Editing
- Genome Engineering
- Synthetic Biology
- Genetic Modification

#### Recommended Resources

- **Tools and Software**:
  - [CRISPOR](http://crispor.tefor.net/) - CRISPR Design Tool
  - [CHOPCHOP](https://chopchop.cbu.uib.no/) - CRISPR Target Design
  - [GuideScan](https://guidescan.com/) - CRISPR Guide RNA Design
- **Learning Resources**:


# Two photographs of a crowd. Who went where?

We cannot see it. But we can find the cheapest way it could have happened.

## Everything had to be carried.

In an [inscription from Susa](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dsf/), Darius lists what his palace was made of: cedar from Lebanon, gold from Sardis and Bactria, lapis lazuli from Sogdia, turquoise from Chorasmia, ivory from Kush and India.

> **Mirza: Six friends, two cars, one party. Who fetches whom, so that nobody drives in circles?**
>
> Everybody must arrive, and no car carries more than it has seats. The rest is only distance.

Imagine planning it. You know what is ready and what is needed. The question is what should go where, so that the total effort is as small as possible.

<img src="figures/charter-en.svg" style="width:62.0%" alt="Materials travelling to the palace at Susa" />

``` python
# What is ready, what is needed, and how far. The distances are rough and only for practice
ready  = {"Lebanon": 3, "Sardis": 4, "Bactria": 3}
needed = {"beams": 3, "gold": 4, "stone": 3}
road = {("Lebanon", "beams"): 1.2, ("Lebanon", "gold"): 1.9, ("Lebanon", "stone"): 2.4,
        ("Sardis", "beams"): 2.0,  ("Sardis", "gold"): 1.6,  ("Sardis", "stone"): 2.6,
        ("Bactria", "beams"): 2.8, ("Bactria", "gold"): 2.5, ("Bactria", "stone"): 1.7}

assert sum(ready.values()) == sum(needed.values()), "not enough goods, or too many"

plan = {("Lebanon", "beams"): 3, ("Sardis", "gold"): 4, ("Bactria", "stone"): 3}
print("effort:", round(sum(load * road[way] for way, load in plan.items()), 1))
```

What it printed when we ran it:

``` default
effort: 15.1
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/optimal-transport.ipynb#scrollTo=section-ot-start)

## Same goods, less road.

Three stores hold 3, 4 and 3 loads. Three sites need 3, 4 and 3. This plan works, but the roads cross and the total distance is large.

> **Mirza: Three bakeries, three schools. Who sends bread where, so that the vans drive least?**
>
> If two vans cross on the way and could swap their schools for a shorter drive, the plan is not the best one yet.

Drag to change the plan. Everybody still gets the right amount, and the distance falls. The cheapest plan is called optimal transport.

The total is simple: for every road, multiply the loads by the length, then add. A plan is allowed only if each store sends out exactly what it holds and each site receives exactly what it needs. Among all allowed plans the computer finds the one with the smallest total. In the best plan two roads never cross in a wasteful way: if swapping two deliveries made it shorter, the plan was not the best one yet.

A load may also be divided between two sites. The table that says how much goes from each store to each site is the transport plan.

<img src="figures/plan-en.svg" style="width:62.0%" alt="Two plans for the same delivery" />

``` python
stores, sites = [0, 4, 8], [1, 5, 9]              # places on a line
have, need = [3, 4, 3], [3, 4, 3]
cost = [[abs(a - b) for b in sites] for a in stores]

def total(plan):
    return sum(plan[i][j] * cost[i][j] for i in range(3) for j in range(3))

def plans(have, need):
    """Every allowed table of whole loads."""
    if len(have) == 1:
        yield [list(need)]
        return
    a, b, c = need
    for i in range(min(a, have[0]) + 1):
        for j in range(min(b, have[0] - i) + 1):
            k = have[0] - i - j
            if k <= c:
                for rest in plans(have[1:], [a - i, b - j, c - k]):
                    yield [[i, j, k]] + rest

everything = list(plans(have, need))
crossed = [[0, 0, 3], [0, 4, 0], [3, 0, 0]]
best = min(everything, key=total)
print(len(everything), "allowed plans")
print("crossed roads:", total(crossed))
print("cheapest:     ", total(best), best)
```

What it printed when we ran it:

``` default
65 allowed plans
crossed roads: 52
cheapest:      10 [[3, 0, 0], [0, 4, 0], [0, 0, 3]]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/optimal-transport.ipynb#scrollTo=section-the-cheapest-plan)

## Now the goods are cells.

Reading the [RNA](https://www.genome.gov/genetics-glossary/RNA-Ribonucleic-Acid) of a cell usually destroys it. So on Monday we measure some cells, and on Friday we measure others. No cell appears twice.

> **Mirza: You have a school photo from September and one from June, without names. Who is who?**
>
> You join the faces that changed least. Mostly you are right. The boy who grew a beard is matched with the wrong name.

[Optimal transport](https://doi.org/10.1016/j.cell.2019.01.006) joins the two days at the lowest total change. Each line says: these two are alike enough to be connected.

The “road” here is not a distance in the body. It is how different two cells are in their genes, usually measured after PCA. This choice decides the answer. If the cell cycle is the strongest pattern in your data, the plan will happily pair dividing cells with dividing cells and ignore the change you care about. Look at the plan with another cost before you believe it.

Remember what it is: a sensible guess. Nobody watched these cells move. If the cells took a strange road, this method cannot know.

How can we check such a guess? Hide a day. Measure Monday, Wednesday and Friday, build the plan from Monday to Friday only, and ask where the cells should be on Wednesday. Then compare with the real Wednesday. Better still, mark the cells with a heritable barcode, so that relatives can be recognised later. A plan that agrees with real family trees has earned some trust.

<img src="figures/days-en.svg" style="width:62.0%" alt="Cells measured on two different days" />

``` python
from itertools import permutations

import numpy as np

rng = np.random.default_rng(2)

# Five cells on Monday, five others on Friday, each with two genes. They drifted by (3, 1)
monday = rng.uniform(0, 10, (5, 2))
hidden_order = rng.permutation(5)
friday = (monday + [3, 1] + rng.normal(0, 0.3, (5, 2)))[hidden_order]

cost = ((monday[:, None] - friday[None, :]) ** 2).sum(axis=2)
best = min(permutations(range(5)), key=lambda p: sum(cost[i, j] for i, j in enumerate(p)))
truth = tuple(int(q) for q in np.argsort(hidden_order))

print("the plan: ", best)
print("the truth:", truth)
print("right pairs:", sum(a == b for a, b in zip(best, truth)), "of 5")
# In a real experiment nobody can print the second line
```

What it printed when we ran it:

``` default
the plan:  (0, 4, 2, 1, 3)
the truth: (0, 4, 2, 1, 3)
right pairs: 5 of 5
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/optimal-transport.ipynb#scrollTo=section-cells-on-two-days)

## One match, or many?

A strict plan gives almost every cell a single partner. It looks very sure of itself.

> **Mirza: “It is surely Ali” and “it is Ali or Reza” can come from the same blurry photo. The second one is more honest.**
>
> A little doubt helps. If you say “it could be anybody”, you have said nothing. The amount of doubt is your choice.

Drag to let the plan spread. Now each cell has several possible partners. This is faster to compute, and often more honest. The method is called Sinkhorn.

Sinkhorn works like two people straightening a table. One corrects every row so that it adds up to what the stores hold, the other corrects every column to what the sites need. Each spoils the other’s work a little, but less and less, and after enough rounds both are right. These steps are plain multiplications, so a graphics card does them very fast, even for tens of thousands of cells.

Too much spread, and everything is joined to everything. The amount is your choice, so write it down.

<img src="figures/blur-en.svg" style="width:62.0%" alt="From one sure match to many possible ones" />

``` python
import numpy as np

have = np.array([0.3, 0.4, 0.3])
need = np.array([0.3, 0.4, 0.3])
cost = np.array([[1, 5, 9], [3, 1, 5], [7, 3, 1]], float)

def sinkhorn(cost, have, need, spread, rounds=2000):
    k = np.exp(-cost / spread)
    u = np.ones(len(have))
    for _ in range(rounds):
        v = need / (k.T @ u)          # make every column right
        u = have / (k @ v)            # make every row right
    return u[:, None] * k * v[None, :]

for spread in (0.3, 2, 50):
    plan = sinkhorn(cost, have, need, spread)
    print(f"spread {spread}: total cost {(plan * cost).sum():.2f}")
    print(plan.round(2))
```

What it printed when we ran it:

``` default
spread 0.3: total cost 1.00
[[0.3 0.  0. ]
 [0.  0.4 0. ]
 [0.  0.  0.3]]
spread 2: total cost 1.79
[[0.23 0.05 0.01]
 [0.06 0.28 0.05]
 [0.   0.06 0.23]]
spread 50: total cost 3.60
[[0.1  0.12 0.09]
 [0.12 0.16 0.12]
 [0.08 0.12 0.1 ]]
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/optimal-transport.ipynb#scrollTo=section-how-sure)

## Cells do not keep still. They divide.

The green group divided and is now three times larger. If the plan is not told, it must fill the gap with orange cells. It invents a change that never happened.

> **Mirza: On Monday two cats, on Friday five. Nobody bought a cat, and no dog has become one.**
>
> There were kittens. Tell the plan about kittens, or it will look for the dog.

Allow growth, and the false road disappears. Before you believe a map of cell fates, ask how it treats birth and death.

In practice you give each cell a growth weight: how many descendants you expect until the second day. It can come from genes of division and death, or better from counting cells in the dish. Another way lets the sums be a little wrong for a price, called unbalanced transport. Be honest about the weak point: the two snapshots alone cannot separate “these cells divided” from “those cells turned into them”.

<img src="figures/growth-en.svg" style="width:62.0%" alt="A group of cells that divides" />

``` python
import numpy as np

# Two kinds. The green one divided and is now three times larger
before = np.array([50, 50])          # green, orange
after  = np.array([150, 50])
cost = np.array([[0, 9], [9, 0]], float)

def sinkhorn(have, need, spread=0.5, rounds=500):
    have, need = have / have.sum(), need / need.sum()
    k = np.exp(-cost / spread)
    u = np.ones(2)
    for _ in range(rounds):
        v = need / (k.T @ u)
        u = have / (k @ v)
    return u[:, None] * k * v[None, :]

for name, growth in (("growth forgotten", [1, 1]), ("growth told", [3, 1])):
    plan = sinkhorn(before * growth, after)
    print(f"{name}: orange cells that seem to turn green: {plan[1, 0] / plan[1].sum():.0%}")
```

What it printed when we ran it:

``` default
growth forgotten: orange cells that seem to turn green: 50%
growth told: orange cells that seem to turn green: 0%
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/optimal-transport.ipynb#scrollTo=section-cells-divide)

## Go deeper

Six parts written with Hamid, from the first idea to the tools. Open one and move the slider. Nothing is graded.

### Part 1 · What is being transported?

#### Start with cellular dynamics

We begin with a practical obstacle: sequencing usually destroys the measured cell. Cells sampled before and after differentiation or treatment are therefore often unpaired snapshots. A cell state is a representation of measured features, not necessarily a stable cell type. OT searches for distributional correspondences under a chosen cost and constraints. Time, perturbation, spatial reconstruction and cross-modality integration are different tasks; a good correspondence in one task does not validate the others.

#### Permutation: the restricted assignment case

With n equally weighted source and target points, a permutation matches each source once and uses each target once. Three points have six possible assignments. This special case is a useful first exercise, but cells need not have equal counts or one-to-one biological fates. For n equally weighted sources, averaging their assigned costs is the same as weighting each by 1/n.

#### Pushforward: a map must deliver the prescribed masses

A map T assigns each source point to one target. The condition T#μ=ν means that the source distribution μ, after mapping, equals the specified target distribution ν; \# denotes pushforward. Several sources may share a target only if their masses add to its required mass. Being a function is not enough for feasibility. In the new experiment, three sources each weigh 1/3, while two targets require 2/3 and 1/3. Route sources yourself and check both totals.

#### Coupling: joint mass versus a conditional fraction

A nonnegative matrix P may split the mass of a source among targets. Its row sums equal source masses a and its column sums equal target masses b in balanced OT. Pij is joint mass; Pij/ai is the fraction conditional on source i, when ai\>0. Thus a source of mass 0.5 sending 70% toward one target contributes 0.35 to P, not 0.7. Splitting represents distributional allocation, not a physical cell breaking apart.

#### Correction: optimal means a complete feasible plan

For pair costs 3 and 5 with equal weights, the plan costs (3+5)/2=4. Neither 3 nor 1.5 is the optimum merely because it is a small individual contribution. For conditional weights 0.7 and 0.3, the row-conditional expected cost is 0.7×3+0.3×5=3.6; multiply by the source mass for its contribution to the global objective. Optimality requires comparing complete feasible plans. Euclidean and squared-Euclidean costs are different choices, not interchangeable notation.

#### A cheap pair or a low-cost plan?

Start with cells measured on two different days. Destructive measurements generally do not retain paired cell identities. OT models correspondences between distributions under specified costs and constraints; correspondence is not observed fate. For equally weighted populations of equal size, a permutation gives a one-to-one assignment. With n=3 there are six permutations; compare complete plans, not isolated cheap edges.

**The total cost of a plan**

``` math
L = \sum_{i,j} P_{ij} C_{ij}
```

For every road: the load times the price of the road. Then add up all roads.

- $`P_{ij}`$: How much goes from source i to target j. It is never negative: nobody carries minus two boxes.
- $`C_{ij}`$: What it costs to bring one unit from i to j, for example the distance.
- $`P_{ij} C_{ij}`$: Two letters side by side mean “times”: the cost of this one road.
- $`\sum_{i,j}`$: Add up over every source i and every target j. No road is forgotten.
- $`L`$: The whole bill. Its unit is the unit of the cost times the unit of the load.

#### Mass, pushforward and coupling

A Monge map sends each source point to one target and must push the source measure to the prescribed target: T#μ=ν. Many-to-one mapping is possible only when target masses permit it; an arbitrary function need not be feasible. A coupling can split mass across targets. Pᵢⱼ is joint mass; conditional target probability is Pᵢⱼ/aᵢ for positive aᵢ. Splitting does not mean physically dividing a cell.

**From loads to shares**

``` math
q_{j|i} = \frac{P_{ij}}{a_i}
```

Where does the load of one source go? Look at one row of the table and turn it into shares.

- $`P_{ij}`$: The load from source i to target j, as it stands in the table.
- $`a_i`$: Everything that source i has to give. It must be more than zero.
- $`q_{j|i}`$: The share of j, given that we start at i. Read the bar as “if we begin at”.

### Part 2 · Solvers, duality and Brenier

#### Separate a problem, an algorithm and a theorem

The Hungarian algorithm solves an assignment problem. The Kantorovich formulation optimizes over couplings; it is not itself an algorithm. Network simplex is one solver for the finite linear transport problem. Entropically regularized transport is a modified objective commonly solved with Sinkhorn iterations. Brenier’s theorem characterizes an optimal map under assumptions; it is not a final software step that makes any problem convex.

#### Duality: fewer variables does not erase constraints

The finite primal has n×m coupling entries. Its dual uses source potentials f and target potentials g, with n+m values, but must satisfy fi+gj≤Cij for every source–target pair. One thousand points on each side therefore give 2,000 potential values and potentially a million pairwise constraints. A feasible dual objective is a lower bound on the primal minimum; an infeasible dual value is not. Runtime and memory depend on how the solver represents and evaluates the problem.

#### Brenier: a convex potential, not downhill cell motion

For quadratic transport in Euclidean space, the standard existence/uniqueness result assumes finite second moments and an absolutely continuous source distribution. The optimal map is the gradient of a convex potential, up to source-almost-everywhere equivalence. The gradient maps coordinates; it is not a statement that a cell follows a downhill trajectory. The potential must also push the source to the desired target. A finite empirical cloud alone does not automatically satisfy the theorem’s continuum assumptions.

#### The Gaussian example makes the distinction visible

In the new scalar experiment, X follows a standard normal distribution and T(x)=αx+1. Both α and −α produce target mean 1 and variance α². Yet for negative α the map reverses order and costs more than the increasing map with slope \|α\|. The potential is φ(x)=αx²/2+x, with derivative T and curvature α. In multiple dimensions, a quadratic potential yields Ax+b only for symmetric A; convexity requires A positive semidefinite. Nondegenerate Gaussian-to-Gaussian OT uses the covariance-compatible positive-definite choice. Arbitrary mean matching does not determine A.

#### A cheap pair or a low-cost plan?

Start with cells measured on two different days. Destructive measurements generally do not retain paired cell identities. OT models correspondences between distributions under specified costs and constraints; correspondence is not observed fate. For equally weighted populations of equal size, a permutation gives a one-to-one assignment. With n=3 there are six permutations; compare complete plans, not isolated cheap edges.

**The total cost of a plan**

``` math
L = \sum_{i,j} P_{ij} C_{ij}
```

For every road: the load times the price of the road. Then add up all roads.

- $`P_{ij}`$: How much goes from source i to target j. It is never negative: nobody carries minus two boxes.
- $`C_{ij}`$: What it costs to bring one unit from i to j, for example the distance.
- $`P_{ij} C_{ij}`$: Two letters side by side mean “times”: the cost of this one road.
- $`\sum_{i,j}`$: Add up over every source i and every target j. No road is forgotten.
- $`L`$: The whole bill. Its unit is the unit of the cost times the unit of the load.

#### Kantorovich, the dual and Brenier

Kantorovich is a formulation; network simplex is a solver and Hungarian solves assignment. Dual potentials satisfy fᵢ+gⱼ≤Cᵢⱼ. Having n+m potentials may still leave nm constraints or cost evaluations; fewer variables do not guarantee cheap computation. Under the required assumptions, including an absolutely continuous source and finite second moments, quadratic-cost OT admits an optimal map that is a convex-potential gradient. Brenier is not an algorithm that turns every problem into a bowl. An affine Gaussian map is a special case, not a consequence of using multiple genes. For example, the convex φ(x)=x²/2+2x has gradient T(x)=x+2, illustrating a translation rather than all distributions. In multiple dimensions, φ(x)=xᵀAx/2+bᵀx has gradient Ax+b for symmetric positive-semidefinite A; an arbitrary matrix does not provide that guarantee.

**Every pair must keep this rule**

``` math
f_i + g_j \le C_{ij}
```

A carrier asks a price at the door and a price at the goal. Together they may not cost more than driving yourself.

- $`f_i`$: The price at source i. It is a number we choose, in the same unit as the cost.
- $`g_j`$: The price at target j, chosen in the same way.
- $`C_{ij}`$: What it costs to do this one trip yourself.
- $`\le`$: Less than or equal. If one single pair breaks it, the whole price list is worth nothing.

### Part 3 · Sinkhorn and an unseen cell

#### What entropy changes

The regularized problem minimizes transport cost plus ε times an entropy-related penalty, under marginal constraints. For positive ε and finite costs, its kernel has entries exp(−Cij/ε); alternating row/column scalings produce P=diag(u)Kdiag(v). ε is a regularization strength, not “the entropy” or a truth score. A solution to this modified problem is not simply an unfinished exact solution of the unregularized problem. Small ε often sharpens the plan but can worsen numerical conditioning.

#### Check the arithmetic before interpreting the model

For A=(1,2), X=(2,2) and Y=(4,5), Euclidean costs are 1 and √18≈4.243, rather than 1 and 5. Squared distances would be 1 and 18. Changing this convention changes the meaningful scale of ε. Always inspect marginal residuals and numerical stability. The existing Sinkhorn lab reports residuals and the linear transport cost separately from the full regularized objective.

#### An existing matrix has no row for tomorrow’s cell

A coupling describes its fitted source and target supports. It does not by itself define a prediction rule for a new feature vector. One extension uses learned dual potentials and a specified cost to compute normalized target weights at a new x, then a weighted target mean. The new experiment shows this calculation with two equal target masses, zero toy potentials and a half-squared cost. It illustrates a formula, not a fitted OT map. Even a valid extension may average incompatible states or extrapolate poorly.

#### What an input-convex network contributes

An input-convex neural network constrains its architecture and weights so a scalar output is convex with respect to designated inputs. Its gradient can parameterize a candidate transport map for a suitable quadratic-cost formulation. Convexity with respect to inputs is different from convexity of the training problem in network parameters. Distribution matching, optimization and validation are still necessary. A learned map may be evaluated on unseen cells, but held-out donors, conditions and doses are stronger tests than randomly splitting cells from the same donors.

#### Sinkhorn and ε: smoothness, not truth

Entropic OT solves a different objective: transport cost plus εΣP(logP−1). For positive ε, K=exp(−C/ε) and P=diag(u)Kdiag(v); scaling enforces marginals. ε is regularization strength, not entropy itself. Smaller ε can concentrate a plan and make computation harder, but does not guarantee biological correctness. Features, costs, sampling and model assumptions still matter. For A=(1,2), X=(2,2), Y=(4,5), Euclidean costs are 1 and √18≈4.243; squared-distance costs are 1 and 18. Do not mix these cost definitions.

**The table Sinkhorn starts from**

``` math
K_{ij} = \exp(-\frac{C_{ij}}{\varepsilon})
```

Turn every cost into a liking: cheap roads get a number near 1, expensive ones a number near 0.

- $`C_{ij}`$: The cost of the road from i to j.
- $`\varepsilon`$: Epsilon: how relaxed we are. Large, and all roads look alike. Small, and only the cheapest counts.
- $`-\frac{C_{ij}}{\varepsilon}`$: The minus makes sure that a high cost gives a small number.
- $`\exp`$: The exponential function. Whatever goes in, something above zero comes out.
- $`K_{ij}`$: The start of the plan, not the plan. The rows and columns are still stretched until the sums fit.

#### A new cell and an estimated map

A finite P covers observed supports only. New inputs need an extension rule, re-solving or an estimated map. Barycentric projection gives a conditional target average, which may lie between real states. Convex-potential networks and conditional maps are approaches to estimating T, but Kantorovich→Sinkhorn→Brenier is not an automatic recipe for a valid map on every new cell. Out-of-sample validity must be tested.

**Somewhere between two places**

``` math
T(x) = w \times 1 + (1 - w) \times 5
```

Half your heart is at home, half at work. On average you live on the road, and nobody lives there.

- $`x`$: The source we start from.
- $`w`$: The weight of the first target, between 0 and 1.
- $`w \times 1`$: The first target stands at place 1, so it adds w times 1.
- $`1 - w`$: What is left for the second target. Both weights together make 1.
- $`(1 - w) \times 5`$: The second target stands at place 5.
- $`T(x)`$: T is the map, x goes in, a place comes out. It may be a place where no cell was ever seen.

### Part 4 · Unequal mass and different modalities

#### Balanced does not mean equal cell counts

Balanced OT requires equal total source and target mass, not equal point counts, equal mass for each cell or ai=bj for every pair. Three source cells and five target cells can each represent a probability distribution of total mass one. Normalizing snapshots removes information about absolute population growth unless that information is supplied separately. Sampling efficiency, migration and cell loss can also alter observed proportions.

#### Partial and unbalanced are different models

Partial OT transports a specified amount m while allowing some mass to remain unmatched; row and column totals are bounded by available masses. Unbalanced OT instead relaxes marginal equality, for example with τa·KL(P1\|a)+τb·KL(Pᵀ1\|b). Here 1 is an all-ones vector; P1 and Pᵀ1 collect row and column totals. The generalized KL for nonnegative masses sums r log(r/a)−r+a, with appropriate zero conventions. Its penalty strengths control tolerance to marginal mismatch; they do not directly estimate proliferation or apoptosis rates. Entropic regularization is a separate optional choice.

#### GW compares relations within each modality

RNA expression and methylation fractions do not automatically occupy one comparable feature space. Gromov–Wasserstein compares within-modality distances and weights mismatches between distance pairs through a coupling. Its result depends on feature construction, normalization and the chosen internal metrics. Similar geometry can leave multiple equally good alignments, as the three-point reversal lab shows. A geometric correspondence does not establish that methylation caused a gene-expression change or identify a regulatory element on its own.

#### A transport subproblem does not convexify all of GW

The usual GW objective is nonconvex in the coupling. Algorithms can solve a sequence of simpler transport subproblems, sometimes entropically regularized, but Sinkhorn does not turn the full objective into a globally convex problem. Initialization, convergence checks and alternative alignments matter. Fused formulations can combine cross-modal feature information with relational geometry when that feature comparison is justified.

#### Image coordinates need calibration and biological anchors

Centers (100,200) and (110,200) are ten pixels apart. With isotropic calibration 0.5 μm/pixel, the distance is 5 μm. This conversion changes units; it does not turn transcriptomic similarity into physical distance. Segmentation, tissue orientation, distortion and registration affect coordinates. Mapping dissociated cells to an image requires biological or structural assumptions and preferably independent anchors. Nearby gene-expression states need not occupy nearby tissue positions.

#### Balanced, unbalanced and partial

Balanced OT requires equal total mass, not equal cell counts or identical individual weights. Three-cell and five-cell populations can each normalize to mass one. Unbalanced OT penalizes marginal deviations; partial OT transports a specified amount subject to marginal inequalities. They are not synonyms. Growth and death can motivate unbalanced models, but sampling differences also change apparent mass; a KL penalty alone does not identify division or death.

**How much is carried in this one example**

``` math
p = \exp(\frac{\tau \ln 2 - 1}{2 \tau})
```

One source with 1, one target with 2, a road of price 1. Leaving something behind also has a price.

- $`\tau`$: Tau: how much a wrong sum hurts. A large tau forces the sums to fit.
- $`\ln 2`$: It comes from the numbers of this example: source 1 times target 2 is 2.
- $`\tau \ln 2 - 1`$: The wish to fit both sums, minus the price of the road, which is 1.
- $`2 \tau`$: Two penalties, one for each side: that is the 2.
- $`\exp`$: The way back from the logarithm to a real load.
- $`p`$: The load that really travels. Only for this example, not a general solution.

#### Multi-omics and Gromov–Wasserstein

When features are not commensurate, direct RNA-to-methylation distances are not automatically meaningful. GW compares within-space distance structures; FGW can add shared feature information. General GW is nonconvex; a Sinkhorn subproblem does not make it globally convex. Structural symmetry can produce equivalent alignments. Autoencoder latent spaces need evaluation; neither embedding similarity nor alignment alone establishes regulation or epigenetic causation.

**Compare who is near whom**

``` math
D = \frac{1}{9} \sum_{i,j} (d_{ij} - e_{\pi(i) \pi(j)})^2
```

Two maps of one town, without names. Friends who live close on one must live close on the other.

- $`d_{ij}`$: The distance between points i and j in the first group.
- $`\pi`$: Pi here is a pairing, not 3.14: π(i) says who on the other side belongs to i.
- $`e_{\pi(i) \pi(j)}`$: The distance between the partners of i and j in the second group.
- $`(d_{ij} - e_{\pi(i) \pi(j)})^2`$: How badly the two distances disagree. The square makes every disagreement count as positive.
- $`\sum_{i,j}`$: Three points give nine ordered pairs i and j. Add all nine.
- $`\frac{1}{9}`$: Nine pairs, so divide by nine: the mean.
- $`D`$: The mean disagreement of this pairing. The best pairing has the smallest D.

### Part 5 · Paths, lineage and prediction

#### Dynamic transport adds a constrained path

A static coupling joins endpoint distributions. A dynamic formulation describes a density ρt and velocity vt over time, minimizing an integrated mass-weighted squared speed. The balanced continuity equation links density changes to spatial flow and conserves total mass; boundary distributions must also match. Arbitrarily choosing velocities and integrating them does not guarantee a feasible solution. Birth/death extensions need additional terms or assumptions. Here state-space velocity need not be literal movement through tissue.

#### Recalculate the two-interval example

The illustrative weighted speed term is 0.5×6²+0.3×2²=19.2 in the first interval. In the second it is 0.5×0.4²+0.3×0.2²=0.092, not 9.2. With each interval of length 3, the sum is 19.2×3+0.092×3=57.876. These weights total 0.8, so the calculation is a selected contribution, not a normalized two-cell population unless redefined. Correct arithmetic still does not verify continuity, endpoint distributions or optimality. The earlier dynamic lab instead uses an explicitly defined unit mass and fixed displacement.

#### A Schrödinger bridge is not an added error percentage

A Schrödinger bridge searches for a stochastic path distribution close to a specified reference process, subject to endpoint-distribution constraints. Its connection to entropy-regularized OT depends on the reference kernel and conventions. A Brownian reference introduces diffusion; stronger diffusion is a changed modeling assumption, not automatically more realistic biology. The new lab is only a one-dimensional Brownian bridge between fixed endpoints: mean 6t and variance σ²t(1−t). Its shaded band is mean ±2 standard deviations of that toy process, not a fitted confidence interval or a solved population bridge.

#### Fate correspondence and lineage ancestry are different

Another question is lineage reconstruction and the relatively stereotyped development of C. elegans. Lineage information can constrain transport when a lineage tree or tracing measurements are supplied; that is different from discovering ancestry from expression similarity alone. A known developmental program provides information unavailable in many disease samples. Keep observed ancestry, inferred fate probabilities and transported expression trends separately labeled. Even adding time points does not remove every ambiguity in an unpaired design.

#### Predicting a new patient needs a test of generalization

A model trained on untreated and treated populations from patients A and B can output a prediction for patient C, but producing that output does not establish its accuracy. Genetic background, treatment history, dose, sampling and batch effects may shift the problem. Reserve independent donors or conditions for evaluation, compare simple baselines and examine population-level and subgroup errors. Predictions of response, growth or death remain conditional on the model and data; they do not replace experimental or clinical validation.

#### Three integration strategies, not a single universal recipe

A shared-latent approach uses modality-specific encoders to represent measurements in comparable coordinates; decoders and other objectives constrain what is retained. GW instead compares relational geometry without requiring identical observed features. Hybrid methods can combine representation learning with transport or geometric constraints, including partial transport when overlap is incomplete. GW is not synonymous with partial matching, and two separately trained autoencoders do not automatically produce aligned latent coordinates. Evaluate whether biology is retained rather than whether a plot merely looks mixed.

#### Time, action and the Schrödinger bridge

In quadratic dynamic OT, density and velocity obey a continuity constraint, and action integrates mass×squared speed over time. An inferred path between snapshots is not an observed cell movie. In the group arithmetic, 0.5×0.4²+0.3×0.2² equals 0.092; two intervals of length 3 give 57.876. This arithmetic alone does not solve OT. A Schrödinger bridge is a stochastic inference problem relative to a reference process with marginal constraints, not simply an error percentage or biological-realism knob.

**Slow is cheaper**

``` math
A = T v^2 = \frac{36}{T}
```

The same road, more time. Whoever starts early does not have to run.

- $`T`$: How long the trip takes. You choose it, and it must be more than zero.
- $`v`$: The steady speed. For a road of 6 it is 6 divided by T.
- $`v^2`$: Speed counts twice: twice as fast costs four times as much.
- $`T v^2`$: The cost of each moment, times how many moments there are.
- $`\frac{36}{T}`$: Put v = 6/T inside, and this is left. 36 is 6 times 6.
- $`A`$: The action: the whole effort of the trip, for a load of 1.

#### Drugs, fate and multiple possible explanations

Consider populations A and B before and after treatment, such as states associated with pAKT and pERK. An abundance shift from 60/40 to 40/60 alone does not identify which cells changed state. Multiple couplings produce the same marginals. Costs and priors can favor one; resistance, pathway switching and drug causality are not automatically established. Perturbation prediction and precision-medicine applications need held-out patients or perturbations; experimental validation is not replaced by assumption.

**Many plans, the same sums**

``` math
P = \begin{matrix} t & 0.6 - t \\ 0.4 - t & t \end{matrix}
```

You know how many people left each house and arrived at each party. You still do not know who went where.

- $`t`$: The one number you may choose, between 0 and 0.4. The rest follows.
- $`0.6 - t`$: The first row must add up to 0.6. So this is what is left there.
- $`0.4 - t`$: The first column must add up to 0.4.
- $`P`$: The plan: rows are the two states before the treatment, columns the two states after it.

#### Multi-omics and Gromov–Wasserstein

When features are not commensurate, direct RNA-to-methylation distances are not automatically meaningful. GW compares within-space distance structures; FGW can add shared feature information. General GW is nonconvex; a Sinkhorn subproblem does not make it globally convex. Structural symmetry can produce equivalent alignments. Autoencoder latent spaces need evaluation; neither embedding similarity nor alignment alone establishes regulation or epigenetic causation.

**Compare who is near whom**

``` math
D = \frac{1}{9} \sum_{i,j} (d_{ij} - e_{\pi(i) \pi(j)})^2
```

Two maps of one town, without names. Friends who live close on one must live close on the other.

- $`d_{ij}`$: The distance between points i and j in the first group.
- $`\pi`$: Pi here is a pairing, not 3.14: π(i) says who on the other side belongs to i.
- $`e_{\pi(i) \pi(j)}`$: The distance between the partners of i and j in the second group.
- $`(d_{ij} - e_{\pi(i) \pi(j)})^2`$: How badly the two distances disagree. The square makes every disagreement count as positive.
- $`\sum_{i,j}`$: Three points give nine ordered pairs i and j. Add all nine.
- $`\frac{1}{9}`$: Nine pairs, so divide by nine: the mean.
- $`D`$: The mean disagreement of this pairing. The best pairing has the smallest D.

### Part 6 · Tools and applications

#### Choose a tool from the mathematical task

Four useful tools are POT, OTT, GeomLoss and moscot. POT offers a broad collection of transport solvers and examples; OTT-JAX emphasizes differentiable computations in JAX; GeomLoss provides differentiable geometric losses with efficient kernel reductions; moscot organizes transport problems around omics workflows, including temporal, lineage-informed, spatial and multimodal tasks. These are overlapping roles, not interchangeable APIs or a guarantee that every model in the Primer runs unchanged. Pin versions and check the specific solver’s documentation.

#### A laptop pilot is a good first experiment

Begin with a small synthetic problem with a known answer, then a documented subset of public data. One n×m float64 array needs 8nm bytes; a full run may hold costs, couplings, buffers and gradients. GPU needs depend on method and scale, not the word “OT”. Low-rank or kernel-based methods can avoid some dense storage but change computation and sometimes the admissible model. The book’s browser examples are small calculations, not timings or memory benchmarks for these libraries.

#### Distance, plan and map answer different questions

A scalar transport value summarizes a difference between distributions under a specified cost. A plan describes modeled allocation between sampled states. A map supplies a rule to transform inputs, with out-of-sample behavior requiring justification. Not every arbitrary optimal cost is a Wasserstein metric; for a p-Wasserstein distance, use an appropriate metric ground cost raised to p and take the pth root of the optimum. A score ranking drugs by distributional change does not rank clinical benefit, selectivity or toxicity.

#### The pAKT/pERK example: what the counts cannot tell us

Consider an example that compares state A changing from 60 to 40 cells and B from 40 to 60. With normalized masses, every P=\[\[t,0.6−t\],\[0.4−t,t\]\] for 0≤t≤0.4 has those margins. At t=0.4, net change can be represented by 20 A→B and no B→A; at t=0.3 it can be represented by 30 A→B and 10 B→A. Counts alone cannot select one. Even a fitted plan suggesting pAKT-high→pERK-high requires functional, temporal or perturbational evidence before claiming pathway switching or drug resistance. Growth, death and sampling offer additional explanations.

#### Application examples and the boundary of this lesson

Applications include ranking perturbations, before/after cluster relationships, a comparison involving 35 drugs and feature-based similarity. Our new ranking lab uses three synthetic one-point populations so you can isolate the role of feature weights. It does not recreate the original study or establish the efficacy of any treatment. Additional article panels without supplied explanatory notes are outside this teaching coverage; the original figures are not reproduced.

#### From a tiny example to POT, OTT, GeomLoss and moscot

POT supplies OT solvers, OTT JAX-based tools, GeomLoss geometric losses and moscot omics applications. Check actual APIs and compatible versions before execution. One dense n×m float64 array alone needs 8nm bytes; costs, plans, gradients and copies add memory. Implicit, low-rank and minibatch approaches have different contracts and tradeoffs.

**The memory of one full table**

``` math
M = \frac{8 n m}{2^{30}}
```

Every number needs a small box of eight bytes. Count the boxes.

- $`n`$: The number of sources: the rows of the table.
- $`m`$: The number of targets: the columns.
- $`8`$: Eight bytes for one number of the type float64.
- $`2^{30}`$: The bytes in one GiB: a little more than a billion.
- $`M`$: The memory in GiB, only for this one table. A solver needs more than one.

#### Drugs, fate and multiple possible explanations

Consider populations A and B before and after treatment, such as states associated with pAKT and pERK. An abundance shift from 60/40 to 40/60 alone does not identify which cells changed state. Multiple couplings produce the same marginals. Costs and priors can favor one; resistance, pathway switching and drug causality are not automatically established. Perturbation prediction and precision-medicine applications need held-out patients or perturbations; experimental validation is not replaced by assumption.

**Many plans, the same sums**

``` math
P = \begin{matrix} t & 0.6 - t \\ 0.4 - t & t \end{matrix}
```

You know how many people left each house and arrived at each party. You still do not know who went where.

- $`t`$: The one number you may choose, between 0 and 0.4. The rest follows.
- $`0.6 - t`$: The first row must add up to 0.6. So this is what is left there.
- $`0.4 - t`$: The first column must add up to 0.4.
- $`P`$: The plan: rows are the two states before the treatment, columns the two states after it.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/optimal-transport.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Tell the plan the wrong growth: 2 instead of 3.**

  ``` default
  - ("growth told", [3, 1])
  + ("growth told", [2, 1])
  ```

  It now invents a change for 25% of the orange cells. With the right number it was 0%.

  The method gave no warning. A wrong assumption travels silently into the answer, so write down every one you make.

- **Let the cells change much more between the two days.**

  ``` default
  - rng.normal(0, 0.3, (5, 2))
  + rng.normal(0, 8, (5, 2))
  ```

  The plan looks just as complete and tidy, but only 3 of its 5 pairs are true.

  A cheap plan is not a true one. In a real experiment you never see the second line, so you need another check.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/optimal-transport.ipynb) also runs in Jupyter. The files are in [`1-optimal-transport/code/`](https://github.com/arashabadi/patoq/tree/main/book/5-deeper/1-optimal-transport/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4.

## Read the source

- [Optimal-Transport Analysis of Single-Cell Gene Expression Identifies Developmental Trajectories in Reprogramming](https://doi.org/10.1016/j.cell.2019.01.006)

  Schiebinger and others. Cell, 2019

  The study that brought this idea to cells.

- [Optimal transport for single-cell and spatial omics](https://doi.org/10.1038/s43586-024-00334-2)

  Bunne and others. Nature Reviews Methods Primers, 2024

  A full guide for biologists.

- [Computational Optimal Transport](https://doi.org/10.1561/2200000073)

  Peyré, Cuturi. Foundations and Trends in Machine Learning, 2019

  The standard book. [Free online](https://optimaltransport.github.io/book/).

### The four basic ideas, in words

**State.** What you measured in one cell. If gene one is 2 and gene two is 5, the state is (2, 5).

**Weight.** The share of the crowd that a cell stands for. With four equal cells, each one is a quarter. Books call it mass, but nobody used a scale.

**Cost.** The number we choose for how hard it is to go from one state to another, often the distance. It is our choice, not a law of the cell.

**Plan.** A table that says how much weight goes from each start to each end. Optimal transport finds the cheapest table that uses everything. It is a good guess about who became whom, not a film of the cells.

### Words for the harder parts

- **Variance:** how spread out the numbers are around their average.
- **Gradient:** the direction in which something grows fastest, like the steepest way up a hill.
- **Convex:** shaped like a bowl. A ball always rolls to the same bottom.
- **Potential:** a helper function whose slope gives the arrows. It is not the energy of the cell.
- **Normal distribution:** the bell shape.

### More to read, and tools

- [Optimal transport for single-cell and spatial omics](https://doi.org/10.1038/s43586-024-00334-2) The review that guided the order of this page (Bunne and others, 2024). We used our own words, numbers and pictures.
- [Computational Optimal Transport](https://optimaltransport.github.io/book/) A free book by Peyré and Cuturi, with the mathematics.
- [Python Optimal Transport](https://pythonot.github.io/quickstart.html) Start here if you want to run it.
- [moscot](https://moscot.readthedocs.io/en/stable/) Made for single cells, through time and in space.
- [OTT](https://ott-jax.readthedocs.io/), [GeomLoss](https://www.kernel-operations.io/geomloss/) Fast tools for large data.
- [Input Convex Neural Networks](https://proceedings.mlr.press/v70/amos17b.html), [Aligned Diffusion Schrödinger Bridges](https://proceedings.mlr.press/v216/somnath23a.html) Two papers behind the neural methods.


# How do you finish a job that is too long for one computer?

Split it into stations. Save the result at each one. Write down exactly how it was done.

## Nobody rode the whole way.

I’ll take you along the [Royal Road](https://www.livius.org/articles/concept/royal-road/) from Sardis in present-day Turkey to Susa in Iran. Imagine a relay race stretching some 1,550 miles. Drag the rider from one station to the next.

> **Mirza: Four people pass buckets to a fire. Nobody runs the whole way.**
>
> If one stumbles, only one bucket is spilled. Save the result at every station.

In [Herodotus’s account](https://lexundria.com/hdt/8.98/mcly), one rider hands the message to the next. The letter plays the part of a relay baton. What gets handed off in a data analysis?

What we hand on is a file with an agreed shape. FASTQ holds reads and their quality, BAM says where each read belongs on the genome, and a count table has genes on one side and samples on the other. Because the shapes are agreed, you can replace one rider by a better one and the rest of the road does not notice.

> **Mirza: You cook a big dinner and the salad goes wrong. You do not cook the rice again.**
>
> The pots that are ready stay ready. Only the salad, and the plate it belongs to, are made again.

A pipeline works in the same way: read, check, align, count, report. Every station saves its result. If one fails, you start again from there and not from the beginning.

A workflow manager such as Nextflow or Snakemake keeps the plan as a graph: which step needs which file. From that graph it knows what can run at the same time, what must wait, and what is already done. Change the counting step and it repeats counting and the report, but not the alignment that took all night. You will build one yourself in [the Nextflow lessons](https://arashabadi.github.io/patoq/en/nextflow-intro.html).

<img src="figures/road-en.svg" style="width:62.0%" alt="A message passing from station to station" />

``` python
# A tiny workflow manager: do a step only when its input or its text has changed
import hashlib
import json
import pathlib
import tempfile

folder = pathlib.Path(tempfile.mkdtemp())
(folder / "reads.txt").write_text("GATTACA\nGGNNCC\nTTTTAA\n")
diary = {}

steps = [
    ("check",  "reads.txt",  "clean.txt",  lambda t, v: "\n".join(r for r in t.split() if "N" not in r)),
    ("count",  "clean.txt",  "counts.txt", lambda t, v: json.dumps({r: len(r) if v == 1 else r.count("G") + r.count("C") for r in t.split()})),
    ("report", "counts.txt", "report.txt", lambda t, v: f"{len(json.loads(t))} good reads"),
]

def run(versions):
    for name, source, target, work in steps:
        text = (folder / source).read_text()
        version = versions.get(name, 1)
        mark = hashlib.sha256(f"{name}{version}{text}".encode()).hexdigest()
        if diary.get(name) == mark:
            print(f"  {name}: already done")
            continue
        (folder / target).write_text(work(text, version))
        diary[name] = mark
        print(f"  {name}: running")

print("first run");                      run({})
print("again");                          run({})
print("count G and C instead");         run({"count": 2})
print((folder / "report.txt").read_text())
```

What it printed when we ran it:

``` default
first run
  check: running
  count: running
  report: running
again
  check: already done
  count: already done
  report: already done
count G and C instead
  check: already done
  count: running
  report: running
2 good reads
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb#scrollTo=section-workflow-management-systems)

## It works on my computer.

The same data and the same code, but two different answers. The tools on the two computers have different versions.

A new version may change a default, repair a mistake, or round numbers in another way. A gene list can then gain or lose a few names although you did nothing wrong. This is why a methods section that says “we used the standard pipeline” cannot be repeated. Write the name, the version and the settings that you changed.

> **Mirza: The same recipe in two kitchens gives two cakes, because the ovens are not the same.**
>
> So do not send only the recipe. Send the oven too. A container is a recipe that travels with its oven.

Put the tools in a box and send the box together with the code. The answers match. The box is called a [container](https://docs.docker.com/get-started/). [Docker](https://docs.docker.com/get-started/) and Apptainer make them.

The recipe for the box is a short text file, and the finished box is called an image. A tag such as `latest` can point to a different image tomorrow, so name an exact version, or better the digest, a code made from the contents. The box carries the tools, not your data. It also does not fix randomness: a method that starts from random numbers still needs a fixed seed. Build a box yourself in [Conda and Docker](https://arashabadi.github.io/patoq/en/conda-docker.html).

<img src="figures/box-en.svg" style="width:62.0%" alt="Tools packed with the analysis" />

``` dockerfile
# Save this as "Dockerfile" beside a file called analysis.py, then:
#   docker build -t my-analysis:1.0 .
#   docker run --rm -v "$PWD":/work -w /work my-analysis:1.0
FROM python:3.12-slim
RUN pip install --no-cache-dir numpy==2.2.3 pandas==2.2.3
COPY analysis.py /app/analysis.py
CMD ["python", "/app/analysis.py"]
```

We have not run this one: it needs Docker.

``` python
# Write down what an answer depends on: tools, versions, data and the starting number
import hashlib
import json
import platform
import random
from importlib import metadata

data = "sample,count\nmouse_1,12\nmouse_2,7\n"
seed = 42

def version(tool):
    try:
        return metadata.version(tool)
    except metadata.PackageNotFoundError:
        return "not installed"

random.seed(seed)
record = {
    "python": platform.python_version(),
    "tools": {tool: version(tool) for tool in ("numpy", "pandas")},
    "data": hashlib.sha256(data.encode()).hexdigest()[:12],
    "seed": seed,
    "answer": round(random.gauss(0, 1), 4),
}
print(json.dumps(record, indent=2))
```

What it printed when we ran it:

``` default
{
  "python": "3.12.16",
  "tools": {
    "numpy": "2.2.6",
    "pandas": "2.2.3"
  },
  "data": "3938dab50ee1",
  "seed": 42,
  "answer": -0.1441
}
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb#scrollTo=section-devops-for-bioinformatics)

## Do twelve workers finish twelve times faster?

One worker has 24 small tasks. Each takes an hour. Starting and joining the results takes six more hours.

> **Mirza: Twelve friends peel the potatoes in no time. The pot still needs its hour to boil.**
>
> You can share the peeling, not the boiling. Look at what cannot be shared before you call more friends.

With twelve workers the middle becomes very short. The start and the end do not. So the whole job goes from 30 hours to 8, not to 2 and a half.

This limit is Amdahl’s law. Total time = the part that cannot be shared + the shared part ÷ workers. Here it is 6 + 24 ÷ 12 = 8 hours. Even with a million workers you never go below 6, so the job is at most five times faster. Before you ask for more machines, look for the six hours.

A cluster gives you many workers in one place. The cloud rents them to you by the hour. Try one small task first. Mistakes also run twelve times faster.

On a cluster you do not run the work directly. You write how many cores, how much memory and how much time a task needs, and a scheduler such as Slurm finds it a place. Ask for too little memory and the task is killed; ask for far too much and you wait in the queue. One finished test task tells you the right numbers. In the cloud, remember that storing and moving data costs money too.

<img src="figures/workers-en.svg" style="width:62.0%" alt="Many workers sharing one job" />

**Amdahl’s law**

``` math
T = A + \frac{B}{n}
```

Ten friends can peel the potatoes together. The oven still takes its hour.

- $`A`$: The hours that nobody can share: one step has to wait for the other.
- $`B`$: The hours of work that can be shared, for example one sample for each worker.
- $`n`$: The number of workers, or processors.
- $`\frac{B}{n}`$: The shared part gets smaller with every worker, but always more slowly.
- $`T`$: The whole time. It can never be shorter than A.

``` python
def hours(workers, alone=6, shared=24):
    """Amdahl's law: a part nobody can share, and a part that is divided."""
    return alone + shared / workers

for workers in (1, 2, 4, 12, 24, 1_000_000):
    t = hours(workers)
    print(f"{workers:9,} workers: {t:5.1f} hours, {hours(1) / t:.2f} times faster")
```

What it printed when we ran it:

``` default
        1 workers:  30.0 hours, 1.00 times faster
        2 workers:  18.0 hours, 1.67 times faster
        4 workers:  12.0 hours, 2.50 times faster
       12 workers:   8.0 hours, 3.75 times faster
       24 workers:   7.0 hours, 4.29 times faster
1,000,000 workers:   6.0 hours, 5.00 times faster
```

``` bash
#!/usr/bin/env bash
# Save as count.sbatch and send it with: sbatch count.sbatch
# This one only runs on a cluster, so our own check skips it
# It needs a cluster with Slurm. Ask yours for the names of its queues
#SBATCH --job-name=count
#SBATCH --array=1-24
#SBATCH --cpus-per-task=1
#SBATCH --mem=2G
#SBATCH --time=01:15:00
#SBATCH --output=logs/%x-%A-%a.out
set -euo pipefail

# samples.txt has one FASTQ file on each line, 24 lines. Make the folder logs first
file=$(sed -n "${SLURM_ARRAY_TASK_ID}p" samples.txt)
mkdir -p counts
echo "$file,$(( $(gzip -dc "$file" | wc -l) / 4 ))" > "counts/${SLURM_ARRAY_TASK_ID}.csv"
```

We have not run this one: it needs a cluster.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb#scrollTo=section-high-performance-computing-hpc)

## A true chart that lies.

Two numbers: 96 and 98. The chart starts at zero, and the bars look almost the same. They are almost the same.

> **Mirza: Two brothers, almost the same height. Photograph only their hair, and one is a giant.**
>
> A bar without its feet is that photo. Look for the zero.

Move the start of the axis up. Not one number has changed, but the right bar now looks far taller.

Do the arithmetic. From 96 to 98 is about 2% more. If the axis starts at 95, the first bar has height 1 and the second height 3, so your eye reads “three times”. We compare bars by their length, so a bar must start at zero. Dots and lines are read by position, and there a cut axis can be honest, as long as you say so.

When you see bars, look at the bottom of the axis first. When you draw, show the single points too, so people can see what is behind the bar.

Two groups can have the same bar and look nothing alike: five points close together, or four low ones and a single very high one. Show the points when there are few, say what the thin line on the bar means (standard deviation, standard error or interval), and write how many independent samples there are. Choose colours that a colour-blind reader can tell apart. Red against green is the worst pair.

<img src="figures/axis-en.svg" style="width:62.0%" alt="The same two numbers on a stretched axis" />

``` python
values = {"A": 96, "B": 98}

for start in (0, 95):
    heights = {k: v - start for k, v in values.items()}
    ratio = heights["B"] / heights["A"]
    print(f"axis from {start}: B looks {ratio:.2f} times as tall as A")
    for k, h in heights.items():
        print("  ", k, "#" * round(40 * h / max(heights.values())))

# The same mean, two different stories
close = [49, 50, 50, 50, 51]
one_high = [30, 30, 30, 30, 130]
print(sum(close) / 5, sum(one_high) / 5)
```

What it printed when we ran it:

``` default
axis from 0: B looks 1.02 times as tall as A
   A #######################################
   B ########################################
axis from 95: B looks 3.00 times as tall as A
   A #############
   B ########################################
50.0 50.0
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb#scrollTo=section-data-visualization-techniques)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Repair the slow start: only 1 hour cannot be shared, not 6.**

  ``` default
  - alone=6, shared=24
  + alone=1, shared=29
  ```

  Twelve workers now need 3.4 hours instead of 8. We did not add one worker.

  The part nobody can share is often the best place to work. More machines only hide it.

- **Change the last step instead of the middle one.**

  ``` default
  - run({"count": 2})
  + run({"report": 2})
  ```

  Only the report runs again. Check and count are already done.

  A workflow manager follows what depends on what. If you can draw those arrows, you can predict every run.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb) also runs in Jupyter. The files are in [`2-integrated-platforms/code/`](https://github.com/arashabadi/patoq/tree/main/book/5-deeper/2-integrated-platforms/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, Bash 3.2.

## Try it yourself

Take one small analysis you did by hand. Write it as three steps, each reading one file and writing one file. Delete the last file and run it again.

If it comes back the same, you have built your first pipeline.

## Read the source

- [Nextflow enables reproducible computational workflows](https://doi.org/10.1038/nbt.3820)

  Di Tommaso and others. Nature Biotechnology, 2017

  Pipelines that give the same answer on every computer.

- [Sustainable data analysis with Snakemake](https://doi.org/10.12688/f1000research.29032.2)

  Mölder and others. F1000Research, 2021

  Another way to write pipelines, close to Python.

- [Bioconda: sustainable and comprehensive software distribution for the life sciences](https://doi.org/10.1038/s41592-018-0046-7)

  Grüning and others. Nature Methods, 2018

  Install biology tools without fighting your computer.

- [Beyond Bar and Line Graphs](https://doi.org/10.1371/journal.pbio.1002128)

  Weissgerber and others. PLOS Biology, 2015

  Why you should show the points behind the bars.

- [The FAIR Guiding Principles](https://doi.org/10.1038/sdata.2016.18)

  Wilkinson and others. Scientific Data, 2016

  How to share data so that others can really use it.

### Tools, courses and books

This list is in English.

### Version Control: Git & GitHub

The whole subject has [its own lesson](https://arashabadi.github.io/patoq/en/git-github.html).

#### Learning resources

- [git - the simple guide - no deep shit!](https://rogerdudler.github.io/git-guide/)
- [Git Tutorial - Medium by Jaaeehoonkim](https://medium.com/@jaaeehoonkim/git-tutorial-1-31d0b1db1940)
- The best and most reliable: [Free book of Pro Git](https://git-scm.com/book/en/v2)
- [GitHub documentation](https://docs.github.com/)
- YouTube and ChatGPT are your best friends!

<img src="figures/git-cheat-sheet.png" style="width:62.0%" alt="Git Cheat Sheet! PDF" />

### DevOps for Bioinformatics

> DevOps is a set of practices that combines software development (Dev) and operations (Ops) to improve collaboration and speed of delivery. Bioinformaticians need it to make their pipelines reproducible, scalable, and efficient.

#### Key Concepts

- Continuous Integration/Continuous Deployment (CI/CD)
- Infrastructure as Code (IaC)
- Container Orchestration
- Automated Testing
- Monitoring and Logging
- Reproducible Environments

#### Recommended Resources

- **Tools and Software**:
  - [Docker](https://www.docker.com/) - Containerization
  - [Singularity](https://sylabs.io/singularity/) - Container Platform for HPC
  - [Kubernetes](https://kubernetes.io/) - Container Orchestration
  - [GitHub Actions](https://github.com/features/actions) - CI/CD
  - [Terraform](https://www.terraform.io/) - Infrastructure as Code
  - [Prometheus](https://prometheus.io/) - Monitoring
  - [Grafana](https://grafana.com/) - Visualization and Monitoring
- **Learning Resources**:

#### Essential DevOps Skills for Bioinformaticians

1.  **Containerization**
    - Creating reproducible environments
    - Managing dependencies
    - Building and sharing containers
    - Example: Creating a Dockerfile for a bioinformatics pipeline
2.  **Workflow Management**
    - Nextflow/Snakemake for pipeline automation
    - Version control for workflows
    - Example: Setting up a CI/CD pipeline for genomic analysis
3.  **Infrastructure Management**
    - Cloud resource provisioning
    - Cost optimization
    - Example: Setting up a cloud-based analysis environment
4.  **Monitoring and Logging**
    - Tracking pipeline performance
    - Error handling and debugging
    - Example: Setting up monitoring for a production pipeline
5.  **Security Best Practices**
    - Data protection
    - Access control
    - Example: Implementing secure data transfer protocols

#### Common DevOps Workflows in Bioinformatics

1.  **Pipeline Development**

    ``` yaml
    # Example GitHub Actions workflow for testing a bioinformatics pipeline
    name: Pipeline Tests
    on: [push, pull_request]
    jobs:
      test:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v2
          - name: Run Tests
            run: |
              docker build -t mypipeline .
              docker run mypipeline test
    ```

2.  **Environment Management**

    ``` dockerfile
    # Example Dockerfile for a bioinformatics environment
    FROM continuumio/miniconda3
    RUN conda install -c bioconda -c conda-forge \
        bwa \
        samtools \
        bedtools
    ```

3.  **Infrastructure as Code**

    ``` hcl
    # Example Terraform configuration for cloud resources
    resource "aws_instance" "bioinfo_server" {
      ami           = "ami-0c55b159cbfafe1f0"
      instance_type = "t2.large"
      tags = {
        Name = "bioinfo-analysis-server"
      }
    }
    ```

#### Best Practices

1.  **Version Control**
    - Use Git for all code and configuration
    - Implement branching strategies
    - Document changes thoroughly
2.  **Testing**
    - Write unit tests for scripts
    - Implement integration tests
    - Use test data sets
3.  **Documentation**
    - Maintain README files
    - Document dependencies
    - Keep changelogs
4.  **Security**
    - Follow data protection guidelines
    - Implement access controls
    - Regular security audits
5.  **Performance**
    - Monitor resource usage
    - Optimize workflows
    - Implement caching strategies

### Workflow Management Systems

#### Key Concepts

- Pipeline Automation
- Reproducible Analysis
- Resource Management
- Parallel Processing
- Error Handling

#### Recommended Resources

- **Tools and Software**:
  - [Nextflow](https://www.nextflow.io/) - Workflow Management System
  - [Snakemake](https://snakemake.readthedocs.io/) - Workflow Management System
  - [CWL](https://www.commonwl.org/) - Common Workflow Language
  - [WDL](https://openwdl.org/) - Workflow Description Language
- **Learning Resources**:
  - [Nextflow Training](https://www.nextflow.io/docs/latest/getstarted.html)
  - [Snakemake Tutorial](https://snakemake.readthedocs.io/en/stable/tutorial/tutorial.html)
  - [CWL User Guide](https://www.commonwl.org/user_guide/)

#### Essential Workflow Management Skills

1.  **Pipeline Design**
    - Modular workflow components
    - Parameter management
    - Error handling
    - Example: Creating a Nextflow script for RNA-seq analysis
2.  **Resource Optimization**
    - Parallel processing
    - Memory management
    - CPU utilization
    - Example: Configuring resource allocation in workflows
3.  **Integration with DevOps**
    - Containerization
    - Version control
    - CI/CD integration
    - Example: Setting up automated testing for workflows
4.  **Monitoring and Debugging**
    - Workflow execution tracking
    - Error reporting
    - Performance monitoring
    - Example: Implementing logging and monitoring in workflows

#### Common Workflow Patterns

1.  **Data Processing Pipeline**

    ``` groovy
    # Example Nextflow script for data processing
    #!/usr/bin/env nextflow

    params.input = "data/raw/*.fastq.gz"
    params.outdir = "results"

    process PROCESS_DATA {
      input:
      path reads

      output:
      path "*.processed", emit: processed

      script:
      """
      process_data.sh $reads > processed.txt
      """
    }

    workflow {
      reads = Channel.fromPath(params.input)
      PROCESS_DATA(reads)
    }
    ```

2.  **Parallel Analysis**

    ``` groovy
    # Example Nextflow script for parallel analysis
    #!/usr/bin/env nextflow

    process PARALLEL_ANALYSIS {
      input:
      path data

      output:
      path "*.results", emit: results

      script:
      """
      analyze.sh $data > results.txt
      """
    }

    workflow {
      data = Channel.fromPath("data/*.txt")
      PARALLEL_ANALYSIS(data)
    }
    ```

### SaaS Platforms

#### Key Concepts

- Cloud-Based Bioinformatics Tools
- Web-Based Analysis Platforms
- Collaborative Research Environments
- Data Sharing and Management
- Workflow Automation

#### Recommended Resources

- **Platforms**:
  - [Galaxy](https://galaxyproject.org/) - Web-based platform for data analysis
  - [BaseSpace](https://basespace.illumina.com/) - Illumina’s cloud platform
  - [DNAnexus](https://www.dnanexus.com/) - Cloud-based genomics platform
  - [Seven Bridges](https://www.sevenbridges.com/) - Biomedical data analysis platform
- **Learning Resources**:
  - [Galaxy Training Network](https://training.galaxyproject.org/)
  - [BaseSpace Learning Center](https://basespace.illumina.com/learn)

### Cloud Computing and Data Management

#### Key Concepts

- Cloud Infrastructure (AWS, GCP, Azure)
- Containerization (Docker, Singularity)
- Workflow Management
- Data Storage and Transfer
- Cost Optimization

#### Recommended Resources

- **Tools and Software**:
  - [AWS Genomics CLI](https://aws.amazon.com/genomics-cli/) - Genomics on AWS
  - [Terraform](https://www.terraform.io/) - Infrastructure as Code
  - [Nextflow](https://www.nextflow.io/) - Workflow Management
  - [S3FS](https://github.com/s3fs-fuse/s3fs-fuse) - S3 File System
- **Learning Resources**:
  - [AWS Genomics Workshop](https://aws.amazon.com/genomics/)
  - [Nextflow Training](https://www.nextflow.io/docs/latest/getstarted.html)

### High-Performance Computing (HPC)

#### Key Concepts

- Cluster Computing
- Parallel Processing
- Job Scheduling
- Resource Management
- Performance Optimization

#### Recommended Resources

- **Tools and Software**:
  - [SLURM](https://slurm.schedmd.com/) - Job Scheduler
  - [OpenMPI](https://www.open-mpi.org/) - Message Passing Interface
  - [HTCondor](https://htcondor.org/) - Distributed Computing
  - [Lmod](https://lmod.readthedocs.io/) - Environment Modules
- **Learning Resources**:
  - [HPC Carpentry](https://hpc-carpentry.org/)
  - [SLURM Documentation](https://slurm.schedmd.com/documentation.html)

### Data Visualization Techniques

#### Key Concepts

- Scientific Visualization
- Interactive Dashboards
- Statistical Graphics
- Network Visualization
- 3D Visualization

#### Recommended Resources

- **Tools and Software**:
  - [Plotly](https://plotly.com/) - Interactive Visualization
  - [Tableau](https://www.tableau.com/) - Data Visualization
  - [D3.js](https://d3js.org/) - Web-based Visualization
  - [BioRender](https://biorender.com/) - Scientific Illustration
- **Learning Resources**:

### Big Data Analysis

#### Key Concepts

- Distributed Computing
- Data Processing Frameworks
- Machine Learning at Scale
- Real-time Analytics
- Data Warehousing

#### Recommended Resources

- **Tools and Software**:
  - [Apache Spark](https://spark.apache.org/) - Distributed Computing
  - [Hadoop](https://hadoop.apache.org/) - Distributed Storage
  - [Dask](https://dask.org/) - Parallel Computing
  - [Apache Kafka](https://kafka.apache.org/) - Stream Processing
- **Learning Resources**:
  - [Spark Documentation](https://spark.apache.org/docs/latest/)
  - [Dask Tutorial](https://tutorial.dask.org/)


# If a machine can do the work, what is left for you?

Choosing the question. And noticing when the answer is wrong.

## A machine learns to read clay.

[Researchers in Chicago](https://arxiv.org/abs/2306.01268) taught a computer to recognise signs on tablets from Persepolis. In their test, the right sign was among its first five guesses about 80 times in 100.

“Among the first five guesses” is called top-5 accuracy. It is a generous measure. The first guess alone is right less often. That is still useful when a person makes the final choice from a short list, and not enough when nobody looks. Whenever you read a score, ask which decision it was made for.

> **Mirza: Reading grandfather’s handwriting: you are sure of seven words, and you guess the eighth.**
>
> Say it aloud when you guess. A machine that never says “I am not sure” needs somebody beside it.

Our small copy is invented. If you accept every guess, you also accept the mistakes, shown in orange.

> **Mirza: A careful friend answers half of your questions, all correctly. A quick one answers all of them, many wrongly.**
>
> Ask the quick one when you only want a first look. Ask the careful one before you print the book.

Ask for more certainty. Fewer signs are read, and fewer are wrong. The rest goes to a person who knows the language. You choose where that line is.

Two measures pull against each other. Precision: of the signs it read, how many are right? Recall: of all the signs, how many did it read? Raise the limit and precision goes up while recall goes down. There is no best limit in general. For a first search of thousands of tablets you want recall. For a text you will publish you want precision. Also check that “80% sure” really means right 80 times in 100. Many models are too proud.

<img src="figures/reader-en.svg" style="width:62.0%" alt="A machine reading signs with more or less certainty" />

``` python
import numpy as np

rng = np.random.default_rng(2)

# 1,000 signs. The machine says how sure it is, and it is usually right when it is sure
sure = rng.uniform(0.2, 1, 1000)
right = rng.uniform(size=1000) < sure

for limit in (0.0, 0.5, 0.8, 0.95):
    taken = sure >= limit
    precision = right[taken].mean()
    print(f"accept above {limit:.2f}: reads {taken.sum():4} signs, "
          f"{precision:.0%} of them right, {(~taken).sum():4} go to a person")
```

What it printed when we ran it:

``` default
accept above 0.00: reads 1000 signs, 61% of them right,    0 go to a person
accept above 0.50: reads  623 signs, 77% of them right,  377 go to a person
accept above 0.80: reads  249 signs, 90% of them right,  751 go to a person
accept above 0.95: reads   66 signs, 94% of them right,  934 go to a person
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/research-directions.ipynb#scrollTo=section-ai-reads-tablets)

## Compare it with a lazy guess.

A clever model predicts what happens when a gene is switched off. A lazy one always gives the average of all experiments. Here the clever one is clearly better.

> **Mirza: “Tomorrow will be like today.” Lazy, and right surprisingly often.**
>
> A clever forecast must beat this sentence. If it does not, keep the sentence, it is free.

Now suppose all the experiments share the same stress. [The lazy guess scores high too](https://doi.org/10.1038/s41587-025-02777-8). A good score no longer means that the model understood anything.

How can that happen? If you stress every cell in the experiment, the same few hundred genes move each time. Predict that shared answer and you are nearly right for every gene, without knowing anything about the one you switched off. To see real understanding, take the shared part away first and score only what is special to each experiment.

> **Mirza: Say “it will be like yesterday” about the weather and you are right most days, without knowing anything about weather.**
>
> A weather model must beat that sentence. So must Big Brain: first beat the lazy rival, then talk.

So whenever you see a high score, ask one short question: compared with what?

Keep three lazy rivals ready. The average of everything. The nearest example already seen. And a simple straight-line model. They take minutes to build. If a large network beats them only slightly, or only on data similar to its training data, say so in the first paragraph. That sentence protects your readers and you.

<img src="figures/baseline-en.svg" style="width:62.0%" alt="A clever model beside a lazy guess" />

``` python
import numpy as np

rng = np.random.default_rng(6)
experiments, genes = 50, 500

def score(shared_size):
    shared = rng.normal(0, shared_size, genes)            # the same stress every time
    own = rng.normal(0, 1, (experiments, genes))          # what this gene really does
    truth = shared + own
    clever = truth + rng.normal(0, 1, truth.shape)        # a model that knows something
    lazy = (truth.sum(axis=0) - truth) / (experiments - 1)  # the average of the others
    corr = lambda a, b: np.mean([np.corrcoef(p, q)[0, 1] for p, q in zip(a, b)])
    return corr(clever, truth), corr(lazy, truth), corr(clever - lazy, truth - lazy)

for size in (0, 3):
    c, l, fair = score(size)
    print(f"shared stress {size}: clever {c:.2f}  lazy {l:.2f}  clever without the shared part {fair:.2f}")
```

What it printed when we ran it:

``` default
shared stress 0: clever 0.71  lazy 0.00  clever without the shared part 0.71
shared stress 3: clever 0.95  lazy 0.94  clever without the shared part 0.71
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/research-directions.ipynb#scrollTo=section-the-lazy-guess)

## Four habits that stay useful

**Look.** What was really measured? In which tissue, at what time, with what tool?

**Doubt.** What else could explain it? Write that second explanation down.

**Build.** Make the smallest test that could prove you wrong. Let AI help you write it, and check every step yourself.

**Change your mind.** Keep a note of what surprised you. That is where learning happens.

## Would you trust this AI answer?

Imagine you measured 100 cells from one donor and 900 from another. Your AI assistant says “We have 1,000 independent donors, so we can be very confident.” What would you check before you use its code?

### Compare your guess with Mirza’s

There are two donors. A row represents a cell. Try asking your assistant to count distinct donor IDs, show the number of cells per donor and explain what happens if one row is copied twice. Your donor count should stay at two.

If you want to compare people, what happens when you pool all the cells? The second person gets nine times the weight of the first. [Try changing the number of cells](https://arashabadi.github.io/patoq/en/spatial-python.html#cells-or-animals).

``` python
# One row for each cell. The assistant counted rows, but the donors are the people
cells = [("donor_1", f"cell_{i}") for i in range(100)] + \
        [("donor_2", f"cell_{i}") for i in range(900)]

def count(cells):
    donors = {}
    for donor, _ in cells:
        donors[donor] = donors.get(donor, 0) + 1
    return donors

print("rows:", len(cells), " donors:", len(count(cells)), count(cells))

# Copy one row twice: the rows grow, the donors must not
copied = cells + [cells[0]]
print("rows:", len(copied), " donors:", len(count(copied)), " different cells:", len(set(copied)))

# Pooled, the second person has nine times the weight. One mean per person is fair
value = {"donor_1": 10, "donor_2": 20}
print("pooled mean:", sum(value[d] for d, _ in cells) / len(cells))
print("mean of the two people:", sum(value.values()) / len(value))
```

What it printed when we ran it:

``` default
rows: 1000  donors: 2 {'donor_1': 100, 'donor_2': 900}
rows: 1001  donors: 2  different cells: 1000
pooled mean: 19.0
mean of the two people: 15.0
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/research-directions.ipynb#scrollTo=section-check-ai)

## Try it yourself

Before you ask an AI, write your own guess in one sentence. Then ask. Compare the two, and find out why they differ.

It takes one minute, and it keeps the thinking yours.

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/research-directions.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Make the machine too proud: it is right less often than it says.**

  ``` default
  - rng.uniform(size=1000) < sure
  + rng.uniform(size=1000) < sure * 0.7
  ```

  Above 0.80 only 63% are right, not 90%. The machine sounds exactly as sure as before.

  An AI that sounds certain is not a measurement of certainty. Test its confidence on answers you know.

- **Copy a whole donor twice, not just one row.**

  ``` default
  - cells + [cells[0]]
  + cells + cells[:100]
  ```

  There are 1,100 rows, but still 2 donors and 1,000 different cells.

  Counting rows is the easiest mistake, for people and for AI. Ask for the number of independent things.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/research-directions.ipynb) also runs in Jupyter. The files are in [`3-research-directions/code/`](https://github.com/arashabadi/patoq/tree/main/book/5-deeper/3-research-directions/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, NumPy 2.4.

## Read the source

- [Rethinking bioinformatics expertise in the era of artificial intelligence](https://doi.org/10.1038/s41746-026-02777-1)

  Goh and others. npj Digital Medicine, 2026

  What experts may still be needed for. An opinion, not a forecast.

- [The Virtual Lab of AI agents designs new SARS-CoV-2 nanobodies](https://doi.org/10.1038/s41586-025-09442-9)

  Swanson and others. Nature, 2025

  AI agents and a human working together, with tests in a real lab.

- [Systema: a framework for evaluating genetic perturbation response prediction beyond systematic variation](https://doi.org/10.1038/s41587-025-02777-8)

  Viñas Torné and others. Nature Biotechnology, 2025

  The lazy guess problem, shown with real data.

- [DeepScribe: Localization and Classification of Elamite Cuneiform Signs Via Deep Learning](https://arxiv.org/abs/2306.01268)

  Williams and others. arXiv, 2023

  The machine that reads the tablets of Persepolis.

### The longer reading guide, with dates and limits

This list is in English.

A coding agent can make a new workflow easier to execute. That changes how we learn and work, but it does not tell us how many jobs will exist, which result is biologically useful, or how a beginner develops judgment. This chapter connects recent sources to practical learning decisions. **It is a dated reading guide, not a forecast or an exhaustive review.**

[Explore the interactive learning map](https://arashabadi.github.io/patoq/en/learning-map.html)

## Start with the right distinction

Three developments overlap but need different evaluation:

- **General-purpose language models** help with text, code and reasoning tasks. Inspect the actual code, sources and outputs.
- **Specialized biological models** predict or generate a specified biological object or outcome. Check the training domain, relevant baselines and independent validation.
- **Agentic systems** coordinate models, tools, memory and feedback across multiple steps. Check the intermediate decisions, tool results and recovery from errors as well as the final answer.

Goh and colleagues make this distinction in their 2026 Perspective (PDF p. 1). Their larger argument is that bioinformatics expertise shifts toward designing, curating, interpreting and governing AI-assisted work. This is an argument about professional responsibilities, not evidence that every current position will survive. [Goh et al., 2026](https://doi.org/10.1038/s41746-026-02777-1).

## What recent sources change about the roadmap

| Development | What the source supports | What to practice | What remains uncertain |
|----|----|----|----|
| **Expertise beyond pipeline execution** | Goh et al. argue for responsibility for valid, reproducible and biologically meaningful outputs; they also warn that prompts can degrade after model updates (PDF pp. 2–4). | Frame the biological question, audit the inputs, version the workflow and repeat checks after tool updates. | This Perspective does not measure future employment or establish that a degree guarantees a role. |
| **Coordinated AI research workflows** | Li et al. discuss agent architectures, applications and deployment challenges. The reviewed abstract describes an emerging research direction, not a universal capability test. | Break a project into inspectable steps with explicit inputs, outputs and validation checkpoints. | Performance is system-, task- and context-dependent. More agents do not by themselves establish better science. |
| **AI-assisted molecular design with experimental follow-up** | The Virtual Lab study reports a human-guided agent workflow that produced nanobody candidates followed by experimental testing. | Connect structure/design computations to a biological assay and a predeclared success criterion. | A demonstrated design task is not proof of reliable autonomous discovery across biology. |
| **Biologically meaningful evaluation** | Systema evaluates perturbation-response prediction and shows how systematic differences between treated and control cells can inflate apparent performance. | Compare simple baselines; choose splits and metrics that test the biological effect of interest. | Results from these tasks and datasets do not establish that all biological foundation models succeed or fail. |
| **Decision value beyond benchmark scores** | Bender et al. argue that AI in drug discovery should be assessed in its project and decision context, including useful data generation and prospective follow-up (PDF pp. 10, 15). | State what decision a prediction changes, which experiment follows and what would count as improvement. | This is a Perspective, not a new clinical trial or a general estimate of AI’s effect on drug-development success. |

Sources: [Goh et al.](https://doi.org/10.1038/s41746-026-02777-1), [Li et al.](https://doi.org/10.1038/s41587-026-03035-1), [The Virtual Lab](https://doi.org/10.1038/s41586-025-09442-9), [Systema](https://doi.org/10.1038/s41587-025-02777-8), [Bender et al.](https://doi.org/10.1038/s41573-026-01496-2).

## The beginner’s problem deserves its own answer

“Experts remain important” does not explain how someone becomes an expert. Routine analysis and debugging have also served as apprenticeships. In *Fewer Rungs on the Ladder*, Stephen Turner questions whether automating junior work will automatically create more senior positions, and argues for deliberately preserving opportunities to develop scientific judgment. This is a practitioner commentary, not a labor-market study. [Turner, 6 July 2026](https://blog.stephenturner.us/p/fewer-rungs-on-the-ladder).

For PATOQ, the educational implication is to build practice into AI-assisted work:

1.  Choose one small biological question and understand how its data were measured.
2.  Predict a result or failure mode before running the analysis. Use AI to explain or implement, then inspect what happened.
3.  Reproduce a result and change one assumption, parameter or comparison. Explain why it did or did not change the conclusion.
4.  Discuss the result with someone who can challenge your interpretation. Record the correction and the next question.

There is no requirement to finish every prerequisite before beginning. Add the relevant biology, statistics and computing as the project exposes a specific gap. A useful milestone is a result you can explain, reproduce and qualify.

## How this applies across biological fields

**Structure and design.** Learn molecular interactions, energetics, model confidence and experimental conditions alongside prediction tools. Use a prediction to choose a test. Computational plausibility and experimentally measured function are different endpoints.

**Genomes, regulation and molecular omics.** Learn the measurement process, reference choices, sample design, missingness and appropriate comparisons. For perturbation models, ask whether the evaluation distinguishes the specific intervention from shared shifts or confounders.

**Cells, tissues and spatial biology.** Connect cell states to anatomy, spatial scale and time. Establish what sectioning, segmentation and assay coverage permit you to infer before proposing interactions or lineage histories.

**Systems, evolution and ecology.** State the mechanisms or statistical assumptions behind the model. Test sensitivity, identifiability and predictions outside the fitted observations; respect ancestry, sampling and environmental context.

These are PATOQ’s proposed learning connections. The cited papers do not validate every field-specific recommendation. The [interactive map](https://arashabadi.github.io/patoq/en/learning-map.html) links each field to an initial project and existing book chapters.

## Keep the second brain connected to evidence

A personal wiki can retain source passages, questions, competing explanations and changes of mind. Keep citations and the original evidence accessible. Mark a model suggestion as a suggestion until you have checked it. Graph size is not a measure of understanding.

For a project, retain the question, sample unit, data version, code and environment, analysis decisions, validation result, uncertainty and next discriminating observation. This practice supports both human recall and a future assistant’s ability to continue the work without silently treating a previous summary as evidence.

## Sources and actual reading coverage

Checked for this chapter on **2 November 2026**. These are published sources plus one explicitly labelled practitioner commentary. No preprint is counted as separate corroboration of a published successor.

1.  **Goh, W. W. B., Polster, A., Wong, L. & Cvijovic, M. (2026).** *Rethinking bioinformatics expertise in the era of artificial intelligence.* **npj Digital Medicine 9, 398.** [Publisher](https://www.nature.com/articles/s41746-026-02777-1). **Perspective.** Local publisher-PDF text pp. 1–4 checked for the distinctions, prompt drift, data curation and interpretive responsibilities used here. Underlying cited experiments, figures and later sections were not systematically audited. Broad assertions about what AI can never understand are author positions, not adopted here as timeless empirical facts.
2.  **Li, B., Saini, A. K., Hernandez, J. G. & Moore, J. H. (2026).** *Agentic AI and the rise of in silico team science in biomedical research.* **Nature Biotechnology 44, 711–725.** [PubMed](https://pubmed.ncbi.nlm.nih.gov/41735549/) · [DOI](https://doi.org/10.1038/s41587-026-03035-1). **Perspective.** Local PDF p. 1 and indexed abstract/metadata checked. Architecture details, application claims and figures remain unreviewed for this chapter.
3.  **Swanson et al. (2025).** *The Virtual Lab of AI agents designs new SARS-CoV-2 nanobodies.* **Nature 646, 716–723.** [DOI](https://doi.org/10.1038/s41586-025-09442-9). **Primary research.** Publisher-indexed abstract checked, including experimental follow-up; experimental figures, controls and supplementary material not independently audited here. A direct publisher fetch was blocked.
4.  **Viñas Torné et al. (2025 online; 2026 issue).** *Systema: a framework for evaluating genetic perturbation response prediction beyond systematic variation.* **Nature Biotechnology 44, 1050–1059.** [DOI](https://doi.org/10.1038/s41587-025-02777-8). **Primary methods/benchmark research.** Publisher abstract and introductory results checked during roadmap preparation; no independent figure or full-supplement audit. Repeat publisher access was blocked.
5.  **Bender et al. (2026).** *Artificial intelligence in drug discovery — what it is, where we stand and the path forward.* **Nature Reviews Drug Discovery 25, 855–876.** [DOI](https://doi.org/10.1038/s41573-026-01496-2). **Perspective, not a review article.** Local PDF abstract and selected text on pp. 10 and 15 checked for decision-context evaluation and relevant data generation. Figures and cited experimental studies not independently audited.
6.  **Turner, S. D. (6 July 2026).** *Fewer Rungs on the Ladder.* [Original commentary](https://blog.stephenturner.us/p/fewer-rungs-on-the-ladder). **Practitioner commentary; not peer-reviewed empirical employment evidence.** Main essay read; reader comments are not used as evidence.

The learner-facing roadmap is a synthesis informed by these sources. It remains revisable as capabilities, evaluations and educational evidence change.


# What do you want to know?

Choose a subject, then a question. Every one of them starts from zero.

## Where to start

- [What does each row in my table represent?](https://arashabadi.github.io/patoq/en/omics-data.html)
- [Do more cells mean more independent samples?](https://arashabadi.github.io/patoq/en/spatial-python.html#cells-or-animals)
- [Why do repeated measurements disagree?](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html#uncertainty)
- [How do I check an AI answer before I run the code?](https://arashabadi.github.io/patoq/en/research-directions.html#check-ai)

## Living things

- [How can the same DNA make an eye and a hand?](https://arashabadi.github.io/patoq/en/biology_fundamentals.html)
- [What can one wrong letter do?](https://arashabadi.github.io/patoq/en/biology_fundamentals.html#from-letters-to-protein)
- [Why are some genes silent?](https://arashabadi.github.io/patoq/en/omics-data.html#epigenomics)
- [Where do the rhythms of a cell come from?](https://arashabadi.github.io/patoq/en/modeling-simulation.html#systems-biology)
- [Why does a protein fold?](https://arashabadi.github.io/patoq/en/modeling-simulation.html#molecular-modeling-and-dynamics)
- [How do we know who is related to whom?](https://arashabadi.github.io/patoq/en/modeling-simulation.html#computational-ecology-evolution-and-phylogenetics)
- [What lives inside us, and how much of it?](https://arashabadi.github.io/patoq/en/omics-data.html#metagenomics)

## Health

- [My test is positive. Am I ill?](https://arashabadi.github.io/patoq/en/specialized-topics.html#clinical-bioinformatics)
- [Why does one dose not suit everybody?](https://arashabadi.github.io/patoq/en/specialized-topics.html#personalized-medicine)
- [How does a medicine find its place?](https://arashabadi.github.io/patoq/en/modeling-simulation.html#computational-pharmacology-and-drug-design)
- [What does CRISPR really do?](https://arashabadi.github.io/patoq/en/specialized-topics.html#genetic-engineering)
- [Why does an outbreak suddenly grow?](https://arashabadi.github.io/patoq/en/modeling-simulation.html#mathematical-modeling-of-biological-systems)

## Data

- [I measured twice and got two answers. Now what?](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html)
- [Is this difference real, or just luck?](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html#signal-and-noise)
- [Why do big studies make false discoveries?](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html#many-tests)
- [What is PCA?](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html#pca)
- [What is a table of gene counts?](https://arashabadi.github.io/patoq/en/omics-data.html#transcriptomics)
- [Is it a mutation or a reading mistake?](https://arashabadi.github.io/patoq/en/omics-data.html#genomics)
- [Can a true chart lie?](https://arashabadi.github.io/patoq/en/integrated-platforms.html#data-visualization-techniques)

## Computers

- [What is an algorithm?](https://arashabadi.github.io/patoq/en/computer_science_fundamentals.html)
- [How do I stop losing old versions of my work?](https://arashabadi.github.io/patoq/en/computer_science_fundamentals.html#git)
- [I have never used a terminal. Where do I begin?](https://arashabadi.github.io/patoq/en/terminal.html)
- [I broke my file. How do I go back?](https://arashabadi.github.io/patoq/en/git-github.html#go-back)
- [What is a pull request?](https://arashabadi.github.io/patoq/en/git-github.html#pull-requests)
- [Can I learn to read Python in half an hour?](https://arashabadi.github.io/patoq/en/python.html)
- [AI wrote my analysis. How do I check it?](https://arashabadi.github.io/patoq/en/python-omics.html)
- [What does the wave ~ mean in R?](https://arashabadi.github.io/patoq/en/r.html#the-formula)
- [Why did my script go on after an error?](https://arashabadi.github.io/patoq/en/bash-groovy.html#a-careful-script)
- [What do obs, var and obsm mean?](https://arashabadi.github.io/patoq/en/data-structures.html#ten-drawers)
- [Which drawer of Seurat is that in AnnData?](https://arashabadi.github.io/patoq/en/data-structures.html#side-by-side)
- [Conda or Docker?](https://arashabadi.github.io/patoq/en/conda-docker.html#which-one)
- [What does Colab give me for free today?](https://arashabadi.github.io/patoq/en/colab.html#free-today)
- [Must I install my packages again every time?](https://arashabadi.github.io/patoq/en/colab.html#same-tools-tomorrow)
- [Is 16 GB of memory enough for single cells?](https://arashabadi.github.io/patoq/en/single-cell.html#will-my-laptop-do)
- [Why does it work on your computer and not on mine?](https://arashabadi.github.io/patoq/en/integrated-platforms.html#devops-for-bioinformatics)
- [Do more computers finish faster?](https://arashabadi.github.io/patoq/en/integrated-platforms.html#high-performance-computing-hpc)
- [How do I manage a very long analysis?](https://arashabadi.github.io/patoq/en/integrated-platforms.html)

## Nextflow

- [What is Nextflow, and why did somebody make it?](https://arashabadi.github.io/patoq/en/nextflow-intro.html)
- [I only want to run a ready pipeline. How?](https://arashabadi.github.io/patoq/en/nextflow-run.html)
- [One step failed. Do I start again?](https://arashabadi.github.io/patoq/en/nextflow-run.html#resume)
- [How do I build my own pipeline?](https://arashabadi.github.io/patoq/en/nextflow-build.html)
- [How do I run it on my own samples?](https://arashabadi.github.io/patoq/en/nextflow-real.html#samplesheet)
- [It broke. Where do I look first?](https://arashabadi.github.io/patoq/en/nextflow-real.html#part-2)
- [Can an AI agent write my pipeline?](https://arashabadi.github.io/patoq/en/nextflow-intro.html#a-way-to-work)
- [What are Conda, Docker and Git for?](https://arashabadi.github.io/patoq/en/nextflow-intro.html#four-friends)

## Tissues and cells

- [What is spatial biology, and which method do I need?](https://arashabadi.github.io/patoq/en/spatial-intro.html)
- [How small is one measurement?](https://arashabadi.github.io/patoq/en/spatial-intro.html#resolution)
- [Two cells are side by side. Are they talking?](https://arashabadi.github.io/patoq/en/spatial-python.html)
- [Where does one cell end and the next begin?](https://arashabadi.github.io/patoq/en/spatial-python.html#spatial-foundation-labs)
- [Do I need more cells or more animals?](https://arashabadi.github.io/patoq/en/spatial-python.html#cells-or-animals)
- [How does a crowd of cells change from day to day?](https://arashabadi.github.io/patoq/en/optimal-transport.html)
- [Is this a new cell type, or two cells in one drop?](https://arashabadi.github.io/patoq/en/single-cell.html#two-in-one-drop)
- [May I measure distances on a UMAP?](https://arashabadi.github.io/patoq/en/single-cell.html#a-map-is-not-a-ruler)
- [How do I join data from two days?](https://arashabadi.github.io/patoq/en/single-cell.html#two-days)
- [Which layer answers my question: RNA, protein or open DNA?](https://arashabadi.github.io/patoq/en/single-cell.html#layer-table)
- [How does a machine see forty proteins on one slice?](https://arashabadi.github.io/patoq/en/spatial-omics.html#forty-proteins)
- [How do I separate two cells that touch?](https://arashabadi.github.io/patoq/en/spatial-omics.html#draw-the-cell)
- [Can I map sugars and fats too?](https://arashabadi.github.io/patoq/en/spatial-omics.html#weigh-the-molecules)

## AI

- [Did the model learn, or only memorise?](https://arashabadi.github.io/patoq/en/specialized-topics.html#artificial-intelligence)
- [If AI does the work, what should I learn?](https://arashabadi.github.io/patoq/en/research-directions.html)
- [How do I test a clever model?](https://arashabadi.github.io/patoq/en/research-directions.html#the-lazy-guess)
- [Can an AI run on my laptop, without the internet?](https://arashabadi.github.io/patoq/en/local-llm.html)
- [Why does it forget what I said?](https://arashabadi.github.io/patoq/en/local-llm.html#it-forgets)

## Your question is not here?

[Write it to us](https://arashabadi.github.io/patoq/en/write-to-us.html?kind=ask&from=learning-map.html). We answer, and the next reader finds it here.

### Eleven small exercises

- **Biology.** Take one figure from a paper. What was measured, on how many animals or people, and compared with what? Then write one other explanation for the same picture.
- **Numbers.** Measure anything ten times, even your walk to the bus. Draw every point, not only the average. Would you have guessed the spread?
- **Computing.** Load a small table, find one mistake in it and draw one plot. Now ask a friend to repeat it from your notes, without your help.
- **DNA and differences.** Pick one difference that a program reported and look at the reads behind it. How many reads support it? What if you were stricter?
- **Genes at work.** Compare one gene between two groups in a small public study. Count the samples before you count the cells.
- **Proteins and small molecules.** Find the empty places in a protein table. Was the protein absent, or did the machine miss it?
- **Shapes of molecules.** Put a predicted structure beside a measured one. Where do they disagree, and did the model warn you there?
- **Tissues.** Count the neighbours of one cell type at two distances. Report both numbers.
- **Models.** Build the smallest feedback loop you can. Change one number until it behaves differently. What could you measure to find out who is right?
- **Evolution and communities.** Make a small family tree of species, then leave one out. Did the rest stay in place?
- **Designing something new.** Before you rank designs by score, write down what success would look like in the lab.


# Words, in plain language

One sentence for each word. Press a word to see it in a picture.

## Living things

- [**DNA**](https://arashabadi.github.io/patoq/en/prerequisites.html#pattern-in-dna)

  The long text inside a cell, written with four letters.

- [**Gene**](https://arashabadi.github.io/patoq/en/biology_fundamentals.html)

  A part of DNA that the cell can copy and use.

- [**RNA**](https://arashabadi.github.io/patoq/en/biology_fundamentals.html#gene-expression)

  A working copy of a gene. It does not last long.

- [**Protein**](https://arashabadi.github.io/patoq/en/biology_fundamentals.html#from-letters-to-protein)

  A folded chain that does most of the work in a cell.

- [**Amino acid**](https://arashabadi.github.io/patoq/en/biology_fundamentals.html#from-letters-to-protein)

  One block in the chain of a protein.

- [**Genome**](https://arashabadi.github.io/patoq/en/omics-data.html#genomics)

  All the DNA of a living thing.

- [**Mutation, variant**](https://arashabadi.github.io/patoq/en/omics-data.html#genomics)

  A place where one DNA differs from another. Most are harmless.

- [**Gene expression**](https://arashabadi.github.io/patoq/en/biology_fundamentals.html#one-genome-many-cells)

  How much a gene is being copied right now.

- [**Chromatin**](https://arashabadi.github.io/patoq/en/omics-data.html#epigenomics)

  DNA wound around protein spools.

- [**Cell type**](https://arashabadi.github.io/patoq/en/biology_fundamentals.html#one-genome-many-cells)

  A group of cells with a similar job, like nerve or muscle.

## Measuring

- [**Omics**](https://arashabadi.github.io/patoq/en/omics-data.html)

  Measuring all molecules of one kind together, not one at a time.

- [**Sequencing**](https://arashabadi.github.io/patoq/en/omics-data.html#genomics)

  Reading the letters of DNA or RNA with a machine.

- [**Read**](https://arashabadi.github.io/patoq/en/omics-data.html#genomics)

  One short piece of text from the sequencing machine.

- [**Coverage**](https://arashabadi.github.io/patoq/en/omics-data.html#genomics)

  How many reads lie over the same place.

- [**Count matrix**](https://arashabadi.github.io/patoq/en/omics-data.html#transcriptomics)

  A table: cells in rows, genes in columns, counts inside.

- [**Normalization**](https://arashabadi.github.io/patoq/en/omics-data.html#transcriptomics)

  Making numbers comparable when some samples were read more deeply.

- [**Mass spectrometry**](https://arashabadi.github.io/patoq/en/omics-data.html#proteomics)

  Finding out what a molecule is by weighing its pieces.

- [**Barcode, UMI**](https://arashabadi.github.io/patoq/en/single-cell.html#one-cell-one-drop)

  Two short labels: which cell a molecule came from, and which molecule it was.

- [**Doublet**](https://arashabadi.github.io/patoq/en/single-cell.html#two-in-one-drop)

  Two cells that were counted as one.

- [**Batch effect**](https://arashabadi.github.io/patoq/en/single-cell.html#two-days)

  A difference made by the day or the machine, not by life.

- [**Marker gene**](https://arashabadi.github.io/patoq/en/single-cell.html#name-the-cells)

  A gene that gives one kind of cell away.

- [**Segmentation**](https://arashabadi.github.io/patoq/en/spatial-python.html#spatial-foundation-labs)

  Drawing the border of each cell in a picture.

- [**Registration**](https://arashabadi.github.io/patoq/en/spatial-python.html#line-up-two-slices)

  Laying two pictures exactly over each other.

## Numbers

- [**Average, mean**](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html)

  The middle of many answers.

- [**Uncertainty**](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html#uncertainty)

  The range where the true answer could reasonably be.

- [**p value**](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html#signal-and-noise)

  How often luck alone would give a result at least this strong.

- [**FDR**](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html#many-tests)

  Among the results you call discoveries, the share expected to be false.

- [**PCA**](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html#pca)

  Turning data until you see the side with the most spread.

- [**UMAP**](https://arashabadi.github.io/patoq/en/single-cell.html#a-map-is-not-a-ruler)

  A flat map that keeps near neighbours and gives up long distances.

- [**Replicate**](https://arashabadi.github.io/patoq/en/spatial-python.html#cells-or-animals)

  Another animal, person or culture. Not another cell from the same one.

- [**Prevalence**](https://arashabadi.github.io/patoq/en/specialized-topics.html#clinical-bioinformatics)

  How common a disease is among the people tested.

- [**Optimal transport**](https://arashabadi.github.io/patoq/en/optimal-transport.html)

  The cheapest way to turn one crowd into another.

## Models and AI

- [**Model**](https://arashabadi.github.io/patoq/en/modeling-simulation.html)

  A small copy of something, with parts left out on purpose.

- [**Steady state**](https://arashabadi.github.io/patoq/en/modeling-simulation.html#steady-state)

  In and out are equal, so the level stops changing.

- [**Feedback**](https://arashabadi.github.io/patoq/en/modeling-simulation.html#systems-biology)

  A product that changes its own production.

- [**Machine learning**](https://arashabadi.github.io/patoq/en/specialized-topics.html#artificial-intelligence)

  Finding a rule from examples instead of writing it by hand.

- [**Overfitting**](https://arashabadi.github.io/patoq/en/specialized-topics.html#artificial-intelligence)

  Remembering the examples instead of learning the rule.

- [**Test data**](https://arashabadi.github.io/patoq/en/specialized-topics.html#artificial-intelligence)

  Examples hidden from the model until the very end.

- [**Local model**](https://arashabadi.github.io/patoq/en/local-llm.html)

  An AI model that runs on your own computer.

- [**Context, token**](https://arashabadi.github.io/patoq/en/local-llm.html#the-desk)

  All the text that a model sees at this moment, counted in pieces of words.

- [**Quantization**](https://arashabadi.github.io/patoq/en/local-llm.html#fewer-bits)

  Writing the numbers of a model with fewer bits, so that it fits.

- [**Baseline**](https://arashabadi.github.io/patoq/en/research-directions.html#the-lazy-guess)

  The simplest method, kept as something to beat.

## Computers

- [**Algorithm**](https://arashabadi.github.io/patoq/en/computer_science_fundamentals.html#algorithm)

  A list of steps clear enough for a machine.

- [**Git**](https://arashabadi.github.io/patoq/en/computer_science_fundamentals.html#git)

  A tool that remembers every saved version of your work.

- [**Notebook, kernel**](https://arashabadi.github.io/patoq/en/colab.html#run-in-order)

  A page with words, code and answers, and the worker behind it.

- [**Pipeline**](https://arashabadi.github.io/patoq/en/nextflow-intro.html)

  A chain of steps in which each one saves its result.

- [**Nextflow**](https://arashabadi.github.io/patoq/en/nextflow-intro.html#orchestration)

  A tool that decides which step runs, when, and where.

- [**Process**](https://arashabadi.github.io/patoq/en/nextflow-build.html#a-process)

  One step of a pipeline, with an input, an output and a script.

- [**Channel**](https://arashabadi.github.io/patoq/en/nextflow-build.html#a-channel)

  The road that carries files from one step to the next.

- [**Module**](https://arashabadi.github.io/patoq/en/nextflow-build.html#one-file-each)

  One step in its own file, ready to be used again.

- [**AI agent**](https://arashabadi.github.io/patoq/en/nextflow-intro.html#agents)

  A model that may use tools and choose its next step.

- [**Container**](https://arashabadi.github.io/patoq/en/integrated-platforms.html#devops-for-bioinformatics)

  A box that carries the right version of every tool.

- [**Cluster**](https://arashabadi.github.io/patoq/en/integrated-platforms.html#high-performance-computing-hpc)

  Many computers that share one long job.


# Library

Courses, videos, books and the papers behind every page. Type a word in either language. Unless we say so, everything is free to read or watch.

## Five good first steps

- [Seeing Theory](https://seeing-theory.brown.edu/)

  Probability you can play with.

- [StatQuest](https://www.youtube.com/@statquest)

  Statistics in small, cheerful videos.

- [The Unix Shell](https://swcarpentry.github.io/shell-novice/)

  Your first day with the terminal.

- [Rosalind](https://rosalind.info/problems/locations/)

  Learn to code by solving small biology puzzles.

- [OSSU Bioinformatics](https://github.com/ossu/bioinformatics)

  A full free path, built from university courses.

## In Persian

- [Ali Sharifi-Zarchi’s courses](https://t.me/SharifiZarchiCourses)

  All of his courses, on Telegram. For bioinformatics: the [introductory course](https://maktabkhooneh.org/course/%D9%85%D9%82%D8%AF%D9%85%D9%87-%D8%A8%DB%8C%D9%88%D8%A7%D9%86%D9%81%D9%88%D8%B1%D9%85%D8%A7%D8%AA%DB%8C%DA%A9-%D8%AA%D8%AD%D9%84%DB%8C%D9%84-%D8%AF%D8%A7%D8%AF%D9%87-%D8%B2%DB%8C%D8%B3%D8%AA%DB%8C-mk374/), then the [advanced one](https://maktabkhooneh.org/course/%D8%A8%DB%8C%D9%88%D8%A7%D9%86%D9%81%D9%88%D8%B1%D9%85%D8%A7%D8%AA%DB%8C%DA%A9-%D9%BE%DB%8C%D8%B4%D8%B1%D9%81%D8%AA%D9%87-mk375/), both on Maktabkhooneh.

- [Farshid Noorbakhsh, bioinformatics](https://www.aparat.com/TUMS_Immunology/playlists)

  Playlists on Aparat, from Tehran University of Medical Sciences.

- [Bioskill, Milad Ghafoori](https://www.youtube.com/bioskill)

  Structural biology, free.

## Courses

- [Galaxy Training](https://training.galaxyproject.org/training-material/)

  Hands-on lessons that run in the browser. No code at first.

- [EMBL-EBI Training](https://www.ebi.ac.uk/training/on-demand)

  Short courses from the people who keep the big databases.

- [Canadian Bioinformatics Hub](https://www.youtube.com/@bioinformaticsdotca)

  Whole recorded workshops, with open material.

- [Foundations of Computational and Systems Biology](https://ocw.mit.edu/courses/7-91j-foundations-of-computational-and-systems-biology-spring-2014/)

  A full MIT course, for when you want depth.

- [Python for Genomic Data Science](https://www.coursera.org/learn/python-genomics)

  Python with DNA examples, on Coursera.

- [The Missing Semester](https://missing.csail.mit.edu/)

  Terminal, Git and the small tools nobody teaches you.

- [Version Control with Git](https://swcarpentry.github.io/git-novice/)

  Git from zero, step by step.

- [Working on a remote computer (HPC)](https://epcced.github.io/hpc-intro/12-cluster/index.html)

  What a cluster is and how to wait in its queue.

- [Nextflow training](https://training.nextflow.io/latest/)

  The official course behind our Nextflow pages.

- [Babraham training](https://www.bioinformatics.babraham.ac.uk/training.html)

  Slides and exercises from a working bioinformatics team.

- [Harvard Chan Bioinformatics Core](https://hbctraining.github.io/main/)

  RNA-seq, single cell and R. Start with [this one](https://github.com/hbctraining/Intro-to-R-with-DGE).

## Videos

- [OMGenomics](https://www.youtube.com/@OMGenomics)

  Maria Nattestad talks about genomes and careers.

- [Sanbomics](https://www.youtube.com/@sanbomics)

  Single cell and RNA-seq, with the code on screen.

- [Bioinformagician](https://www.youtube.com/@Bioinformagician)

  Slow and clear R lessons for sequencing data.

- [Danny Arends](https://www.youtube.com/@DannyArends)

  Full university lectures on R and genetics.

- [Niema Moshiri](https://www.youtube.com/@niemasd)

  Algorithms behind genomics.

- [3Blue1Brown, linear algebra](https://www.3blue1brown.com/topics/linear-algebra)

  Finally see what a matrix does.

- [Bioinformatics Coach](https://www.youtube.com/@bioinformaticscoach)

  Practical tutorials, from beginner to large data.

- [Fenyo Lab](https://www.youtube.com/@fenyolab8658)

  Gene expression and proteomics lectures.

- [profbiot](https://www.youtube.com/@profbiot)

  Bioinformatics with R.

- [rebelScience](https://www.youtube.com/@rebelScience)

  Programming and machine learning with open tools.

- [Farhan Haq](https://www.youtube.com/@FarhanHaqj)

  University lectures for students.

- [OmicsLogic](https://www.youtube.com/@omicslogic)

  Talks and lessons on omics data.

- [Stat Genetics](https://www.youtube.com/@statgenetics7923)

  Statistical genetics and the command line.

- [X-omics](https://www.youtube.com/@x-omics2154)

  Joining several kinds of omics, from the Netherlands.

- [Michael Gonzalez](https://www.youtube.com/@michaelgonzalez7296)

  Genomes and transcripts.

- [Immune Epitope Database](https://www.youtube.com/@immuneepitopedatabase4682)

  How to use the IEDB immune database.

- [Bioinformatica](https://www.youtube.com/@BioinformaticaYT)

  First ideas for new students.

- [Sanket Bapat](https://www.youtube.com/@sanketbapat)

  Introductory lectures.

- [OGGY INFORMATICS](https://www.youtube.com/@oggyinformatics)

  Short bioinformatics tutorials.

- [Bioinfoxpert](https://www.youtube.com/channel/UC8HVUWFcUhEGmt_flxUa_9g)

  Data science for biology.

- [Michael Edwards](https://www.youtube.com/@MichaelEdwardsbioinfo)

  Making sense of large data.

- [Vahid Aryadoust](https://www.youtube.com/@VahidAryadoust)

  Statistics and measurement, from language research.

- [Bio-Informatics IITM](https://www.youtube.com/@bio-informatics-iitm6423)

  Lectures from IIT Madras.

- [Bioinformatics Tools](https://www.youtube.com/@bioinformaticstools-explan5733)

  One tool in each video.

- [Yann Academy](https://www.youtube.com/@yannacademy)

  More tutorials to explore.

- [Scribbles in Bioinformatics](https://www.youtube.com/@scribblesinbioinformatics6246)

  More tutorials to explore.

- [Bioinformatics for Precision Medicine 2020](https://www.youtube.com/playlist?list=PLtfyFsgaWppZeCE-eNSqLmVrRkadUJMbL)

  A playlist on genes and treatment.

- [Popular Programming Courses](https://www.youtube.com/playlist?list=PLWKjhJtqVAblfum5WiQblKPwIbqYXkDoC)

  Long free courses by freeCodeCamp.

## Biology and drawing

- [Nikolay’s Genetics Lessons](https://www.youtube.com/@GeneticsLessons)

  Human genetics from the beginning.

- [Biology Lectures](https://www.youtube.com/@BiologyLectures)

  Biology, microbes and immunity.

- [the bumbling biochemist](https://www.youtube.com/@thebumblingbiochemist)

  Biochemistry with everyday examples.

- [Biochemistry Boot Camp](https://www.youtube.com/playlist?list=PLffXXtqYi9Pd26tkd-hCsTs4YiDu0I5Ns)

  A fast review of the basics.

- [What is Epigenetics?](https://www.youtube.com/playlist?list=PLXwHgASiClJkl89UbCgm5Fc28DtEwGpS5)

  Short videos on how cells remember.

- [Animated biology With arpan](https://www.youtube.com/@animatedbiologywitharpan)

  Moving pictures of cell biology.

- [DrawBioMed](https://www.youtube.com/@DrawBioMed)

  Draw your own scientific figures.

- [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/)

  How to make an honest, clear plot. Free book.

## Single cells and tissues

- [Single-cell best practices](https://www.sc-best-practices.org/)

  What to do at each step, in Python, and why.

- [OSCA](https://bioconductor.org/books/release/OSCA/)

  The single-cell book in R.

- [OSTA](https://lmweber.org/OSTA/)

  The spatial transcriptomics book in R.

- [NBIS single-cell workshop](https://nbisweden.github.io/workshop-scRNAseq/)

  A Swedish workshop, the same steps in several tools.

- [Harvard single-cell course](https://hbctraining.github.io/Intro-to-scRNAseq/)

  A patient course with Seurat, lesson by lesson.

- [A practical guide to spatial transcriptomics](https://doi.org/10.1016/j.tibtech.2025.08.020)

  What more than 1,000 samples taught two people.

- [Voyager](https://pachterlab.github.io/voyager/)

  Old tools of geography for new tissues, in R.

- [An end-to-end workflow for multiplexed images](https://doi.org/10.1038/s41596-023-00881-0)

  From the photos of forty proteins to a table, step by step.

- [CELLxGENE](https://cellxgene.cziscience.com/)

  Millions of published cells, to look at in the browser.

- [Scanpy](https://scanpy.scverse.org/en/stable/)

  The Python tool for single cells.

- [Seurat](https://satijalab.org/seurat/)

  The R tool for single cells.

- [SpatialData](https://spatialdata.scverse.org/en/stable/)

  Pictures, cells and coordinates in one object.

- [Squidpy](https://squidpy.scverse.org/en/stable/)

  Neighbours and patterns in tissue.

- [A benchmark of batch correction for single cells](https://doi.org/10.1186/s13059-019-1850-9)

  Which method mixes the days and keeps the biology?

## Genes and RNA

- [RNA-seq analysis in R](https://sbc.shef.ac.uk/prostate-bioinformatics/rna-seq-preprocessing.nb.html)

  A worked example, start to finish.

- [Omics Data Analysis, RNA-seq](https://uclouvain-cbio.github.io/WSBIM2122/sec-rnaseq.html)

  A clear chapter by Laurent Gatto and colleagues.

- [Why remove genes with low counts?](https://seqqc.wordpress.com/2020/02/17/removing-low-count-genes-for-rna-seq-downstream-analysis/)

  A short answer with plots.

- [Differential expression for count data](https://doi.org/10.1186/gb-2010-11-10-r106)

  The paper behind DESeq.

- [ComBat-seq](https://doi.org/10.1093/nargab/lqaa078)

  Removing the effect of the day from RNA counts.

- [Batch effects found by machine learning](https://doi.org/10.1186/s12859-022-04775-y)

  Using sample quality to spot them.

- [RNA-seq with microarrays, breast cancer](https://doi.org/10.1186/s12859-017-1925-0)

  Joining an old and a new kind of data.

- [RNA-seq with microarrays, pancreatic cancer](https://doi.org/10.3389/fgene.2021.663787)

  Another worked example of joining studies.

- [Meta-analysis of RNA-seq in livestock](https://doi.org/10.3389/fgene.2022.983043)

  How to combine many small studies.

- [Mixing sequencing depths](https://bioinformatics.stackexchange.com/questions/20879/integrating-bulk-rna-seq-data-with-different-sequencing-depths-and-from-differen)

  A practical discussion. See also [Biostars](https://www.biostars.org/p/9556181/).

- [Analysis of microarray data](https://www.ebi.ac.uk/training/online/courses/functional-genomics-ii-common-technologies-and-data-analysis-methods/microarrays/analysis-of-microarray-data/)

  For older datasets, still useful.

- [clusterProfiler](https://yulab-smu.top/biomedical-knowledge-mining-book/)

  What do my genes have in common?

- [TCGA volcano plot](https://rdrr.io/bioc/TCGAbiolinks/man/TCGAVisualize_volcano.html)

  One function, one plot. The [TCGA barcode](https://docs.gdc.cancer.gov/Encyclopedia/pages/TCGA_Barcode/#reading-barcodes) explained.

## Molecules in motion

- [MD Tutorials](http://www.mdtutorials.com/)

  The usual first steps with GROMACS. Suggested by Mohammad.

- [Learn-at-ease](https://www.youtube.com/@DweipayanG)

  Biochemistry and simulation. See [this playlist](https://www.youtube.com/playlist?list=PLNSfch27bUn1Q_dZEJGCAnfRw6qfX0Rsg) too. Suggested by Amir.

- [Statistical Foundation for Molecular Dynamics](https://www.youtube.com/watch?v=XrdcGZppwI4)

  One MIT lecture on why it works.

- [Computer Aided Drug Design](https://www.youtube.com/playlist?list=PLyqSpQzTE6M9FEUejpQGsxcaRmKB1SdcU)

  A full course from India.

- [GROMACS manual](https://manual.gromacs.org/current/reference-manual/index.html)

  To look things up, not to read in order.

- [LAMMPS tutorials](https://www.lammps.org/documentation/tutorials/)

  For materials as well as molecules.

- [Books on molecular dynamics](https://mattermodeling.stackexchange.com/questions/1697/references-for-molecular-dynamics)

  People recommend their favourites, among them [Allen and Tildesley](https://www.amazon.com/Computer-Simulation-Liquids-Science-Publications/dp/0198556454).

## Python

- [The Python Tutorial](https://docs.python.org/3/tutorial/)

  The official one. Good after your first week.

- [Biopython Tutorial](https://biopython.org/docs/latest/Tutorial/index.html)

  Read and write biological files.

- [Biopython playlist](https://www.youtube.com/playlist?list=PLhYDP66xNTKRdtUM8ekEmq1fC0mosXrgn)

  The same tool in videos, by Lana Dominkovic.

- [Learn Biopython](https://www.udemy.com/course/learn-biopython/)

  A paid course on Udemy.

## R and statistics

- [Modern Statistics for Modern Biology](https://www.huber.embl.de/msmb/)

  Statistics through real biological data. Free book.

- [Hands-On Programming with R](https://rstudio-education.github.io/hopr/)

  For people who have never coded.

- [R for Data Science](https://r4ds.hadley.nz/)

  Bring data in, tidy it, plot it.

- [R Cookbook](https://rc2e.com/)

  Small recipes for daily problems.

- [ggplot2](https://ggplot2-book.org/)

  The book of the famous plotting tool.

- [Advanced R](https://adv-r.hadley.nz/)

  When you want to know why R behaves like that.

- [Text Mining with R](https://www.tidytextmining.com/)

  Turn a pile of text into a table.

- [Awesome R data visualisation](https://github.com/krzjoa/awesome-r-dataviz)

  A long list of plotting tools.

## Lists of lists

- [Awesome Bioinformatics](https://github.com/danielecook/Awesome-Bioinformatics)

  Mostly tools for the command line.

- [Awesome computational biology](https://github.com/inoue0426/awesome-computational-biology)

  Databases, software and papers.

- [openbiox bioinformatics list](https://github.com/openbiox/awosome-bioinformatics)

  Resources for learning.

- [Awesome](https://github.com/sindresorhus/awesome)

  Lists about almost anything.

- [bioinformatics.org](https://www.bioinformatics.org/)

  An old community, still open.

## Papers in this book

### Where to begin

- [Good enough practices in scientific computing](https://doi.org/10.1371/journal.pcbi.1005510). Wilson and others. PLOS Computational Biology, 2017
- [Molecular Structure of Nucleic Acids](https://doi.org/10.1038/171737a0). Watson, Crick. Nature, 1953
- [The inscription DPa](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/). Livius.org

### Biology

- [Central Dogma of Molecular Biology](https://doi.org/10.1038/227561a0). Crick. Nature, 1970
- [Gene Mutations in Human Haemoglobin](https://doi.org/10.1038/180326a0). Ingram. Nature, 1957
- [The Human Cell Atlas](https://doi.org/10.7554/eLife.27041). Regev and others. eLife, 2017

### Luck and numbers

- [Importance of being uncertain](https://doi.org/10.1038/nmeth.2613). Krzywinski, Altman. Nature Methods, 2013
- [The ASA Statement on p-Values](https://doi.org/10.1080/00031305.2016.1154108). Wasserstein, Lazar. The American Statistician, 2016
- [Controlling the False Discovery Rate](https://doi.org/10.1111/j.2517-6161.1995.tb02031.x). Benjamini, Hochberg. Journal of the Royal Statistical Society B, 1995
- [What is principal component analysis?](https://doi.org/10.1038/nbt0308-303). Ringnér. Nature Biotechnology, 2008
- [Why Most Published Research Findings Are False](https://doi.org/10.1371/journal.pmed.0020124). Ioannidis. PLOS Medicine, 2005

### Thinking in steps

- [Basic local alignment search tool](https://doi.org/10.1016/S0022-2836(05)80360-2). Altschul and others. Journal of Molecular Biology, 1990
- [Ten Simple Rules for Taking Advantage of Git and GitHub](https://doi.org/10.1371/journal.pcbi.1004947). Perez-Riverol and others. PLOS Computational Biology, 2016
- [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2). Harris and others. Nature, 2020

### Counting molecules

- [Current best practices in single-cell RNA-seq analysis: a tutorial](https://doi.org/10.15252/msb.20188746). Luecken, Theis. Molecular Systems Biology, 2019
- [Moderated estimation of fold change and dispersion for RNA-seq data with DESeq2](https://doi.org/10.1186/s13059-014-0550-8). Love, Huber, Anders. Genome Biology, 2014
- [The complete sequence of a human genome](https://doi.org/10.1126/science.abj6987). Nurk and others. Science, 2022
- [ATAC-seq: finding open chromatin](https://doi.org/10.1038/nmeth.2688). Buenrostro and others. Nature Methods, 2013
- [Mass-spectrometric exploration of proteome structure and function](https://doi.org/10.1038/nature19949). Aebersold, Mann. Nature, 2016
- [Microbiome Datasets Are Compositional: And This Is Not Optional](https://doi.org/10.3389/fmicb.2017.02224). Gloor and others. Frontiers in Microbiology, 2017
- [Network biology: understanding the cell’s functional organization](https://doi.org/10.1038/nrg1272). Barabási, Oltvai. Nature Reviews Genetics, 2004

### Models

- [A synthetic oscillatory network of transcriptional regulators](https://doi.org/10.1038/35002125). Elowitz, Leibler. Nature, 2000
- [Network motifs: theory and experimental approaches](https://doi.org/10.1038/nrg2102). Alon. Nature Reviews Genetics, 2007
- [The Protein-Folding Problem, 50 Years On](https://doi.org/10.1126/science.1219021). Dill, MacCallum. Science, 2012
- [Highly accurate protein structure prediction with AlphaFold](https://doi.org/10.1038/s41586-021-03819-2). Jumper and others. Nature, 2021
- [Molecular Dynamics Simulation for All](https://doi.org/10.1016/j.neuron.2018.08.011). Hollingsworth, Dror. Neuron, 2018
- [Molecular phylogenetics: principles and practice](https://doi.org/10.1038/nrg3186). Yang, Rannala. Nature Reviews Genetics, 2012
- [A contribution to the mathematical theory of epidemics](https://doi.org/10.1098/rspa.1927.0118). Kermack, McKendrick. Proceedings of the Royal Society A, 1927

### Work others can repeat

- [Nextflow enables reproducible computational workflows](https://doi.org/10.1038/nbt.3820). Di Tommaso and others. Nature Biotechnology, 2017
- [Sustainable data analysis with Snakemake](https://doi.org/10.12688/f1000research.29032.2). Mölder and others. F1000Research, 2021
- [Bioconda: sustainable and comprehensive software distribution for the life sciences](https://doi.org/10.1038/s41592-018-0046-7). Grüning and others. Nature Methods, 2018
- [Beyond Bar and Line Graphs](https://doi.org/10.1371/journal.pbio.1002128). Weissgerber and others. PLOS Biology, 2015
- [The FAIR Guiding Principles](https://doi.org/10.1038/sdata.2016.18). Wilkinson and others. Scientific Data, 2016

### Designing life

- [A Programmable Dual-RNA-Guided DNA Endonuclease in Adaptive Bacterial Immunity](https://doi.org/10.1126/science.1225829). Jinek and others. Science, 2012
- [A brief history of synthetic biology](https://doi.org/10.1038/nrmicro3239). Cameron, Bashor, Collins. Nature Reviews Microbiology, 2014
- [Deep learning: new computational modelling techniques for genomics](https://doi.org/10.1038/s41576-019-0122-6). Eraslan and others. Nature Reviews Genetics, 2019
- [Medicine’s Uncomfortable Relationship With Math](https://doi.org/10.1001/jamainternmed.2014.1059). Manrai and others. JAMA Internal Medicine, 2014
- [CPIC: Clinical Pharmacogenetics Implementation Consortium](https://doi.org/10.1038/clpt.2010.279). Relling, Klein. Clinical Pharmacology & Therapeutics, 2011
- [De novo design of protein structure and function with RFdiffusion](https://doi.org/10.1038/s41586-023-06415-8). Watson and others. Nature, 2023

### Nextflow

- [The nf-core framework for community-curated bioinformatics pipelines](https://doi.org/10.1038/s41587-020-0439-x). Ewels and others. Nature Biotechnology, 2020
- [The story of Nextflow: Building a modern pipeline orchestrator](https://elifesciences.org/labs/d193babe/the-story-of-nextflow-building-a-modern-pipeline-orchestrator). Paolo Di Tommaso. eLife Labs, 2021
- [Making Agentic Data Analysis Reproducible and Scalable with Nextflow](https://seqera.io/blog/agentic-nextflow/). Paolo Di Tommaso. Seqera, 2026

### Inside a tissue

- [Orchestrating Spatial Transcriptomics Analysis with Bioconductor](https://doi.org/10.1101/2025.11.20.688607). Crowell and others. bioRxiv, 2025
- [Best practices for single-cell analysis across modalities](https://doi.org/10.1038/s41576-023-00586-w). Heumos and others. Nature Reviews Genetics, 2023
- [Visualization and analysis of gene expression in tissue sections by spatial transcriptomics](https://doi.org/10.1126/science.aaf2403). Ståhl and others. Science, 2016
- [Exploring tissue architecture using spatial transcriptomics](https://doi.org/10.1038/s41586-021-03634-9). Rao and others. Nature, 2021
- [Museum of spatial transcriptomics](https://doi.org/10.1038/s41592-022-01409-2). Moses, Pachter. Nature Methods, 2022
- [Squidpy: a scalable framework for spatial omics analysis](https://doi.org/10.1038/s41592-021-01358-2). Palla and others. Nature Methods, 2022
- [SpatialData: an open and universal data framework for spatial omics](https://doi.org/10.1038/s41592-024-02212-x). Marconato and others. Nature Methods, 2024
- [High resolution mapping of the tumor microenvironment using integrated single-cell, spatial and in situ analysis](https://doi.org/10.1038/s41467-023-43458-x). Janesick and others. Nature Communications, 2023
- [Confronting false discoveries in single-cell differential expression](https://doi.org/10.1038/s41467-021-25960-2). Squair and others. Nature Communications, 2021

### Optimal transport

- [Optimal-Transport Analysis of Single-Cell Gene Expression Identifies Developmental Trajectories in Reprogramming](https://doi.org/10.1016/j.cell.2019.01.006). Schiebinger and others. Cell, 2019
- [Optimal transport for single-cell and spatial omics](https://doi.org/10.1038/s43586-024-00334-2). Bunne and others. Nature Reviews Methods Primers, 2024
- [Computational Optimal Transport](https://doi.org/10.1561/2200000073). Peyré, Cuturi. Foundations and Trends in Machine Learning, 2019

### Research with AI

- [A guide to machine learning for biologists](https://doi.org/10.1038/s41580-021-00407-0). Greener and others. Nature Reviews Molecular Cell Biology, 2022
- [Rethinking bioinformatics expertise in the era of artificial intelligence](https://doi.org/10.1038/s41746-026-02777-1). Goh and others. npj Digital Medicine, 2026
- [The Virtual Lab of AI agents designs new SARS-CoV-2 nanobodies](https://doi.org/10.1038/s41586-025-09442-9). Swanson and others. Nature, 2025
- [Systema: a framework for evaluating genetic perturbation response prediction beyond systematic variation](https://doi.org/10.1038/s41587-025-02777-8). Viñas Torné and others. Nature Biotechnology, 2025
- [DeepScribe: Localization and Classification of Elamite Cuneiform Signs Via Deep Learning](https://arxiv.org/abs/2306.01268). Williams and others. arXiv, 2023
