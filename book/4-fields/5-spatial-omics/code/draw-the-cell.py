import numpy as np
from scipy import ndimage

y, x = np.mgrid[0:60, 0:90]
left = (x - 32) ** 2 + (y - 30) ** 2 < 15**2
right = ((x - 58) ** 2 + (y - 30) ** 2 < 15**2) & ~left
tissue = left | right

_, simple = ndimage.label(tissue)

# The middle of a cell is far from the dark. Two hills mean two cells
depth = ndimage.distance_transform_edt(tissue)
tops = (depth == ndimage.maximum_filter(depth, size=15)) & (depth > 8)
seeds, found = ndimage.label(tops)
nearest = ndimage.distance_transform_edt(seeds == 0, return_distances=False, return_indices=True)
cells = np.where(tissue, seeds[tuple(nearest)], 0)


def overlap(drawn, true):
    return (drawn & true).sum() / (drawn | true).sum()


assert found == 2
print("connected pixels:", simple, "cell")
print("hills:", found, "cells")
print("overlap with the truth:", [round(float(overlap(cells == k, t)), 2) for k, t in ((1, left), (2, right))])
