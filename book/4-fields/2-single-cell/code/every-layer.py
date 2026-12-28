import numpy as np

rng = np.random.default_rng(0)
cells = 1000
# Invented, but of a usual size: how much each method catches of CD4 in one cell
seen = {"open DNA": rng.binomial(2, 0.1, cells),
        "RNA": rng.poisson(0.5, cells),
        "protein": rng.poisson(120, cells)}

for layer, counts in seen.items():
    assert len(counts) == cells
    print(f"{layer}: CD4 seen in {np.mean(counts > 0):.0%} of the cells, at most {counts.max()} in one")
