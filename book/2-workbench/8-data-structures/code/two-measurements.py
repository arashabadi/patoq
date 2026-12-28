import anndata as ad
import mudata as md
import numpy as np
import pandas as pd

def box(cells, names):
    return ad.AnnData(np.ones((len(cells), len(names))), obs=pd.DataFrame(index=cells), var=pd.DataFrame(index=names))

rna = box(["c1", "c2", "c3", "c4"], ["CD3E", "MS4A1", "LYZ"])
protein = box(["c1", "c2", "c4"], ["CD3", "CD19"])              # the protein of c3 was lost
rna.obs["genes"] = [3, 2, 2, 3]

both = md.MuData({"rna": rna, "protein": protein})
print(both)
print("who has protein:", dict(zip(both.obs_names, both.obsm["protein"].ravel().tolist())))

# What you know about a cell stays in the small box until you bring it up
print("before:", list(both.obs.columns))
both.pull_obs()
print("after: ", list(both.obs.columns))

# Keep only the cells that have everything
complete = both[both.obsm["rna"].ravel() & both.obsm["protein"].ravel()]
print("complete cells:", list(complete.obs_names))
