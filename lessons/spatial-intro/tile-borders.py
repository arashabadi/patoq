# Cells of 20 µm on a strip of 1,000 pixels, cut into tiles of 250. One pixel is 0.5 µm
centres = [60, 130, 245, 252, 330, 495, 505, 610, 748, 760, 880]
half_cell, tile, overlap = 20, 250, 40

def tiles_that_see(centre):
    return [t for t in range(4)
            if centre + half_cell <= (t + 1) * tile + overlap and centre - half_cell >= t * tile - overlap]

seen = [(c, t) for c in centres for t in tiles_that_see(c)]
kept = [(c, t) for c, t in seen if t * tile <= c < (t + 1) * tile]    # the tile with the centre keeps it

print("real cells:", len(centres))
print("seen by all tiles together:", len(seen))
print("after the rule:", len(kept))
assert [c for c, _ in kept] == centres
