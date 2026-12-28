set.seed(1)
mice <- data.frame(
  batch = factor(rep(c("day1", "day2"), each = 6)),
  group = factor(rep(c("control", "treated"), times = 6))
)
# The truth: the drug adds 2, the second day adds 5
mice$expression <- 10 + 2 * (mice$group == "treated") + 5 * (mice$batch == "day2") + rnorm(12, sd = 0.5)

show <- function(model) round(coef(summary(model))[, c("Estimate", "Pr(>|t|)")], 4)
print(show(lm(expression ~ group, data = mice)))              # explain it by the group alone
print(show(lm(expression ~ batch + group, data = mice)))      # by the day and the group

mice$group <- relevel(mice$group, ref = "treated")            # one word turns the sign around
print(show(lm(expression ~ batch + group, data = mice)))
