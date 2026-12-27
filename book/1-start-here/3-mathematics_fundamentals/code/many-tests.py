import numpy as np

rng = np.random.default_rng(5)

print("chance of a false alarm in 20 questions:", round(1 - 0.95**20, 2))

# 20,000 genes: 19,000 where nothing happens, 1,000 with a real change
p = np.concatenate([rng.uniform(size=19_000), rng.beta(0.05, 5, size=1_000)])
real = np.arange(20_000) >= 19_000

def fdr(p):
    """Benjamini-Hochberg: the smallest FDR at which each gene is called."""
    order = np.argsort(p)
    q = p[order] * len(p) / np.arange(1, len(p) + 1)
    q = np.minimum.accumulate(q[::-1])[::-1]
    out = np.empty_like(q)
    out[order] = np.minimum(q, 1)
    return out

for name, called in [("p < 0.05", p < 0.05),
                     ("Bonferroni", p < 0.05 / len(p)),
                     ("FDR < 5%", fdr(p) < 0.05)]:
    print(f"{name:11} called {called.sum():5}  false {(called & ~real).sum():4}  "
          f"real changes missed {(~called & real).sum():4}")
