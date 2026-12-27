import math

# Two cells in a slice: x, y and depth of the centre, and the radius, all in micrometres
a = (10, 10, 2, 4)
b = (15, 10, 12, 4)

flat = math.dist(a[:2], b[:2])
real = math.dist(a[:3], b[:3])
touch = a[3] + b[3]

print(f"from above: {flat:.1f} µm apart ->", "they touch" if flat <= touch else "apart")
print(f"in depth:  {real:.1f} µm apart ->", "they touch" if real <= touch else "apart")
