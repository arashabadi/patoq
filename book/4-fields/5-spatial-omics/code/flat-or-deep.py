import numpy as np
from scipy.spatial import cKDTree

rng = np.random.default_rng(0)
crowd = 0.0005
reach = 12


def really_near(thick):
    n = int(300 * 300 * thick * crowd)
    cells = rng.uniform(0, [300, 300, thick], (n, 3))
    flat = cKDTree(cells[:, :2]).query_pairs(reach, output_type="ndarray")
    true = np.linalg.norm(cells[flat[:, 0]] - cells[flat[:, 1]], axis=1)
    return np.mean(true <= reach)


assert really_near(5) > really_near(30)
for thick in (5, 10, 30):
    print(f"{thick} µm thick: {really_near(thick):.0%} of the neighbours in the photo really are")
