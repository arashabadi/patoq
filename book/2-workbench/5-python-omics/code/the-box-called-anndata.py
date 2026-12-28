import anndata as ad
import numpy as np
import pandas as pd

counts = np.array([[4, 0, 1], [0, 3, 2], [8, 0, 2], [0, 5, 0]], dtype=float)
adata = ad.AnnData(
    X=counts,
    obs=pd.DataFrame({"donor": ["A", "A", "B", "B"]}, index=["c1", "c2", "c3", "c4"]),
    var=pd.DataFrame(index=["CD3E", "MS4A1", "ACTB"]),
)
print(adata.n_obs, "cells and", adata.n_vars, "genes")

from_a = adata[adata.obs["donor"] == "A", ["CD3E", "ACTB"]]   # [which cells, which genes]
print(from_a.X)
print("a view:", from_a.is_view)          # a window on the old box, not a new box

adata.layers["counts"] = adata.X.copy()   # keep the raw numbers before anything changes them
adata.obs["total"] = adata.X.sum(axis=1)  # a new column about each cell
print(adata.obs)
