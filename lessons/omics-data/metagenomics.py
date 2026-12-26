import numpy as np

names = ["orange", "gold", "green", "blue"]
before = np.array([100, 100, 100, 100])
after  = np.array([700, 100, 100, 100])     # only the first one grew

for name, b, a in zip(names, before / before.sum(), after / after.sum()):
    print(f"{name:7} share {b:.0%} -> {a:.0%}")

# Shares fell for three microbes that did not change. Their ratio did not
print("gold / green:", before[1] / before[2], "->", after[1] / after[2])

# A known amount of foreign DNA brings the real numbers back
spike = 50
seen = np.append(after, spike) / (after.sum() + spike)      # what sequencing gives
print("real amounts:", np.round(seen[:-1] / seen[-1] * spike))
