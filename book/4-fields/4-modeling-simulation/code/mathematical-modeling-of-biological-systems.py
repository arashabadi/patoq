def wave(r0, days_ill=5, people=10_000, days=400, dt=0.1):
    can_catch, ill, total_ill, peak = people - 10, 10.0, 10.0, 10.0
    for _ in range(int(days / dt)):
        new = r0 / days_ill * can_catch * ill / people * dt
        can_catch -= new
        ill += new - ill / days_ill * dt
        total_ill += new
        peak = max(peak, ill)
    return round(peak), round(total_ill)

for r0 in (0.8, 1.5, 2.0, 4.0):
    peak, total = wave(r0)
    immune = f"{1 - 1 / r0:.0%}" if r0 > 1 else "none"
    print(f"R0 {r0}: at most {peak:5} ill at once, {total:5} in all, immune share needed: {immune}")

# The question the model is good for: what do 20% fewer contacts change?
print("R0 2.0 with 20% fewer contacts:", wave(2.0 * 0.8))
