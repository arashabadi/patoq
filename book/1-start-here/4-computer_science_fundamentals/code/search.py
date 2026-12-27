def one_by_one(names, wanted):
    for looks, name in enumerate(names, 1):
        if name == wanted:
            return looks

def halving(names, wanted):
    low, high, looks = 0, len(names) - 1, 0
    while low < high:
        middle = (low + high) // 2
        looks += 1                  # one question: is it after the middle?
        if wanted > names[middle]:
            low = middle + 1
        else:
            high = middle
    return looks if names[low] == wanted else None

for size in (1024, 1_000_000):
    names = [f"gene_{i:07}" for i in range(size)]       # already sorted
    most = max(halving(names, names[0]), halving(names, names[-1]))
    print(f"{size:,} names: up to {one_by_one(names, names[-1]):,} looks, or {most} questions")
