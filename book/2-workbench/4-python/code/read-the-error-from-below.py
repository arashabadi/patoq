def mean_count(table, gene):
    values = table[gene]
    return sum(values) / len(values)

table = {"CD3E": [3, 0, 5], "LYZ": [9, "8", 7], "GNLY": []}

for gene in ["CD3E", "cd3e", "LYZ", "GNLY"]:
    try:
        print(gene, "->", round(mean_count(table, gene), 2))
    except Exception as error:                     # only to show them all. In real work, let it stop
        print(gene, "->", type(error).__name__ + ":", error)
