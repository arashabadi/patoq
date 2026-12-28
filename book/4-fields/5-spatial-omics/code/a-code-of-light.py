# On (1) or off (0) in each of eight rounds of photographs
book = {"CD3E": "11110000", "MS4A1": "11001100", "LYZ": "10101010", "blank": "00111100"}
dots = ["11110000", "11010000", "10101011", "11000000", "00111100"]


def differences(a, b):
    return sum(x != y for x, y in zip(a, b))


def read(dot):
    best = min(book, key=lambda gene: differences(dot, book[gene]))
    # The words differ in four rounds, so one mistake still leads home, and two do not
    return best if differences(dot, book[best]) <= 1 else "thrown away"


words = list(book.values())
assert all(differences(a, b) >= 4 for a in words for b in words if a != b)
for dot in dots:
    print(dot, "->", read(dot))
