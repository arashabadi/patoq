genes_seen = {"cell_1": 812, "cell_2": 95, "cell_3": 1540}

kept = []
for name, n in genes_seen.items():
    if n >= 500:
        kept.append(name)
    else:
        print("leave out", name, "with", n, "genes")
print("kept:", kept)

# The same loop in one line. Agents write it like this
short = [name for name, n in genes_seen.items() if n >= 500]
assert short == kept
print("the same:", short)
