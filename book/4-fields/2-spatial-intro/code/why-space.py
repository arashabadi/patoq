import numpy as np

# The same cells in two tissues: 1 is an orange cell, 0 a gold one
together = np.array([[0, 0, 0, 0, 0],
                     [0, 1, 1, 1, 0],
                     [0, 1, 1, 1, 0],
                     [0, 1, 1, 1, 0],
                     [0, 0, 0, 0, 0]])
mixed = np.random.default_rng(1).permutation(together.ravel()).reshape(5, 5)

def orange_beside_orange(tissue):
    t = np.pad(tissue, 1)
    around = t[:-2, 1:-1] + t[2:, 1:-1] + t[1:-1, :-2] + t[1:-1, 2:]
    return (around * tissue).sum() / (4 * tissue.sum())

for name, tissue in (("together", together), ("mixed", mixed)):
    share = orange_beside_orange(tissue)
    print(f"{name:8}  orange cells: {tissue.sum()}  orange neighbours of orange: {share:.0%}")
# Pull the tissue apart and only the first number is left
