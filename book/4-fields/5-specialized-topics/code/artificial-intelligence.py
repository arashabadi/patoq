import numpy as np

rng = np.random.default_rng(4)
x = np.sort(rng.uniform(-1, 1, 40))
y = np.sin(3 * x) + rng.normal(0, 0.25, 40)       # a pattern plus noise

hidden = np.zeros(40, bool)
hidden[rng.choice(40, 25, replace=False)] = True   # keep 25 points away from the model

def error(knobs, points):
    curve = np.polynomial.Polynomial.fit(x[~hidden], y[~hidden], knobs, domain=[-1, 1])
    return np.sqrt(np.mean((curve(x[points]) - y[points]) ** 2))

for knobs in (1, 3, 8):
    seen, new = error(knobs, ~hidden), error(knobs, hidden)
    print(f"degree {knobs}: error on seen points {seen:.2f}, on hidden points {new:.2f}")
