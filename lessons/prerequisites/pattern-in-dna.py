import re

dna = "GCTATAAAGGCGTTACGTATAAACCGTAGGCATATAAAGC"
motif = "TATAAA"

def other_strand(seq):
    """The partner of each letter, read in its own direction."""
    return seq.translate(str.maketrans("ACGT", "TGCA"))[::-1]

# (?=...) also finds copies that overlap
def places(motif, seq):
    return [m.start() for m in re.finditer(f"(?={motif})", seq)]

print("this strand: ", places(motif, dna))
print("other strand:", places(other_strand(motif), dna))
print("expected by luck here:", round((len(dna) - 5) / 4**6, 3))
print("expected by luck in 3.1 billion letters:", round(3.1e9 / 4**6))
