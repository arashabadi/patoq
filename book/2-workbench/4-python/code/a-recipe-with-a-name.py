def per_10k(count, total, digits=1):
    """How many of every 10,000 molecules?"""
    share = count / total
    return round(share * 10_000, digits)

print(per_10k(10, 5_000))
print(per_10k(40, 20_000))
print(per_10k(total=20_000, count=41, digits=2))   # with names, the order is free

def forgetful(count, total):
    count / total                                  # it calculates and tells nobody

print(forgetful(10, 5_000))
