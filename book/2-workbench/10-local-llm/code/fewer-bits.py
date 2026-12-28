import numpy as np

rng = np.random.default_rng(0)
weights = rng.normal(0, 0.02, (128, 32))


def pack(numbers, bits):
    top = 2 ** (bits - 1) - 1
    # Each small group gets its own ruler, so one large weight does not spoil all others
    ruler = np.abs(numbers).max(axis=1, keepdims=True) / top
    return np.round(numbers / ruler) * ruler


def error(bits):
    return np.sqrt(np.mean((pack(weights, bits) - weights) ** 2)) / weights.std()


assert error(8) < error(4) < error(2)
for bits in (8, 4, 2):
    print(f"{bits} bits: file {bits / 16:.0%} of the size, numbers off by {error(bits):.1%}")
