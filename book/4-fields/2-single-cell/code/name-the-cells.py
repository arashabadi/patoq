markers = {"T cell": ["CD3D", "CD3E"], "B cell": ["MS4A1", "CD79A"], "monocyte": ["LYZ", "S100A8"]}
groups = {
    0: {"CD3D": 2.1, "CD3E": 1.8, "LYZ": 0.2},
    1: {"MS4A1": 2.4, "CD79A": 2.0, "CD3E": 0.1},
    2: {"PECAM1": 2.2, "VWF": 1.9, "LYZ": 0.3},
    3: {"CD3D": 1.9, "CD3E": 1.7, "MS4A1": 2.0, "CD79A": 1.8},
}

for group, level in groups.items():
    score = {kind: sum(level.get(g, 0) for g in genes) / len(genes) for kind, genes in markers.items()}
    second, best = sorted(score, key=score.get)[-2:]
    assert score[best] >= score[second]
    if score[best] < 1:
        name = "unknown. Look at its own top genes"
    elif score[second] > score[best] / 2:
        name = f"{best} and {second}. Two cells in one drop?"
    else:
        name = best
    print(f"group {group}: {name}")
