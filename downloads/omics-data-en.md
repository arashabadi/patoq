---
title: "Counting molecules"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/omics-data.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/omics-data.html>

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
