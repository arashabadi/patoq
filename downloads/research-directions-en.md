---
title: "Research with AI"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/research-directions.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/research-directions.html>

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
