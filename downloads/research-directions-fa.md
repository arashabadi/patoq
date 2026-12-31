---
title: "پژوهش با هوش مصنوعی"
lang: fa
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/fa/research-directions.html
---

> پاتوق، نسخه 2.0.3. تاریخ خروجی: 2026-12-31. صفحه تعاملی: <https://arashabadi.github.io/patoq/fa/research-directions.html>

# اگه هوش مصنوعی کد رو بنویسه، چه کاری با تو می‌مونه؟

انتخاب سوال، و فهمیدن اینکه جواب کجا اشتباهه.

## ماشینی که خوندن گل رو یاد می‌گیره.

[پژوهشگران توی شیکاگو](https://arxiv.org/abs/2306.01268) به کامپیوتر یاد دادن نشونه‌های لوح‌های تخت‌جمشید رو بشناسه. توی آزمون اون‌ها، نشونه درست توی حدود ۸۰ مورد از هر ۱۰۰ مورد بین پنج حدس اولش بود.

به «بین پنج حدس اول» می‌گن دقت پنج‌تای اول (top-5). معیار دست‌ودل‌بازیه. حدس اول به‌تنهایی کمتر درست درمیاد. اگه آدمی از یه فهرست کوتاه انتخاب نهایی رو بکنه، باز هم به درد می‌خوره، ولی اگه کسی نگاه نکنه کافی نیست. هر وقت امتیازی دیدی، بپرس برای چه تصمیمی ساخته شده.

> **میرزا: دست‌خط پدربزرگ رو می‌خونی: هفت تا کلمه رو مطمئنی، هشتمی رو حدس می‌زنی.**
>
> حدس زدی، بلند بگو. ماشینی که هیچ‌وقت نمی‌گه «مطمئن نیستم»، یکی رو کنارش لازم داره.

نمونه کوچیک ما ساختگیه. اگه همه حدس‌ها رو قبول کنی، اشتباه‌ها رو هم قبول کردی. اون‌ها نارنجی‌ان.

> **میرزا: یه رفیق محتاط نصف سوال‌هات رو جواب می‌ده، همه درست. یه رفیق عجول همه رو جواب می‌ده، خیلی‌ها غلط.**
>
> وقتی فقط یه نگاه اول می‌خوای از عجوله بپرس. قبل از چاپ کتاب، از محتاطه.

اطمینان بیشتری بخواه. نشونه‌های کمتری خونده می‌شه و اشتباه هم کمتر می‌شه. بقیه به کسی می‌رسه که زبان رو بلده. تو تعیین می‌کنی مرز کجا باشه.

دو معیار همدیگه رو می‌کشن. دقت (precision): از نشونه‌هایی که خونده چند تا درسته؟ پوشش (recall): از همه نشونه‌ها چند تا رو خونده؟ حد رو بالا ببری، دقت زیاد و پوشش کم می‌شه. حد بهتر برای همه کارها نداریم. برای جستجوی اول بین هزاران لوح پوشش می‌خوای. برای متنی که چاپ می‌کنی دقت می‌خوای. این رو هم ببین که «۸۰ درصد مطمئنم» واقعا یعنی ۸۰ بار درست از ۱۰۰ بار. خیلی از مدل‌ها زیادی مغرورن.

<img src="figures/reader-fa.svg" style="width:62.0%" alt="ماشینی که نشونه‌ها رو با اطمینان کم یا زیاد می‌خونه" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
accept above 0.00: reads 1000 signs, 61% of them right,    0 go to a person
accept above 0.50: reads  623 signs, 77% of them right,  377 go to a person
accept above 0.80: reads  249 signs, 90% of them right,  751 go to a person
accept above 0.95: reads   66 signs, 94% of them right,  934 go to a person
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/research-directions.ipynb#scrollTo=section-ai-reads-tablets)

## با یه حدس تنبل مقایسه‌اش کن.

یه مدل باهوش پیش‌بینی می‌کنه با خاموش شدن یه ژن چی می‌شه. یه مدل تنبل همیشه میانگین همه آزمایش‌ها رو می‌گه. اینجا مدل باهوش آشکارا بهتره.

> **میرزا: «فردا هم مثل امروزه.» تنبلانه‌ست و عجیب، بیشتر وقت‌ها هم درسته!**
>
> پیش‌بینی زرنگ باید این جمله رو ببره. اگه نبرد، همین جمله رو نگه دار، مجانیه.

حالا فرض کن همه آزمایش‌ها یه استرس مشترک دارن. [حدس تنبل هم نمره بالا می‌گیره](https://doi.org/10.1038/s41587-025-02777-8). دیگه نمره خوب به این معنی نیست که مدل چیزی فهمیده.

چطور همچین چیزی می‌شه؟ اگه آزمایش به همه سلول‌ها فشار بیاره، هر بار همون چند صد ژن جابه‌جا می‌شن. همون جواب مشترک رو پیش‌بینی کن، تقریبا برای هر ژنی درست گفتی، بدون اینکه درباره ژن خاموش‌شده چیزی بدونی. برای دیدن فهم واقعی، اول بخش مشترک رو کم کن و فقط به چیزی امتیاز بده که مخصوص هر آزمایشه.

> **میرزا: درباره هوا بگو «فردا مثل امروزه» و بیشتر روزها درست می‌گی، بی‌اینکه از هواشناسی چیزی بدونی.**
>
> مدل هواشناسی باید از این جمله بهتر باشه. مخ اعظم هم همین‌طور: اول رقیب تنبل رو ببر، بعد حرف بزن.

پس هر وقت نمره بالایی دیدی، یه سوال کوتاه بپرس: در مقایسه با چی؟

سه رقیب تنبل همیشه آماده داشته باش. میانگین همه‌چیز. نزدیک‌ترین نمونه‌ای که قبلا دیده شده. و یه مدل خطی ساده. ساختنشون چند دقیقه طول می‌کشه. اگه یه شبکه بزرگ فقط یه ذره بهتر از این‌ها بود، یا فقط روی داده‌ای شبیه داده آموزش، همون پاراگراف اول بگو. این جمله هم خواننده‌هات رو حفظ می‌کنه هم خودت رو.

<img src="figures/baseline-fa.svg" style="width:62.0%" alt="مدلی باهوش کنار یه حدس تنبل" />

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
shared stress 0: clever 0.71  lazy 0.00  clever without the shared part 0.71
shared stress 3: clever 0.95  lazy 0.94  clever without the shared part 0.71
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/research-directions.ipynb#scrollTo=section-the-lazy-guess)

## چهار عادت که همیشه به درد می‌خورن

**ببین.** واقعا چی اندازه گرفته شده؟ توی کدوم بافت، چه وقت، با چه ابزاری؟

**شک کن.** چه چیز دیگه‌ای می‌تونه توضیحش بده؟ اون توضیح دوم رو بنویس.

**بساز.** کوچک‌ترین آزمونی رو بساز که بتونه نشون بده اشتباه می‌کنی. بذار هوش مصنوعی توی نوشتنش کمک کنه و هر قدم رو خودت بررسی کن.

**نظرت رو عوض کن.** چیزی رو که غافلگیرت کرد یادداشت کن. یادگیری همون‌جا اتفاق می‌افته.

## این جواب هوش مصنوعی رو قبول می‌کنی؟

فرض کن از یه نفر ۱۰۰ سلول و از یه نفر دیگه ۹۰۰ سلول داری. دستیار هوش مصنوعی (AI) می‌گه «هزار اهداکننده مستقل داریم، پس خیال‌مون از نتیجه راحته». قبل از اینکه کدش رو به کار بگیری، کجای جواب رو بررسی می‌کنی؟

### حدست رو با جواب میرزا مقایسه کن

فقط دو نفر داریم. هر ردیف جدول یه سلوله. از دستیار بخواه شناسه‌های متفاوت اهداکننده‌ها رو بشمره، تعداد سلول‌های هر نفر رو نشون بده و بگه اگه یه ردیف رو کپی کنی چی می‌شه. تعداد افراد باید همون دو نفر بمونه.

حالا اگه بخوای آدم‌ها رو مقایسه کنی و از همه سلول‌ها با هم میانگین بگیری چی؟ نفر دوم نه برابر نفر اول روی جواب اثر می‌ذاره. [تعداد سلول‌ها رو تغییر بده](https://arashabadi.github.io/patoq/fa/spatial-python.html#cells-or-animals).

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

وقتی اجراش کردیم این رو چاپ کرد:

``` default
rows: 1000  donors: 2 {'donor_1': 100, 'donor_2': 900}
rows: 1001  donors: 2  different cells: 1000
pooled mean: 19.0
mean of the two people: 15.0
```

[توی کولب اجراش کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/research-directions.ipynb#scrollTo=section-check-ai)

## خودت امتحان کن

قبل از اینکه از هوش مصنوعی بپرسی، حدس خودت رو توی یه جمله بنویس. بعد بپرس. دو جواب رو مقایسه کن و ببین چرا فرق دارن.

یه دقیقه وقت می‌گیره و فکر کردن رو مال خودت نگه می‌داره.

## حالا خودت دستکاریش کن

همه کدهای این درس توی یه نوت‌بوکه. توی گوگل کولب (Google Colab) بازش کن، از بالا تا پایین اجراش کن، بعد دستکاریش کن.

[نوت‌بوک رو توی کولب باز کن](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/research-directions.ipynb)

اول حدس بزن چی می‌شه، بعد اجراش کن. حدس غلط از همه بیشتر یاد می‌ده.

- **ماشین رو زیادی مغرور کن: کمتر از چیزی که می‌گه درست بگه.**

  ``` default
  - rng.uniform(size=1000) < sure
  + rng.uniform(size=1000) < sure * 0.7
  ```

  بالای ۰٫۸۰ فقط ۶۳٪ درسته، نه ۹۰٪. لحنش درست به همون مطمئنی قبله.

  اینکه هوش مصنوعی مطمئن حرف بزنه، اندازه‌گیری اطمینان نیست. اعتمادش رو با جواب‌هایی که می‌دونی امتحان کن.

- **به‌جای یه ردیف، یه اهداکننده رو کامل دو بار کپی کن.**

  ``` default
  - cells + [cells[0]]
  + cells + cells[:100]
  ```

  ۱۱۰۰ ردیف داری، ولی هنوز ۲ اهداکننده و ۱۰۰۰ سلول متفاوت.

  شمردن ردیف‌ها راحت‌ترین اشتباهه، هم برای آدم هم برای هوش مصنوعی. تعداد چیزهای مستقل رو بپرس.

[کولب](https://arashabadi.github.io/patoq/fa/colab.html) رایگانه و فقط یه حساب گوگل می‌خواد. همین [نوت‌بوک](https://github.com/arashabadi/patoq/blob/main/notebooks/research-directions.ipynb) توی ژوپیتر (Jupyter) هم اجرا می‌شه. فایل‌ها توی [`3-research-directions/code/`](https://github.com/arashabadi/patoq/tree/main/book/5-deeper/3-research-directions/code) هستن. محیطش رو با `tools/envs/python.yml` بساز. با این نسخه‌ها اجراشون کردیم: Python 3.13، NumPy 2.4.

## منبع رو بخون

- [Rethinking bioinformatics expertise in the era of artificial intelligence](https://doi.org/10.1038/s41746-026-02777-1)

  Goh and others. npj Digital Medicine, 2026

  متخصص‌ها هنوز برای چی لازمن. یه دیدگاهه، نه پیش‌بینی.

- [The Virtual Lab of AI agents designs new SARS-CoV-2 nanobodies](https://doi.org/10.1038/s41586-025-09442-9)

  Swanson and others. Nature, 2025

  همکاری چند عامل هوش مصنوعی با یه انسان، همراه با آزمایش واقعی.

- [Systema: a framework for evaluating genetic perturbation response prediction beyond systematic variation](https://doi.org/10.1038/s41587-025-02777-8)

  Viñas Torné and others. Nature Biotechnology, 2025

  همون مساله حدس تنبل، با داده واقعی.

- [DeepScribe: Localization and Classification of Elamite Cuneiform Signs Via Deep Learning](https://arxiv.org/abs/2306.01268)

  Williams and others. arXiv, 2023

  ماشینی که لوح‌های تخت‌جمشید رو می‌خونه.

### راهنمای کامل‌تر، همراه با تاریخ و محدودیت‌ها

این فهرست به انگلیسیه.

A coding agent can make a new workflow easier to execute. That changes how we learn and work, but it does not tell us how many jobs will exist, which result is biologically useful, or how a beginner develops judgment. This chapter connects recent sources to practical learning decisions. **It is a dated reading guide, not a forecast or an exhaustive review.**

[Explore the interactive learning map](https://arashabadi.github.io/patoq/fa/learning-map.html)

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

These are PATOQ’s proposed learning connections. The cited papers do not validate every field-specific recommendation. The [interactive map](https://arashabadi.github.io/patoq/fa/learning-map.html) links each field to an initial project and existing book chapters.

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
