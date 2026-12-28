gene = "CD3E"          # text stands between quotes
count = 42             # a whole number
share = 0.15           # a number with a point
found = True           # yes or no
note = None            # nothing here yet

count = count + 1      # take the old value, add one, keep it under the same name
print(gene, count)
print(f"{gene}: {count} molecules, {share:.0%} of the cell")

# The same sign does another job when the kind of value changes
print(4 + 2, "4" + "2")
print(type(count), type("42"))
