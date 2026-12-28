from collections import Counter

# Each read carries three labels: the drop, the molecule, the gene
reads = [("AAC", "u1", "CD3E"), ("AAC", "u1", "CD3E"), ("AAC", "u1", "CD3E"),
         ("AAC", "u2", "CD3E"), ("AAC", "u3", "LYZ"),
         ("GGT", "u1", "LYZ"), ("GGT", "u1", "LYZ"), ("GGT", "u4", "LYZ")]

# Copies of one molecule agree in all three labels, and a set keeps each only once
molecules = set(reads)
table = Counter((drop, gene) for drop, _, gene in molecules)

assert len(molecules) <= len(reads)

for (drop, gene), found in sorted(table.items()):
    copies = sum(d == drop and g == gene for d, _, g in reads)
    print(f"{drop} {gene}: reads {copies}, molecules {found}")
