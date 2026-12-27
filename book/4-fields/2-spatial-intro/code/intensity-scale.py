import numpy as np

rng = np.random.default_rng(0)
tissue = rng.normal(400, 80, 10_000)              # pixels of cells
glass = rng.normal(100, 5, 40_000)                # empty glass around them

def scale(pixels, based_on):
    low, high = np.percentile(based_on, [1, 99])
    return np.clip((pixels - low) / (high - low), 0, 1)

print("tissue only:       ", scale(tissue, tissue).mean().round(2))
print("with a lot of glass:", scale(tissue, np.concatenate([tissue, glass])).mean().round(2))
# The cells did not change. Only the pixels that set the scale did
