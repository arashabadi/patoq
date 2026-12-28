import numpy as np
from scipy.spatial.distance import pdist
from sklearn.manifold import TSNE

rng = np.random.default_rng(0)
kinds, each = 8, 40
# Every kind has a gene of its own, so all kinds are equally far from each other
middles = 10 * np.eye(kinds)
cells = np.repeat(middles, each, axis=0) + rng.normal(0, 1, (kinds * each, kinds))
flat = TSNE(random_state=0).fit_transform(cells)


def longest_to_shortest(space):
    gaps = pdist(space.reshape(kinds, each, -1).mean(axis=1))
    return gaps.max() / gaps.min()


assert longest_to_shortest(cells) < 1.1
print(f"real distances, longest to shortest: {longest_to_shortest(cells):.1f}")
print(f"on the flat map: {longest_to_shortest(flat):.1f}")
