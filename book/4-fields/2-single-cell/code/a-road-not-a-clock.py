beta, gamma = 0.6, 0.3
young = finished = 0.0
step = 0.01

for i in range(2001):
    hour = i * step
    made = 6 if hour < 10 else 0
    velocity = beta * young - gamma * finished
    if i in (333, 1474):
        print(f"hour {hour:.1f}: young {young:.1f}, finished {finished:.1f}, velocity {velocity:+.1f}")
    young += step * (made - beta * young)
    finished += step * velocity

assert velocity < 0
