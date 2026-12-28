import numpy as np

# Lennard-Jones: a wall when too close, a pull when near, nothing when far
def energy(distance, size=3.4, depth=1.0):
    q = (size / distance) ** 6
    return 4 * depth * (q * q - q)

for r in (3.2, 3.4, 3.8, 5.0, 8.0):
    print(f"{r} Å: {energy(r):6.2f}")

r = np.linspace(3, 10, 7001)
print("best distance:", round(r[energy(r).argmin()], 2), "Å")

# Kd is the concentration at which half of the pockets are full
kd = 10
for drug in (1, 10, 100, 1000):
    print(f"{drug:4} nM: {drug / (drug + kd):.0%} of the pockets are full")
