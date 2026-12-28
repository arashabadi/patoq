import numpy as np
from scipy.spatial import cKDTree

rng = np.random.default_rng(0)
place = rng.uniform(0, 1000, (2000, 2))
follicle = place[:, 0] < 500
# Both regions have both kinds of cells. Only the mix is different
b_cell = rng.random(2000) < np.where(follicle, 0.75, 0.25)

tree = cKDTree(place)


def right(neighbours):
    _, who = tree.query(place, k=neighbours)
    share = b_cell[who].reshape(2000, -1).mean(axis=1)
    return np.mean((share > 0.5) == follicle)


assert right(31) > right(1)
for neighbours in (1, 11, 31):
    print(f"{neighbours - 1:>2} neighbours: {right(neighbours):.0%} of the cells in the right region")
