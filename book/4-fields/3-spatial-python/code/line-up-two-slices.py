import numpy as np

rng = np.random.default_rng(0)
first = rng.uniform(0, 100, (12, 2))                 # landmarks in the first slice
angle = np.radians(20)
turn = np.array([[np.cos(angle), -np.sin(angle)], [np.sin(angle), np.cos(angle)]])
second = first @ turn.T + [30, -10] + rng.normal(0, 0.5, first.shape)

def fit(a, b):
    """The best turn and shift from a to b (Kabsch)."""
    ca, cb = a.mean(axis=0), b.mean(axis=0)
    u, _, vt = np.linalg.svd((a - ca).T @ (b - cb))
    flip = np.diag([1, np.sign(np.linalg.det(vt.T @ u.T))])
    r = vt.T @ flip @ u.T
    return r, cb - r @ ca

use, keep = slice(0, 8), slice(8, 12)                # four landmarks stay aside for the check
r, shift = fit(first[use], second[use])
miss = np.linalg.norm(first @ r.T + shift - second, axis=1)
print("before:", np.linalg.norm(first - second, axis=1).mean().round(1), "µm")
print("turn:", np.degrees(np.arctan2(r[1, 0], r[0, 0])).round(1), "degrees")
print("after, landmarks used:      ", miss[use].mean().round(2), "µm")
print("after, landmarks kept aside:", miss[keep].mean().round(2), "µm")
