---
title: "Designing life"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/specialized-topics.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/specialized-topics.html>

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
