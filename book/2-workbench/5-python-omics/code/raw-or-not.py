import numpy as np

def what_is_this(x):
    """Three questions tell most tables apart."""
    x = np.asarray(x, float)
    if (x < 0).any():
        return "scaled: it has negative numbers"
    if np.allclose(x, np.round(x)):
        return "raw counts: only whole numbers"
    totals = np.expm1(x).sum(axis=1)
    if np.allclose(totals, totals[0]):
        return f"normalized and logged once: every cell adds up to {totals[0]:,.0f}"
    return "changed, but not in the usual way. Ask before you use it"

rng = np.random.default_rng(0)
raw = rng.poisson(2, (5, 50))
once = np.log1p(raw / raw.sum(axis=1, keepdims=True) * 1e4)

for name, x in [("raw", raw), ("once", once), ("twice", np.log1p(once)), ("scaled", once - once.mean(axis=0))]:
    print(f"{name:7}", what_is_this(x))
