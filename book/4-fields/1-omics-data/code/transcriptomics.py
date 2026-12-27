import numpy as np

# rows are cells, columns are genes
cells = ["A", "B"]
genes = ["gene_1", "all_other_genes"]
counts = np.array([[10, 4990],
                   [40, 19960]])

total = counts.sum(axis=1, keepdims=True)
per_10k = counts / total * 10_000
logged = np.log1p(per_10k)

for i, cell in enumerate(cells):
    print(f"cell {cell}: total {total[i, 0]:6}  raw {counts[i, 0]:3}  "
          f"per 10,000 {per_10k[i, 0]:.0f}  log {logged[i, 0]:.2f}")
