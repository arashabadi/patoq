import numpy as np

rng = np.random.default_rng(0)
# The share of mitochondrial RNA, in percent. A heart cell is full of mitochondria
blood = rng.normal(4, 1, 200)
heart = rng.normal(30, 4, 200)
dying = np.array([58, 61, 63, 66, 70])


def too_high(share, others):
    middle = np.median(others)
    spread = 1.4826 * np.median(np.abs(others - middle))
    return share > middle + 5 * spread


tissue = np.concatenate([heart, dying])
assert np.median(tissue) > np.median(blood)
print(f"one limit of 5% for all: {np.mean(heart > 5):.0%} of the healthy heart is thrown away")
print(f"a limit from the heart itself: {np.mean(too_high(heart, tissue)):.0%} healthy cells lost,",
      f"{too_high(dying, tissue).sum()} of {len(dying)} dying ones found")
