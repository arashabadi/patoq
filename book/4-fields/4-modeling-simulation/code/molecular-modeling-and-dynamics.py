# A chain on a grid. O avoids water, w likes it. Two O side by side win one point
from itertools import product

chain = "OwOwwOwO"
moves = {"R": (1, 0), "L": (-1, 0), "U": (0, 1), "D": (0, -1)}

def walk(path):
    spots = [(0, 0)]
    for m in path:
        x, y = spots[-1]
        spot = (x + moves[m][0], y + moves[m][1])
        if spot in spots:                      # two blocks cannot share a place
            return None
        spots.append(spot)
    return spots

def points(spots):
    return sum(chain[i] == chain[j] == "O" and
               abs(spots[i][0] - spots[j][0]) + abs(spots[i][1] - spots[j][1]) == 1
               for i in range(len(spots)) for j in range(i + 2, len(spots)))

shapes = [s for p in product("RLUD", repeat=len(chain) - 2) if (s := walk("R" + "".join(p)))]
best = max(shapes, key=points)
print(len(shapes), "possible shapes, straight chain:", points(walk("R" * 7)), "best:", points(best))

for y in range(max(q[1] for q in best), min(q[1] for q in best) - 1, -1):
    print(" ".join(chain[best.index((x, y))] if (x, y) in best else "."
                   for x in range(min(q[0] for q in best), max(q[0] for q in best) + 1)))
print("shapes of 100 blocks with 3 positions each:", f"{3**100:.0e}")
