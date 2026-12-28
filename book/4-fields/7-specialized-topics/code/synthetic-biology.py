# A switch made of two genes that silence each other. Every new gene also costs the cell something
def switch(a, b, push_a=0.0, hours=60, dt=0.01):
    for _ in range(int(hours / dt)):
        da = 4 / (1 + b**2) + push_a - a
        db = 4 / (1 + a**2) - b
        a, b = a + da * dt, b + db * dt
    return a, b

start = switch(0.1, 3.0)
print("start:           A %.1f  B %.1f" % start)
pushed = switch(*start, push_a=4.0)
after = switch(*pushed)
print("after a push:    A %.1f  B %.1f" % after, "(it remembers)")

# Cells that lose the circuit grow 10% faster. After some generations they rule
with_circuit, without = 0.999, 0.001
for generation in range(1, 101):
    without *= 1.1
    if generation % 50 == 0:
        print(f"generation {generation}: {with_circuit / (with_circuit + without):.0%} still carry it")
