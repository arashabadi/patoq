import numpy as np

have = np.array([0.3, 0.4, 0.3])
need = np.array([0.3, 0.4, 0.3])
cost = np.array([[1, 5, 9], [3, 1, 5], [7, 3, 1]], float)

def sinkhorn(cost, have, need, spread, rounds=2000):
    k = np.exp(-cost / spread)
    u = np.ones(len(have))
    for _ in range(rounds):
        v = need / (k.T @ u)          # make every column right
        u = have / (k @ v)            # make every row right
    return u[:, None] * k * v[None, :]

for spread in (0.3, 2, 50):
    plan = sinkhorn(cost, have, need, spread)
    print(f"spread {spread}: total cost {(plan * cost).sum():.2f}")
    print(plan.round(2))
