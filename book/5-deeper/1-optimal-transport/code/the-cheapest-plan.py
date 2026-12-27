stores, sites = [0, 4, 8], [1, 5, 9]              # places on a line
have, need = [3, 4, 3], [3, 4, 3]
cost = [[abs(a - b) for b in sites] for a in stores]

def total(plan):
    return sum(plan[i][j] * cost[i][j] for i in range(3) for j in range(3))

def plans(have, need):
    """Every allowed table of whole loads."""
    if len(have) == 1:
        yield [list(need)]
        return
    a, b, c = need
    for i in range(min(a, have[0]) + 1):
        for j in range(min(b, have[0] - i) + 1):
            k = have[0] - i - j
            if k <= c:
                for rest in plans(have[1:], [a - i, b - j, c - k]):
                    yield [[i, j, k]] + rest

everything = list(plans(have, need))
crossed = [[0, 0, 3], [0, 4, 0], [3, 0, 0]]
best = min(everything, key=total)
print(len(everything), "allowed plans")
print("crossed roads:", total(crossed))
print("cheapest:     ", total(best), best)
