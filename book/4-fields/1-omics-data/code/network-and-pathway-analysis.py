edges = [("hub", "a"), ("hub", "b"), ("hub", "c"), ("hub", "d"), ("hub", "e"),
         ("a", "b"), ("d", "f")]

def neighbours(edges, gone=()):
    links = {p: set() for e in edges for p in e if p not in gone}
    for p, q in edges:
        if p in links and q in links:
            links[p].add(q)
            links[q].add(p)
    return links

def pieces(links):
    left, found = set(links), []
    while left:
        group, queue = set(), [left.pop()]
        while queue:
            p = queue.pop()
            group.add(p)
            queue += links[p] - group
        left -= group
        found.append(sorted(group))
    return sorted(found)

links = neighbours(edges)
print("degree:", {p: len(q) for p, q in links.items()})
print("all points:     ", pieces(links))
print("without the hub:", pieces(neighbours(edges, gone={"hub"})))
print("without f:      ", pieces(neighbours(edges, gone={"f"})))
