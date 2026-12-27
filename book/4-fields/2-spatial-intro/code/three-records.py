import numpy as np

# Three records of the same cells, joined by the number of the cell
picture = np.zeros((40, 40), int)                 # each pixel holds a cell number, 0 is empty
picture[5:12, 6:14] = 1
picture[20:30, 18:26] = 2
table = {1: {"CD3E": 7, "MS4A1": 0}, 2: {"CD3E": 0, "MS4A1": 9}}
place_um = {1: (4.75, 4.0), 2: (10.75, 12.25)}    # x, y in micrometres
pixel_um = 0.5

for cell in table:
    rows, cols = np.nonzero(picture == cell)
    centre = (float(cols.mean() * pixel_um), float(rows.mean() * pixel_um))
    miss = np.hypot(centre[0] - place_um[cell][0], centre[1] - place_um[cell][1])
    print(f"cell {cell}: {table[cell]}  picture {centre}  table {place_um[cell]}  miss {miss:.2f} µm")

assert set(np.unique(picture)) - {0} == set(table) == set(place_um), "the records do not fit"
