import numpy as np

rng = np.random.default_rng(1)
places = 400
crowd = rng.gamma(5, 1, places)                      # how many cells are in each place
genes = {f"gene_{i}": crowd + rng.normal(0, 0.8, places) for i in range(1, 8)}
genes["the_one_you_need"] = rng.normal(5, 1, places)      # does not follow the crowd

truth = np.array(list(genes.values()))
model = np.array([crowd + rng.normal(0, 0.5, places) for _ in genes])  # it only learned the crowd

scores = [np.corrcoef(m, t)[0, 1] for m, t in zip(model, truth)]
lazy = [np.corrcoef(crowd, t)[0, 1] for t in truth]       # counting nuclei, nothing else
print(f"average score {np.mean(scores):.2f}, lazy guess {np.mean(lazy):.2f}")
for name, s in zip(genes, scores):
    print(f"  {name:17} {s:5.2f}", "<- failed" if s < 0.3 else "")
