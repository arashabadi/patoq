import numpy as np

rng = np.random.default_rng(6)
experiments, genes = 50, 500

def score(shared_size):
    shared = rng.normal(0, shared_size, genes)            # the same stress every time
    own = rng.normal(0, 1, (experiments, genes))          # what this gene really does
    truth = shared + own
    clever = truth + rng.normal(0, 1, truth.shape)        # a model that knows something
    lazy = (truth.sum(axis=0) - truth) / (experiments - 1)  # the average of the others
    corr = lambda a, b: np.mean([np.corrcoef(p, q)[0, 1] for p, q in zip(a, b)])
    return corr(clever, truth), corr(lazy, truth), corr(clever - lazy, truth - lazy)

for size in (0, 3):
    c, l, fair = score(size)
    print(f"shared stress {size}: clever {c:.2f}  lazy {l:.2f}  clever without the shared part {fair:.2f}")
