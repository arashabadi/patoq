import numpy as np

genes = ["HBB", "CD3E", "LYZ"]
empty_drops = np.array([[6, 1, 3], [5, 1, 4], [7, 1, 2]])
t_cell = np.array([12, 82, 6])

soup = empty_drops.sum(axis=0) / empty_drops.sum()
# A T cell makes no haemoglobin, so all of its HBB came with the soup
share = t_cell[0] / soup[0] / t_cell.sum()
clean = t_cell - share * t_cell.sum() * soup

assert np.all(clean > -1e-9)
print("the soup:", dict(zip(genes, soup.round(2).tolist())))
print(f"soup in this drop: {share:.0%}")
print("the cell alone:", dict(zip(genes, clean.round().astype(int).tolist())))
