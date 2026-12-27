# What is ready, what is needed, and how far. The distances are rough and only for practice
ready  = {"Lebanon": 3, "Sardis": 4, "Bactria": 3}
needed = {"beams": 3, "gold": 4, "stone": 3}
road = {("Lebanon", "beams"): 1.2, ("Lebanon", "gold"): 1.9, ("Lebanon", "stone"): 2.4,
        ("Sardis", "beams"): 2.0,  ("Sardis", "gold"): 1.6,  ("Sardis", "stone"): 2.6,
        ("Bactria", "beams"): 2.8, ("Bactria", "gold"): 2.5, ("Bactria", "stone"): 1.7}

assert sum(ready.values()) == sum(needed.values()), "not enough goods, or too many"

plan = {("Lebanon", "beams"): 3, ("Sardis", "gold"): 4, ("Bactria", "stone"): 3}
print("effort:", round(sum(load * road[way] for way, load in plan.items()), 1))
