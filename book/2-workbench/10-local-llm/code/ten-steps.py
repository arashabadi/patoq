right = 0.95


def all_right(steps, tries=1):
    one = 1 - (1 - right) ** tries
    return one**steps


assert all_right(1) == right
for steps in (1, 10, 30):
    print(f"{steps:>2} steps: {all_right(steps):.0%} go through without a mistake,",
          f"{all_right(steps, tries=2):.0%} if each step is checked and may try once more")
