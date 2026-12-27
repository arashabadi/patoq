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
