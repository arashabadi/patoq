# Every number is the place of one ATAC-seq cut. The numbers are invented
cuts = [12, 95, 210, 404, 409, 411, 417, 420, 422, 428, 433, 436, 441, 447, 610, 790]
window = 50

piles = {}
for cut in cuts:
    start = cut // window * window
    piles[start] = piles.get(start, 0) + 1

average = len(cuts) / (800 / window)
for start in range(0, 800, window):
    n = piles.get(start, 0)
    print(f"{start:3}-{start + window - 1:3} {'#' * n:12} {'open' if n > 5 * average else ''}")
