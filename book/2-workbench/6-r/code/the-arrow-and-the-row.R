gene <- "CD3E"                      # the arrow gives a name to a value
counts <- c(4, 0, 9, 2)             # c() puts things in a row
print(counts * 10)                  # every number at once, without a loop
print(counts[1])                    # R counts from 1. Python would say 0 here
print(counts[counts > 1])           # keep only what answers yes
print(counts[-1])                   # leave out the first. In Python this is the last one!

names(counts) <- c("CD3E", "MS4A1", "LYZ", "NKG7")
print(counts["LYZ"])

n <- 4
print(1:n - 1)                      # the colon goes first: 0 1 2 3
print(1:(n - 1))                    # this is what most people mean
