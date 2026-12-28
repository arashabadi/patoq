import numpy as np

# What each pure kind looks like (columns), for five genes (rows)
pure = np.array([[9, 1, 0],
                 [8, 0, 1],
                 [1, 9, 1],
                 [0, 8, 2],
                 [1, 1, 9]], float)
share = np.array([0.6, 0.3, 0.1])
spot = pure @ share                                  # the machine sees only this mix

def unmix(pure, spot, rounds=5000):
    """Shares that are never negative and rebuild the spot (multiplicative updates)."""
    w = np.ones(pure.shape[1])
    for _ in range(rounds):
        w *= (pure.T @ spot) / (pure.T @ (pure @ w) + 1e-12)
    return w / w.sum(), np.abs(pure @ w - spot).max()

shares, miss = unmix(pure, spot)
print("all kinds known:   ", shares.round(2), "largest miss", round(miss, 2))
shares, miss = unmix(pure[:, :2], spot)
print("third kind missing:", shares.round(2), "largest miss", round(miss, 2))
