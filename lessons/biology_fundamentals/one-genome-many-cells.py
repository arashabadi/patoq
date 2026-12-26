# The same eight genes in two cells. The numbers are invented
genes  = ["SNAP25", "SYT1", "NEFL", "ACTB", "GAPDH", "MYH1", "ACTA1", "CKM"]
nerve  = [90, 75, 60, 50, 55, 0, 1, 2]
muscle = [1, 0, 2, 55, 70, 85, 95, 80]

for gene, n, m in zip(genes, nerve, muscle):
    where = "both" if min(n, m) > 20 else "nerve" if n > m else "muscle"
    print(f"{gene:7} nerve {n:3}  muscle {m:3}  busy in: {where}")

# A piece of tissue mixes the cells into one number
for share in (0.02, 0.10):
    mix = share * nerve[0] + (1 - share) * muscle[0]
    print(f"{share:.0%} nerve cells in the piece: SNAP25 = {mix:.1f}")
# SNAP25 went up, but no cell changed. There were only more nerve cells
