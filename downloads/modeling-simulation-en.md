---
title: "Models"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/modeling-simulation.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/modeling-simulation.html>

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
