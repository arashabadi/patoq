import pandas as pd

cells = pd.DataFrame({
    "mouse": ["m1"] * 6 + ["m2"] * 2 + ["m3"] * 4 + ["m4"] * 4,
    "group": ["treated"] * 8 + ["control"] * 8,
    "lyz":   [9, 10, 9, 11, 10, 9, 2, 2, 5, 6, 5, 4, 6, 5, 6, 5],
})

# What the agent wrote: the mean of all cells in each group
print(cells.groupby("group")["lyz"].mean())

# What we asked: do treated MICE have more? One number for each mouse first
mice = cells.groupby(["group", "mouse"])["lyz"].mean()
print(mice.round(2))
print(mice.groupby("group").mean().round(2))
