import warnings

import anndata as ad
import numpy as np
import pandas as pd
import scanpy as sc

warnings.filterwarnings("ignore")

# 300 invented cells of three kinds, and 15 that are nearly empty
rng = np.random.default_rng(0)
kind = np.repeat(["T", "B", "mono"], 100)
mean = np.full((300, 200), 0.6)
for k, name in enumerate(["T", "B", "mono"]):
    mean[kind == name, k * 20:(k + 1) * 20] = 4
counts = np.vstack([rng.poisson(mean), rng.poisson(0.05, (15, 200))]).astype(float)
adata = ad.AnnData(counts, obs=pd.DataFrame({"kind": [*kind, *["empty"] * 15]}, index=[f"c{i}" for i in range(315)]),
                   var=pd.DataFrame(index=[f"gene_{i}" for i in range(200)]))

sc.pp.filter_cells(adata, min_genes=30)           # 1. leave out nearly empty cells
adata.layers["counts"] = adata.X.copy()           # 2. keep the raw counts
sc.pp.normalize_total(adata, target_sum=1e4)      # 3. the same total for every cell
sc.pp.log1p(adata)                                # 4. calm the very busy genes
sc.pp.highly_variable_genes(adata, n_top_genes=60)
sc.pp.pca(adata, n_comps=10, random_state=0)      # 5. from many genes to a few directions
sc.pp.neighbors(adata, n_neighbors=15, random_state=0)
sc.tl.leiden(adata, resolution=0.5, flavor="igraph", n_iterations=2, random_state=0)

print("cells left:", adata.n_obs, "of 315")
print(pd.crosstab(adata.obs["kind"].astype(str), adata.obs["leiden"]))
