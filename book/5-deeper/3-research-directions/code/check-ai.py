# One row for each cell. The assistant counted rows, but the donors are the people
cells = [("donor_1", f"cell_{i}") for i in range(100)] + \
        [("donor_2", f"cell_{i}") for i in range(900)]

def count(cells):
    donors = {}
    for donor, _ in cells:
        donors[donor] = donors.get(donor, 0) + 1
    return donors

print("rows:", len(cells), " donors:", len(count(cells)), count(cells))

# Copy one row twice: the rows grow, the donors must not
copied = cells + [cells[0]]
print("rows:", len(copied), " donors:", len(count(copied)), " different cells:", len(set(copied)))

# Pooled, the second person has nine times the weight. One mean per person is fair
value = {"donor_1": 10, "donor_2": 20}
print("pooled mean:", sum(value[d] for d, _ in cells) / len(cells))
print("mean of the two people:", sum(value.values()) / len(value))
