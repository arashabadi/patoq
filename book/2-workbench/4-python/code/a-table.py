import pandas as pd

cells = pd.DataFrame({
    "cell":  ["c1", "c2", "c3", "c4"],
    "donor": ["A", "A", "B", "B"],
    "genes": [2100, 340, 1800, 2600],
    "mito":  [0.04, 0.31, 0.06, 0.05],
})
print(cells.shape, list(cells.columns))

good = (cells["genes"] > 500) & (cells["mito"] < 0.20)      # one yes or no for each row
print(good.tolist())
print(cells[good])

print(cells[good].groupby("donor")["genes"].mean())
print("lost:", len(cells) - good.sum(), "of", len(cells))   # always look at what a filter drops
