import numpy as np
from scipy import ndimage

rng = np.random.default_rng(0)
# Counts in 10 x 10 spots of a brain. White matter has few cell bodies, so it is quiet by nature
counts = np.where(np.arange(10) < 6, 1000, 300) + rng.normal(0, 15, (10, 10))
counts[4, 2] = 300

one_limit = counts < 500

around = np.ones((3, 3)); around[1, 1] = 0
usual = ndimage.generic_filter(counts, np.median, footprint=around, mode="nearest")
own_street = counts < usual / 2

assert own_street[4, 2]
print("one limit for all:", one_limit.sum(), "spots thrown away")
print("compared with the neighbours:", own_street.sum(), "spot thrown away")
