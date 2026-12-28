import numpy as np

rng = np.random.default_rng(0)
kind = np.repeat(["monocyte", "T cell", "B cell"], 100)
# For each pair: the mean level of the signal and of its receiver in the three kinds
pairs = {"a signal of its own": ([4, 0.2, 0.2], [0.2, 3, 0.2]),
         "genes that all cells use": ([9, 9, 9], [8, 8, 8])}


def score(signal, receiver, names):
    return signal[names == "monocyte"].mean() * receiver[names == "T cell"].mean()


for name, (send, hear) in pairs.items():
    signal = rng.poisson(np.repeat(send, 100))
    receiver = rng.poisson(np.repeat(hear, 100))
    real = score(signal, receiver, kind)
    luck = np.array([score(signal, receiver, rng.permutation(kind)) for _ in range(1000)])
    beaten = np.mean(luck >= real)
    assert 0 <= beaten <= 1
    print(f"{name}: score {real:.0f}, luck does as well in {beaten:.0%} of the shuffles")
