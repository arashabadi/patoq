values = {"A": 96, "B": 98}

for start in (0, 95):
    heights = {k: v - start for k, v in values.items()}
    ratio = heights["B"] / heights["A"]
    print(f"axis from {start}: B looks {ratio:.2f} times as tall as A")
    for k, h in heights.items():
        print("  ", k, "#" * round(40 * h / max(heights.values())))

# The same mean, two different stories
close = [49, 50, 50, 50, 51]
one_high = [30, 30, 30, 30, 130]
print(sum(close) / 5, sum(one_high) / 5)
