import numpy as np

rng = np.random.default_rng(1)      # the same luck every time
true_weight, spread = 100, 6

for n in (4, 16, 64):
    readings = rng.normal(true_weight, spread, n)
    error = spread / np.sqrt(n)
    print(f"{n:3} readings: mean {readings.mean():6.1f}  ± {1.96 * error:.1f} g")

def hits(bias, n=16, people=1000):
    means = rng.normal(true_weight + bias, spread, (people, n)).mean(axis=1)
    half = 1.96 * spread / np.sqrt(n)
    return int((abs(means - true_weight) <= half).sum())

print("bars of 1,000 people that hold the true weight:", hits(bias=0))
print("the same with a scale that adds 5 g:           ", hits(bias=5))
