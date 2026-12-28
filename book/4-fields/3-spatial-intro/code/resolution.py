import math

import numpy as np

spot = math.pi * (55 / 2) ** 2
cell = math.pi * (10 / 2) ** 2
print(f"spot {spot:.0f} µm², cell {cell:.0f} µm², at most about {spot / cell:.0f} cells under a spot")

# 300 cells in a square of 200 µm. A small group near one corner is of another kind
rng = np.random.default_rng(0)
where = rng.uniform(0, 200, (300, 2))
rare = np.linalg.norm(where - [150, 150], axis=1) < 15

for width in (100, 50, 10):
    square = (where // width).astype(int)
    ids = square[:, 0] * 1000 + square[:, 1]
    purest = max(rare[ids == i].mean() for i in np.unique(ids))
    per = len(where) / len(np.unique(ids))
    print(f"squares of {width:3} µm: {per:5.1f} cells in each, the rare kind fills at most {purest:.0%} of one")
