# The wall: read the mark, place the brick, take the next one
pile = [("lion", 3), ("flower", 1), ("archer", 4), ("wing", 2), ("broken", None)]
wall, aside = {}, []

for brick, mark in pile:
    if mark is None:
        aside.append(brick)
    else:
        wall[mark] = brick
print([wall[m] for m in sorted(wall)], "aside:", aside)

# The same idea in biology: the share of G and C in a DNA text
def gc_share(seq):
    known = [letter for letter in seq.upper() if letter in "ACGT"]
    if not known:                   # an empty text, or only N
        return None
    return sum(letter in "GC" for letter in known) / len(known)

for seq in ("GATTACA", "GGNNCC", ""):
    print(repr(seq), gc_share(seq))
