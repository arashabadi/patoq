import math

words = {"mirza": "GATTACAGATTACAGATTACA",
         "sara":  "GATTACAGATCACAGATTACA",
         "omid":  "GATTGCAGATTACACATTGCA",
         "roya":  "GATTGCAGATTACACATCGCA"}

def distance(a, b):
    share = sum(x != y for x, y in zip(a, b)) / len(a)
    return -0.75 * math.log(1 - 4 / 3 * share)      # Jukes-Cantor: some places changed twice

# UPGMA: join the two closest groups, again and again
groups = {name: [name] for name in words}
def gap(p, q):
    pairs = [(a, b) for a in groups[p] for b in groups[q]]
    return sum(distance(words[a], words[b]) for a, b in pairs) / len(pairs)

while len(groups) > 1:
    names = list(groups)
    d, p, q = min((gap(p, q), p, q) for i, p in enumerate(names) for q in names[i + 1:])
    print(f"join {p} and {q} at {d:.3f}")
    groups[f"({p},{q})"] = groups.pop(p) + groups.pop(q)
print("tree:", next(iter(groups)))

# The number of possible unrooted trees for n species
for n in (4, 10):
    print(n, "species:", math.prod(range(1, 2 * n - 4, 2)), "trees")
