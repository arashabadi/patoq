from math import exp, factorial

# The mean number of cells for each drop. You choose it when you load the machine
loads = [0.05, 0.1, 0.3]


def chance(k, load):
    return load**k * exp(-load) / factorial(k)


for load in loads:
    empty, one = chance(0, load), chance(1, load)
    more = 1 - empty - one
    shared = more / (one + more)
    assert 0 < shared < 1
    print(f"{load} cells per drop: {empty:.0%} of the drops empty, {shared:.1%} of the full ones shared")
