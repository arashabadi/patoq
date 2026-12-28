# Seven people in a row. Near is a distance; together is something you must see
place = {"a": 0.0, "b": 1.1, "c": 2.0, "d": 3.1, "e": 3.9, "f": 5.0, "g": 5.9}
holding_hands = {("d", "e")}

names = list(place)
near = [(p, q) for p, q in zip(names, names[1:]) if place[q] - place[p] < 1.0]
print("near:    ", near)
print("together:", [pair for pair in near if pair in holding_hands])

# For cells: near, one sends the signal, and the other one can hear it
cells = {1: {"x": 0, "sends": True, "hears": False}, 2: {"x": 12, "sends": False, "hears": True},
         3: {"x": 15, "sends": False, "hears": False}, 4: {"x": 90, "sends": False, "hears": True}}
print("could talk:", [(i, j) for i, p in cells.items() for j, q in cells.items()
                      if i != j and abs(p["x"] - q["x"]) <= 30 and p["sends"] and q["hears"]])
