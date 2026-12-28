import anndata as ad
import numpy as np
import pandas as pd

adata = ad.AnnData(
    np.array([[4, 0, 6], [0, 3, 2], [8, 0, 2], [1, 5, 4]], dtype="float32"),
    obs=pd.DataFrame({"donor": ["A", "A", "B", "B"]}, index=["c1", "c2", "c3", "c4"]),
    var=pd.DataFrame(index=["CD3E", "MS4A1", "LYZ"]),
)
adata.obsm["X_umap"] = np.zeros((4, 2))
adata.obsp["distances"] = np.zeros((4, 4))
adata.uns["cells"] = 4
adata.raw = adata

small = adata[adata.obs["donor"] == "B", ["CD3E", "LYZ"]]
print("X", small.shape, " umap", small.obsm["X_umap"].shape, " distances", small.obsp["distances"].shape)
print("raw", small.raw.shape, " uns still says", small.uns["cells"], "cells")

# So far it is only a window onto the big box. Say copy() when you want a box of your own
print("a window:", small.is_view, "  after copy():", small.copy().is_view)

# A new column finds its cells by name, not by order
adata.obs["age"] = pd.Series([20, 61, 34, 50], index=["c4", "c3", "c2", "c1"])
print(adata.obs)
