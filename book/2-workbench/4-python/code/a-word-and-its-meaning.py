marker = {"CD3E": "T cell", "MS4A1": "B cell", "LYZ": "monocyte"}
print(marker["CD3E"])
marker["NKG7"] = "NK cell"                 # a new word, or a new meaning for an old one

print("ACTB" in marker)
print(marker.get("ACTB", "not a marker"))  # a word that may be missing

for gene, cell in marker.items():
    print(gene, "->", cell)
