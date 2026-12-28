atom = {"C": 12.0, "H": 1.00782503, "N": 14.00307400, "O": 15.99491462}
proton = 1.00727647
known = {"glucose": {"C": 6, "H": 12, "O": 6},
         "fructose": {"C": 6, "H": 12, "O": 6},
         "theophylline": {"C": 7, "H": 8, "N": 4, "O": 2}}
measured = 181.0708


def ppm(name):
    true = sum(atom[a] * n for a, n in known[name].items()) + proton
    return (measured - true) / true * 1e6


assert ppm("glucose") == ppm("fructose")
for limit in (10, 3):
    print(f"within {limit} ppm:", [name for name in known if abs(ppm(name)) <= limit])
