# The standard genetic code, in the order T, C, A, G
from itertools import product

letters = "TCAG"
blocks = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"
code = {"".join(c): b for c, b in zip(product(letters, repeat=3), blocks)}

def translate(dna):
    protein = ""
    for i in range(0, len(dna) - 2, 3):
        block = code[dna[i:i + 3]]
        if block == "*":          # stop
            break
        protein += block
    return protein

healthy = "ATGGTGCATCTGACTCCTGAGGAG"   # the start of beta globin
sickle  = "ATGGTGCATCTGACTCCTGTGGAG"   # one letter is different

print(translate(healthy))
print(translate(sickle))
for i, (a, b) in enumerate(zip(translate(healthy), translate(sickle))):
    if a != b:
        print(f"{a} became {b}: place {i} without the first M, {i + 1} with it")
print("words:", len(code), " stops:", blocks.count("*"))
