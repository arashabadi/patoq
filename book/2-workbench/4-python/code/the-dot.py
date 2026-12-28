import math
import numpy as np
from collections import Counter

counts = np.array([1, 2, 4, 8])
print(counts * 10)                    # an array does the work for every number at once
print(counts.shape, counts.mean())    # shape is something it knows, mean() something it does

# A chain is read from left to right
print(np.log2(counts).sum(), math.log2(8))
print(Counter("GATTACA").most_common(1))
print("  cd3e, lyz ".strip().upper().split(", "))
