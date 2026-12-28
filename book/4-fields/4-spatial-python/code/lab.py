import numpy as np

rng = np.random.default_rng(7)

# A ball of T cells inside a tissue of B cells
where = rng.uniform(0, 300, (600, 2))
kind = np.where(np.linalg.norm(where - 150, axis=1) < 60, "T", "B")
gap = np.linalg.norm(where[:, None] - where[None, :], axis=2)

def b_share(kind, reach):
    """Among the neighbours of T cells, how many are B cells?"""
    close = (gap <= reach) & (gap > 0)
    around_t = close[kind == "T"]
    return around_t[:, kind == "B"].sum() / around_t.sum()

for reach in (15, 30, 60, 100):
    real = b_share(kind, reach)
    luck = [b_share(rng.permutation(kind), reach) for _ in range(200)]
    lower = np.mean([q <= real for q in luck])
    print(f"{reach:3} µm: {real:.0%} B cells, by luck {np.mean(luck):.0%}, "
          f"shuffles as low as this: {lower:.1%}")
