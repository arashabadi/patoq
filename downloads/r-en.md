---
title: "Read R"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/r.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/r.html>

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
