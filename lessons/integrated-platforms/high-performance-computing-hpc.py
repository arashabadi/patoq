def hours(workers, alone=6, shared=24):
    """Amdahl's law: a part nobody can share, and a part that is divided."""
    return alone + shared / workers

for workers in (1, 2, 4, 12, 24, 1_000_000):
    t = hours(workers)
    print(f"{workers:9,} workers: {t:5.1f} hours, {hours(1) / t:.2f} times faster")
