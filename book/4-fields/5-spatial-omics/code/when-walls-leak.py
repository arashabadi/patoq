import numpy as np

rng = np.random.default_rng(0)
cells, molecules = 2000, 10


def both(leak):
    own = rng.poisson(molecules * (1 - leak), cells)
    foreign = rng.poisson(molecules * leak, cells)
    return np.mean((own > 0) & (foreign > 0))


assert both(0) == 0
for leak in (0.01, 0.05, 0.2):
    print(f"{leak:.0%} of the molecules in the wrong cell: {both(leak):.0%} of the T cells look like B cells too")
