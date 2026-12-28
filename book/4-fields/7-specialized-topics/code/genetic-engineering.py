guide = "GACGTTACCA"                       # a real guide has 20 letters
dna = "TTGACGTTACCATGGCATTAGACGTAACCAAGGTTCGACGTTACCATCAGG"

def matches(dna, guide, allowed=2):
    n = len(guide)
    for i in range(len(dna) - n - 2):
        place, pam = dna[i:i + n], dna[i + n:i + n + 3]
        wrong = sum(a != b for a, b in zip(place, guide))
        if wrong <= allowed:
            yield i, place, pam, wrong

for i, place, pam, wrong in matches(dna, guide):
    if pam[1:] == "GG":                    # the PAM is NGG
        print(f"{i:2} {place} {pam}  wrong letters: {wrong}  cut after letter {i + len(guide) - 3}")
    else:
        print(f"{i:2} {place} {pam}  wrong letters: {wrong}  no PAM, no cut")

print(f"different words of 20 letters: {4**20:,}")
# Search the other strand too before you use a guide
