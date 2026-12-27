import math

def level(half_life, dose=100, every=12, days=10, low=60, high=250):
    left = 0.5 ** (every / half_life)          # the share that stays until the next pill
    before = 0.0
    for _ in range(days * 24 // every):
        after = before + dose                  # just after the pill
        before = after * left                  # just before the next one
    if after > high:
        verdict = "too high"
    elif before < low:
        verdict = "too low before the next pill"
    else:
        verdict = "in the helpful range"
    return round(before), round(after), verdict

for name, half_life in [("usual", 12), ("slow", 24), ("fast", 4)]:
    print(name, "body:", level(half_life))

# Half the clearance, twice the average level
print("average level, usual and slow:",
      [round(100 / 12 / (math.log(2) / h)) for h in (12, 24)])
