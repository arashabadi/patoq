from itertools import permutations

import numpy as np

rng = np.random.default_rng(2)

# Five cells on Monday, five others on Friday, each with two genes. They drifted by (3, 1)
monday = rng.uniform(0, 10, (5, 2))
hidden_order = rng.permutation(5)
friday = (monday + [3, 1] + rng.normal(0, 0.3, (5, 2)))[hidden_order]

cost = ((monday[:, None] - friday[None, :]) ** 2).sum(axis=2)
best = min(permutations(range(5)), key=lambda p: sum(cost[i, j] for i, j in enumerate(p)))
truth = tuple(int(q) for q in np.argsort(hidden_order))

print("the plan: ", best)
print("the truth:", truth)
print("right pairs:", sum(a == b for a, b in zip(best, truth)), "of 5")
# In a real experiment nobody can print the second line
