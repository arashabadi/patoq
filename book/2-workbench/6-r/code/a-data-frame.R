cells <- data.frame(
  cell  = c("c1", "c2", "c3", "c4"),
  donor = c("A", "A", "B", "B"),
  genes = c(2100, 340, 1800, 2600)
)
str(cells)                                  # the first thing to ask of any object
print(cells$genes)                          # one column
print(cells[cells$genes > 500, ])           # rows before the comma, columns after it

# The pipe |> hands the result to the next step. Read it as "and then"
cells |>
  subset(genes > 500) |>
  aggregate(genes ~ donor, data = _, FUN = mean) |>
  print()
