import anndata as ad
import numpy as np
import pandas as pd

counts = np.array([[4, 0, 6], [0, 3, 2], [8, 0, 2], [1, 5, 4]], dtype="float32")
cells = pd.DataFrame({"donor": ["A", "A", "B", "B"]}, index=["c1", "c2", "c3", "c4"])
genes = pd.DataFrame({"length": [1300, 3500, 1500]}, index=["CD3E", "MS4A1", "LYZ"])

adata = ad.AnnData(counts, obs=cells, var=genes)       # the big table, one row of facts per cell and per gene
adata.layers["counts"] = adata.X.copy()                # another table of the same size: keep the raw counts here
adata.raw = adata                                      # a frozen copy
adata.X = np.log1p(adata.X)                            # now the big table changes, the two copies do not

adata.obsm["X_umap"] = np.array([[0, 1], [5, 5], [1, 0], [6, 5]])     # several numbers for each cell
adata.varm["PCs"] = np.ones((3, 2))                                   # several numbers for each gene
adata.obsp["distances"] = np.zeros((4, 4))                            # every cell with every cell
adata.varp["together"] = np.eye(3)                                    # every gene with every gene
adata.uns["how"] = "log1p of the counts"                              # everything that fits nowhere else

print(adata)
print("X:     ", adata.X[0].round(2))
print("counts:", adata.layers["counts"][0])
