import numpy as np

rng = np.random.default_rng(2)

# 1,000 signs. The machine says how sure it is, and it is usually right when it is sure
sure = rng.uniform(0.2, 1, 1000)
right = rng.uniform(size=1000) < sure

for limit in (0.0, 0.5, 0.8, 0.95):
    taken = sure >= limit
    precision = right[taken].mean()
    print(f"accept above {limit:.2f}: reads {taken.sum():4} signs, "
          f"{precision:.0%} of them right, {(~taken).sum():4} go to a person")
