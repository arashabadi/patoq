reading, writing = 300, 30


def seconds(read, thought, answer):
    return read / reading + (thought + answer) / writing


print(f"short question, short answer: {seconds(200, 0, 300):.0f} s")
print(f"the same, but it thinks first: {seconds(200, 2000, 300):.0f} s")
print(f"with a long file in front: {seconds(12000, 0, 300):.0f} s")

# For each piece it must carry all working weights through the memory once
road = 120
for name, working in {"all 27 billion weights work": 16.5, "35 billion, but 3 of them work": 1.8}.items():
    assert working < road
    print(f"{name}: at most {road / working:.0f} pieces a second")
