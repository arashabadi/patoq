from scipy import sparse

genes, filled = 30_000, 0.05
# A small real table first: 4 bytes for a number and 4 for its place
small = sparse.random(1000, genes, filled, format="csr", dtype="float32", random_state=0)
bytes_used = small.data.nbytes + small.indices.nbytes
assert bytes_used == 8 * small.nnz

for cells in (10_000, 100_000, 1_000_000):
    full = cells * genes * 8 / 1e9
    light = cells * genes * filled * 8 / 1e9
    print(f"{cells:>9,} cells: {light:.1f} GB, or {full:.0f} GB with every zero written out")
