import numpy as np

rng = np.random.default_rng(0)
regions, each = 30, 50
active = np.repeat(rng.uniform(0.2, 3, regions), each)
rna = rng.poisson(0.5 * active)
protein = 100 * active * rng.lognormal(0, 0.5, regions * each)


def agree(a, b):
    return np.corrcoef(a, b)[0, 1]


def by_region(layer):
    return layer.reshape(regions, each).mean(axis=1)


assert agree(by_region(rna), by_region(protein)) > agree(rna, protein)
print(f"cell by cell: {agree(rna, protein):.2f}")
print(f"region by region: {agree(by_region(rna), by_region(protein)):.2f}")
