# Each dot is one RNA molecule: its place on a line and its gene
dots = [(2, "CD3E"), (5, "CD3E"), (8, "CD3E"), (11, "CD3E"),
        (13, "MS4A1"), (16, "MS4A1"), (19, "MS4A1"), (22, "MS4A1")]

def count(wall):
    cells = {"left": {}, "right": {}}
    for x, gene in dots:
        cell = cells["left" if x < wall else "right"]
        cell[gene] = cell.get(gene, 0) + 1
    return cells

for wall in (12, 17):
    cells = count(wall)
    double = [name for name, genes in cells.items() if {"CD3E", "MS4A1"} <= set(genes)]
    print(f"wall at {wall}: {cells}  two identities at once: {double or 'nobody'}")
