allowed = {"T cell", "B cell", "monocyte", "unknown"}
# What the model said in five runs, and what an expert says. Invented
answers = {"CD3D CD3E": (["T cell"] * 5, "T cell"),
           "MS4A1 CD79A": (["B cell", "B cell", "B lymphocyte", "B cell", "B-cell"], "B cell"),
           "PECAM1 VWF": (["monocyte"] * 5, "unknown"),
           "LYZ S100A8": (["monocyte", "monocyte", "T cell", "monocyte", "unknown"], "monocyte")}

for markers, (said, truth) in answers.items():
    valid = [a for a in said if a in allowed]
    steady = max(said.count(a) for a in set(said)) / len(said)
    correct = said.count(truth) / len(said)
    assert 0 < steady <= 1
    print(f"{markers}: on the form {len(valid)} of 5, steady {steady:.0%}, right {correct:.0%}")
