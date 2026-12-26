import math

def unsure(mice, cells_per_mouse, between=2, inside=8):
    return math.sqrt(between**2 / mice + inside**2 / (mice * cells_per_mouse))

for mice in (3, 12):
    for cells in (10, 100, 10_000):
        print(f"{mice:2} mice, {cells:6,} cells from each: ± {unsure(mice, cells):.2f}")
# Ten thousand cells from three mice are worse than ten cells from twelve
