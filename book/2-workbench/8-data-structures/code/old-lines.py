import anndata as ad
import numpy as np

adata = ad.AnnData(np.ones((2, 3), dtype="float32"))
adata.write_h5ad("small.h5ad")

old = {
    'ad.read("small.h5ad")': 'ad.read_h5ad("small.h5ad")',
    'adata.concatenate(adata)': 'ad.concat([adata, adata], index_unique="-")',
    'adata.isview': 'adata.is_view',
    'ad.AnnData(np.ones((2, 3)), dtype="float32")': 'ad.AnnData(np.ones((2, 3), dtype="float32"))',
}
for before, now in old.items():
    try:
        eval(before)
        print("still works:", before)
    except (AttributeError, TypeError) as error:
        eval(now)
        print(f"{type(error).__name__:14} {before}\n{'now':14} {now}")
