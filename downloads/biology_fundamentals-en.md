---
title: "Biology"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/biology_fundamentals.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/biology_fundamentals.html>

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
