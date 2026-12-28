genes = ["CD3E", "MS4A1", "LYZ", "NKG7"]
print(genes[0], genes[-1])     # the first one has the number 0
print(genes[1:3])              # from number 1 up to, but not with, number 3
genes.append("GNLY")
print(len(genes), "genes")

# A text is a row of letters, and the same rules hold
dna = "ATGGCCTAA"
print(dna[0:3], dna.count("G"))

# The second codon. A BED file counts like Python. A GTF file counts from 1 and includes the end
bed_start, bed_end = 3, 6
gtf_start, gtf_end = 4, 6
print(dna[bed_start:bed_end], dna[gtf_start - 1:gtf_end])
