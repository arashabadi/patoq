import re

# Weights of the blocks (monoisotopic, in daltons)
mass = {"G": 57.021, "A": 71.037, "S": 87.032, "P": 97.053, "V": 99.068, "T": 101.048,
        "L/I": 113.084, "N": 114.043, "D": 115.027, "Q": 128.059, "K": 128.095, "E": 129.043,
        "M": 131.040, "H": 137.059, "F": 147.068, "R": 156.101, "Y": 163.063, "W": 186.079}

# Each piece is one block longer than the one before
ladder = [0.0, 87.03, 158.07, 257.14, 386.18]
steps = [b - a for a, b in zip(ladder, ladder[1:])]
read = [min(mass, key=lambda block: abs(mass[block] - step)) for step in steps]
print([round(s, 2) for s in steps], "->", "".join(read))

# Trypsin cuts after K and R, but not when P comes next
protein = "MASVEKLLRPGTRSAVEK"
print(re.findall(r".*?(?:[KR](?!P)|$)", protein)[:-1])
