---
title: "Luck and numbers"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html>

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
