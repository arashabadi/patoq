import numpy as np

genes = ["CD3D", "CD3E", "MS4A1", "CD79A"]
cells = np.array([[5, 4, 0, 1], [4, 5, 1, 0], [6, 5, 0, 0],
                  [0, 1, 5, 4], [1, 0, 4, 6], [0, 0, 6, 5]], dtype=float)

centred = cells - cells.mean(axis=0)
_, size, recipes = np.linalg.svd(centred, full_matrices=False)
# A direction may point either way. Let CD3D be positive, so that everybody sees the same signs
recipes *= np.sign(recipes[:, [0]])
scores = centred @ recipes.T
spread = size**2 / np.sum(size**2)

assert np.allclose(scores @ recipes, centred)
print("recipe of PC1:", dict(zip(genes, recipes[0].round(2).tolist())))
print("cells on PC1:", scores[:, 0].round(1).tolist())
print("share of the spread:", spread.round(2).tolist())
