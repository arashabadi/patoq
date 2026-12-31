---
title: "R رو بخون"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/r.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/r.html>

# چرا این همه از زیست‌شناسی به زبان R حرف می‌زنه؟

چون آمارشناس‌ها ساختنش و خیلی از بهترین آزمون‌های ژن‌ها همون‌جان: DESeq2، edgeR، limma و Seurat. اگه پایتون رو می‌خونی، بعد از این صفحه R رو هم می‌خونی. اگه نه، از [پایتون رو بخون](https://arashabadi.github.io/patoq/fa/python.html) شروع کن؛ ایده‌ها یکی‌ان.

## فلش، و ردیفی که از یک شروع می‌شه.

`gene <- "CD3E"` مثل `=` توی پایتون به یه مقدار اسم می‌ده. `c(4, 0, 9)` چیزها رو توی یه ردیف می‌ذاره که بهش می‌گن بردار (vector). توی R همه‌چیز برداره، پس `counts * 10` روی همه عددها یه‌جا کار می‌کنه و کم حلقه می‌بینی.

R از یک می‌شمره. چیز اول `counts[1]` هست.

> **میرزا: توی یه ساختمون همکف صفره، توی کناری یک. آسانسور هم چیزی نمی‌گه!**
>
> R از ۱ شروع می‌کنه. -1 هم اینجا «آخری» نیست، یعنی «همه جز اولی».

دو تا تله منتظر کساییه که از پایتون میان، و منتظر هوش مصنوعی. `counts[-1]` توی پایتون آخریه؛ توی R یعنی همه به جز اولی. و `1:n - 1` اول ۱ تا n رو می‌سازه و بعد از هرکدوم یکی کم می‌کنه، پس از صفر شروع می‌شه. بیشتر آدم‌ها منظورشون `1:(n - 1)` هست.

<img src="figures/r-vector-fa.svg" style="width:62.0%" alt="فلش، و شمردن از یک" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-the-arrow-and-the-row)

## نامعلوم، صفر نیست.

`NA` یعنی نمی‌دونیم. R این رو جدی می‌گیره. میانگین ۵۰، ۶۱، نامعلوم و ۳۴ می‌شه نامعلوم. باید بگی `na.rm = TRUE` تا نامعلوم رو کنار بذاره. این یه تصمیمه، پس بپرس چند تا کنار رفتن.

> **میرزا: «عموت چند سالشه؟» «نمی‌دونم.» این با «صفر» یکی نیست.**
>
> اگه بنویسی صفر، میانگین سن فامیل یهو خیلی پایین میاد. اگه کنارش می‌ذاری، بگو. R مجبورت می‌کنه انتخاب کنی.

`age == NA` هیچ‌وقت نمی‌گه بله، حتی برای خود نامعلوم. از کجا بدونه؟ از `is.na(age)` استفاده کن. مواظب صافی‌ها هم باش: `age[age > 40]` آدم نامعلوم رو هم به شکل `NA` با خودش میاره. توی جدول p همیشه پیش میاد، چون ژن‌های بدون شمارش p ندارن.

<img src="figures/r-na-fa.svg" style="width:62.0%" alt="نامعلوم، صفر نیست" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
[1] NA
[1] 48.33333
[1] NA NA NA NA
[1] FALSE FALSE  TRUE FALSE
[1] 50 61 NA
[1] 50 61
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-nothing-is-something)

## یه جدول، و یه لوله.

`data.frame` یه جدوله. `cells$genes` یه ستونه. `cells[rows, columns]` یه تکه برمی‌داره: سطرها قبل از ویرگول، ستون‌ها بعدش. اگه بعد از ویرگول چیزی نباشه، همه ستون‌ها رو می‌گیری. ویرگول رو یادت بره، R یه کار دیگه می‌کنه.

> **میرزا: «ردیف هفت، صندلی سه» جات رو پیدا می‌کنه. «هفت» خالی دعوا راه می‌ندازه.**
>
> ویرگول همون کلمه «صندلی»ـه. قبلش ردیف، بعدش ستون.

لوله `|>` نتیجه رو می‌ده دست قدم بعدی. بخونش «و بعد». کدهای قدیمی‌تر `%>%` می‌نویسن که تقریبا همون کار رو می‌کنه. `package::function` می‌گه ابزار از کجا اومده، مثلا `dplyr::filter`. مهمه، چون چند تا بسته `filter` دارن و اونی که آخر بار شده برنده‌ست.

برای هر چیزی که نمی‌شناسی بنویس `str(x)`. می‌گه از چی ساخته شده.

<img src="figures/r-frame-fa.svg" style="width:62.0%" alt="یه جدول و یه لوله" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-a-data-frame)

## گروه‌ها ترتیب دارن.

کلمه‌هایی که اسم گروهن به شکل فاکتور (factor) نگه داشته می‌شن. سطح‌هاش به ترتیب الفبان و اولی مرجعه: بقیه با اون مقایسه می‌شن. با `control` و `treated` شانس آوردی. با `aspirin` و `placebo` دارو می‌شه مرجع.

اون‌وقت همه علامت‌ها برعکس می‌شن: ژنی که با دارو بالا می‌ره، پایین‌رفته گزارش می‌شه.

> **میرزا: «قدبلنده؟» نسبت به کی؟**
>
> کنار باباش کوتاهه و کنار پسرش بلند. خودش عوض نشده. اول بگو بقیه رو با کی می‌سنجی.

یه خط درستش می‌کنه: `relevel(drug, ref = "placebo")`. قبل از خوندن هر نتیجه‌ای `levels(group)` رو چاپ کن. یه تله دیگه: `as.numeric()` روی فاکتور، جای کلمه‌ها توی فهرست رو می‌ده، ۱ و ۲، نه دوزهای ۱۰ و ۲۰ رو.

<img src="figures/r-factor-fa.svg" style="width:62.0%" alt="گروه‌ها ترتیب دارن" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
[1] "control" "treated"
[1] "aspirin" "placebo"
[1] "placebo" "aspirin"
[1] 1 2 1
[1] 10 20 10
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-groups-have-an-order)

## موج کوچیکی که همه‌چیز رو تعیین می‌کنه.

`expression ~ group` یه فرموله. موج رو بخون «توضیح داده می‌شه با». DESeq2، edgeR، limma و Seurat همه چنین خطی می‌خوان که خیلی وقت‌ها بهش می‌گن design. مهم‌ترین خط اسکریپته، چون همون سوال توئه.

> **میرزا: نون خوب پف کرد. از آرد تازه بود، یا اون روز آشپزخونه گرم‌تر بود؟**
>
> هر دو رو توی سوال بنویس: ‎~ day + flour. ولی اگه آرد تازه همیشه با روز گرم اومده باشه، هیچ‌کس نمی‌فهمه.

۱۲ تا موش ساختیم. دارو ۲ تا اضافه می‌کنه و روز دوم آزمایش ۵ تا. اگه فقط با گروه توضیح بدی، اثر ۲٫۰۳ می‌شه با p = ۰٫۲۶: «چیزی پیدا نشد». با `~ batch + group` اثر همون ۲٫۰۳ هست و حالا p خیلی کمتر از ۰٫۰۰۱. روز آزمایش دیگه قایمش نمی‌کنه.

ولی اگه همه موش‌های دارو گرفته روز دوم اندازه گرفته بشن، هیچ فرمولی نمی‌تونه این دو تا رو جدا کنه. اول `table(batch, group)` رو ببین. صفر توی یه خونه، مشکل آزمایشه نه کد.

> **میرزا: یه نونوا آرد تازه رو دوشنبه امتحان می‌کنه و آرد قدیمی رو جمعه. جمعه فر داغ‌تر بوده.**
>
> اگه به فرمول بگی فر چطور بوده، باز می‌تونه آردها رو مقایسه کنه. ولی فقط اگه هر دو آرد توی هر دو روز پخته شده باشن.

<img src="figures/r-formula-fa.svg" style="width:62.0%" alt="موج کوچیک" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-the-formula)

## توی R جدول به پهلو خوابیده.

ابزارهای [بایوکانداکتور](https://bioconductor.org/) و Seurat ژن‌ها رو توی سطر و نمونه‌ها رو توی ستون نگه می‌دارن. اسکن‌پای برعکسه. وقتی یه اسکریپت داده رو از یه زبان به اون یکی می‌بره، دنبال `t()` بگرد که جدول رو می‌خوابونه.

> **میرزا: یکی برنامه هفته رو از بالا به پایین می‌نویسه، یکی از راست به چپ. هفته همونه.**
>
> قبل از رونویسی، کاغذ رو بچرخون. توی R این کار یه حرفه: t.

R از بالا به پایین ستون‌ها تقسیم می‌کنه. پس `counts / colSums(counts)` خطا نمی‌ده و عدد غلط می‌ده: نمونه‌های ما به‌جای ۱۰۰ می‌شن ۵۵، ۶۲ و ۱۲۰. خط درست، جدول رو می‌خوابونه، تقسیم می‌کنه و برش می‌گردونه.

جدول آدم‌ها هم باید به همون ترتیب ستون‌ها باشه. اسم‌های ما یکی بودن و ترتیبشون نه. `stopifnot(all(colnames(counts) == rownames(people)))` ارزون‌ترین بیمه توی R هست.

<img src="figures/r-rows-fa.svg" style="width:62.0%" alt="ژن‌ها توی سطر" />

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

وقتی اجراش کردیم این رو چاپ کرد:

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

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb#scrollTo=section-genes-in-rows)

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/r.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **همه موش‌های شاهد رو روز ۱ و همه دارو گرفته‌ها رو روز ۲ اندازه بگیر.**

  ``` default
  - group = factor(rep(c("control", "treated"), times = 6))
  + group = factor(rep(c("control", "treated"), each = 6))
  ```

  حالا انگار دارو به‌جای ۲ تا، ۷٫۳ تا اضافه می‌کنه. توی مدل دوم خطش بدون هیچ خطایی غیب شده: R نتونسته از روز جداش کنه.

  هیچ فرمولی چنین آزمایشی رو درست نمی‌کنه. اول جدول batch و group رو به هوش مصنوعی نشون بده، وگرنه ۷٫۳ رو با یه p خیلی کوچیک گزارش می‌کنه.

- **قبل از خط relevel یه \# بذار تا R ازش بگذره.**

  ``` default
  - drug <- relevel(drug, ref = "placebo")      # say who
  + # drug <- relevel(drug, ref = "placebo")    # say who
  ```

  سطح‌ها همون aspirin و placebo می‌مونن. هیچ هشداری هم نمیاد.

  با این ترتیب، آزمون placebo رو نسبت به aspirin گزارش می‌کنه و همه علامت‌ها برعکس می‌شن. هوش مصنوعی فقط اسم‌ها رو می‌بینه، پس بهش بگو کدوم گروه مرجعه.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/r.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`6-r/code/`](https://github.com/arashabadi/patoq/tree/main/book/2-workbench/6-r/code) هستن. با این نسخه‌ها اجراشون کردیم: R 4.5.

## یه چیز به دو زبان

|             | Python          | R              |
|-------------|-----------------|----------------|
| اسم گذاشتن  | `x = 5`         | `x <- 5`       |
| یه ردیف چیز | `[4, 0, 9]`     | `c(4, 0, 9)`   |
| اولی        | `x[0]`          | `x[1]`         |
| نامعلوم     | `NaN`           | `NA`           |
| یه ستون     | `d["n"]`        | `d$n`          |
| چند تا سطر  | `d[d["n"] > 5]` | `d[d$n > 5, ]` |
| یه تابع     | `def f(x):`     | `function(x)`  |
| ژن‌ها توی    | ستون            | سطر            |

## منبع رو بخون

- [R for Data Science](https://r4ds.hadley.nz/)

  Wickham, Çetinkaya-Rundel and Grolemund

  کتاب خودمونی R، رایگان روی وب.

- [A guide to creating design matrices for gene expression experiments](https://doi.org/10.12688/f1000research.27893.1)

  Law et al. F1000Research, 2020

  هر فرمولی که ممکنه لازمت بشه، با عکس.

- [Analyzing RNA-seq data with DESeq2](https://bioconductor.org/packages/release/bioc/vignettes/DESeq2/inst/doc/DESeq2.html)

  Love, Anders and Huber

  دنبال «factor levels» و «design» بگرد.
