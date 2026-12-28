def basin(inflow, k, level=0.0, hours=200, dt=0.1):
    """change = inflow - k * level"""
    path = [level]
    for _ in range(int(hours / dt)):
        level += (inflow - k * level) * dt
        path.append(level)
    return path

print("k = 0.1 settles at", round(basin(10, 0.1)[-1], 1))
print("k = 0.2 settles at", round(basin(10, 0.2)[-1], 1))

# How long until half of the way? Only k decides
for inflow, k in [(10, 0.1), (50, 0.1), (10, 0.2)]:
    path = basin(inflow, k)
    half = next(i for i, x in enumerate(path) if x >= path[-1] / 2) * 0.1
    print(f"inflow {inflow}, k {k}: half way after {half:.1f} hours")
