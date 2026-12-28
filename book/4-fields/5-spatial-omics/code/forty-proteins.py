import numpy as np

cells = ["fibroblast", "T cell", "red blood cell", "T cell"]
before = np.array([10, 12, 90, 11])
after = np.array([24, 124, 184, 322])
time_before, time_after = 100, 200

# Twice the time gives twice the glow, so scale it before you take it away
glow = before * time_after / time_before
signal = after - glow
limit = 50

assert signal.min() >= 0
print("without the first photo:", [c for c, v in zip(cells, after) if v > limit])
print("with it:", [c for c, v in zip(cells, signal) if v > limit])
