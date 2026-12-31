---
title: "Optimal transport"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/optimal-transport.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/optimal-transport.html>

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
