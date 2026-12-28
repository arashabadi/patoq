import numpy as np

rng = np.random.default_rng(0)
level = {"T": 0.0, "B": 4.0}
monday = np.repeat(["T", "B"], [160, 40])
tuesday = np.repeat(["T", "B"], [40, 160])


def measure(day, extra):
    return np.array([level[k] for k in day]) + extra + rng.normal(0, 0.2, len(day))


def gap(first, second):
    return second[tuesday == "T"].mean() - first[monday == "T"].mean()


one, two = measure(monday, 0), measure(tuesday, 3)
assert abs(gap(one, two) - 3) < 0.2
print(f"as measured: T cells differ by {gap(one, two):.1f}")
print(f"both days forced to one mean: {gap(one - one.mean(), two - two.mean()):.1f}")
shift = np.mean([two[tuesday == k].mean() - one[monday == k].mean() for k in level])
print(f"like compared with like: {abs(gap(one, two - shift)):.1f}")
