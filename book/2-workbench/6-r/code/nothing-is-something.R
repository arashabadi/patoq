age <- c(50, 61, NA, 34)            # NA: we do not know
print(mean(age))                    # one unknown makes the answer unknown
print(mean(age, na.rm = TRUE))      # leave it out, on purpose
print(age == NA)                    # a question nobody can answer
print(is.na(age))                   # ask it like this

adults <- age[age > 40]
print(adults)                       # the unknown person came along
print(age[which(age > 40)])         # only those we are sure of
