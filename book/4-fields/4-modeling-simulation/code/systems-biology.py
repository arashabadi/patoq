# The cell makes less when it sees much product. But it sees the level of some time ago
def loop(delay, steepness=6, hours=120, dt=0.05):
    level = [0.2]
    for i in range(int(hours / dt)):
        old = level[max(0, i - int(delay / dt))]
        made = 2 / (1 + old**steepness)
        level.append(level[-1] + (made - level[-1]) * dt)
    return level

for delay, steepness in [(0, 6), (3, 6), (3, 1)]:
    end = loop(delay, steepness)[-800:]           # the last 40 hours
    wave = max(end) - min(end)
    print(f"delay {delay} h, steepness {steepness}: level {min(end):.2f} to {max(end):.2f}",
          "-> waves" if wave > 0.05 else "-> steady")
