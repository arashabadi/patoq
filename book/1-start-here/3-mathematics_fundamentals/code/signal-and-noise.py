import numpy as np

rng = np.random.default_rng(3)
n, gap = 10, 4

for spread in (2, 8):
    # two groups with exactly this gap and this spread
    z = rng.normal(size=(2, n))
    z = (z - z.mean(axis=1, keepdims=True)) / z.std(axis=1, ddof=1, keepdims=True)
    control, treated = z[0] * spread, z[1] * spread + gap
    noise = np.sqrt(control.var(ddof=1) / n + treated.var(ddof=1) / n)

    # What would luck do? Mix the labels ten thousand times
    both = np.concatenate([control, treated])
    mixed = rng.permuted(np.tile(both, (10_000, 1)), axis=1)
    by_luck = abs(mixed[:, :n].mean(axis=1) - mixed[:, n:].mean(axis=1))
    p = (np.sum(by_luck >= gap - 1e-9) + 1) / 10_001
    print(f"spread {spread}: noise {noise:.1f}  gap/noise {gap / noise:.1f}  p = {p:.4f}")
