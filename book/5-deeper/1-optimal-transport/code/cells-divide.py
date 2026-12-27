import numpy as np

# Two kinds. The green one divided and is now three times larger
before = np.array([50, 50])          # green, orange
after  = np.array([150, 50])
cost = np.array([[0, 9], [9, 0]], float)

def sinkhorn(have, need, spread=0.5, rounds=500):
    have, need = have / have.sum(), need / need.sum()
    k = np.exp(-cost / spread)
    u = np.ones(2)
    for _ in range(rounds):
        v = need / (k.T @ u)
        u = have / (k @ v)
    return u[:, None] * k * v[None, :]

for name, growth in (("growth forgotten", [1, 1]), ("growth told", [3, 1])):
    plan = sinkhorn(before * growth, after)
    print(f"{name}: orange cells that seem to turn green: {plan[1, 0] / plan[1].sum():.0%}")
