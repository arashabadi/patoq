import numpy as np

rng = np.random.default_rng(0)
row, column = np.mgrid[0:10, 0:10]
maps = {"gradient": column.astype(float),
        "shuffled": rng.permutation(column.ravel()).reshape(10, 10).astype(float),
        "chessboard": ((row + column) % 2).astype(float)}


def moran(z):
    away = z - z.mean()
    together = 2 * ((away[:, 1:] * away[:, :-1]).sum() + (away[1:] * away[:-1]).sum())
    pairs = 2 * (away[:, 1:].size + away[1:].size)
    return z.size / pairs * together / (away**2).sum()


assert moran(maps["gradient"]) > moran(maps["shuffled"]) > moran(maps["chessboard"])
for name, z in maps.items():
    print(f"{name}: Moran's I = {moran(z):+.2f}, mean {z.mean():.1f}")
