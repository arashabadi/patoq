healthy = {"T cell": 500, "B cell": 300, "monocyte": 200}
ill = {"T cell": 500, "B cell": 300, "monocyte": 1000}


def share(blood):
    total = sum(blood.values())
    return {kind: n / total for kind, n in blood.items()}


before, after = share(healthy), share(ill)
assert abs(sum(after.values()) - 1) < 1e-9
for kind in healthy:
    print(f"{kind}: {before[kind]:.0%} -> {after[kind]:.0%}, but in truth {healthy[kind]} -> {ill[kind]}")
print(f"T cells for each B cell: {before['T cell'] / before['B cell']:.2f} -> {after['T cell'] / after['B cell']:.2f}")
