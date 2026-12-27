import numpy as np

# five cells: where they are (in micrometres) and what they are
where = np.array([[10, 10], [18, 12], [25, 30], [60, 55], [66, 50]])
kind = np.array(["T", "B", "B", "T", "B"])

# the distance from every cell to every other cell
gap = np.linalg.norm(where[:, None] - where[None, :], axis=2)

for reach in (10, 30):
    close = (gap <= reach) & (gap > 0)
    print(reach, "µm:", close[kind == "T"][:, kind == "B"].sum(axis=1))
