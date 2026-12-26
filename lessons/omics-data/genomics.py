from collections import Counter
from math import comb

reference = "GATTACA"
reads = ["GATTACA", "GATCACA", "GATCACA", "GATTACA", "GATCACA", "GCTTACA",
         "GATCACA", "GATTACA", "GATCACA", "GATTACA", "GATCACA"]

for i, ref in enumerate(reference):
    seen = Counter(read[i] for read in reads)
    other, n = max(((b, k) for b, k in seen.items() if b != ref),
                   key=lambda q: q[1], default=("-", 0))
    share = n / len(reads)
    call = "a real difference?" if share > 0.2 else "a mistake" if n else ""
    print(i + 1, ref, dict(seen), call)

# Six or more machine errors in 11 reads, with one error in 1,000 letters (Q30)
error = 10 ** (-30 / 10)
luck = sum(comb(11, k) * error**k * (1 - error)**(11 - k) for k in range(6, 12))
print(f"by luck: {luck:.1e}")
