# In R the genes are rows and the samples are columns. In Python it is the other way round
counts <- matrix(c(10, 0, 90,   20, 5, 75,   40, 0, 160), nrow = 3,
                 dimnames = list(c("CD3E", "MS4A1", "ACTB"), c("s1", "s2", "s3")))
print(counts)
print(colSums(counts))                       # the total of each sample

per_100 <- t(t(counts) / colSums(counts)) * 100     # turn it, divide, turn it back
print(per_100)
wrong <- counts / colSums(counts) * 100      # no error. R divides down the columns
print(round(colSums(wrong)))                 # each sample should add up to 100

people <- data.frame(row.names = c("s1", "s3", "s2"), age = c(50, 61, 34))
print(all(colnames(counts) == rownames(people)))      # the same names, another order
people <- people[colnames(counts), , drop = FALSE]
stopifnot(all(colnames(counts) == rownames(people)))  # now they stand side by side
print(people)
