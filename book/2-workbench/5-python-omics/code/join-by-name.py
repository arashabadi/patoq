import pandas as pd

cells = pd.DataFrame({"cell": ["c1", "c2", "c3"], "sample": ["s1", "s2", "s3"]})
people = pd.DataFrame({"sample": ["s1", "s2", "s2"], "age": [50, 61, 16]})   # s2 twice, s3 missing

joined = cells.merge(people, on="sample", how="left")
print(joined)
print("cells before:", len(cells), " after:", len(joined))

# Say what you expect, and pandas checks it for you
try:
    cells.merge(people, on="sample", how="left", validate="many_to_one")
except pd.errors.MergeError as error:
    print("stopped:", str(error).split(";")[0])

print("without an age:", joined["age"].isna().sum())
