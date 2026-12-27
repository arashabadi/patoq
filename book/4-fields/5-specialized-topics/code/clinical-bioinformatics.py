def positive_means(ill, people=1000, sensitivity=0.90, specificity=0.95):
    healthy = people - ill
    true_alarm = ill * sensitivity
    false_alarm = healthy * (1 - specificity)
    return true_alarm, false_alarm, true_alarm / (true_alarm + false_alarm)

for ill in (10, 100, 300):
    t, f, share = positive_means(ill)
    print(f"{ill:3} ill of 1,000: {t:.0f} true and {f:.1f} false alarms -> ill if positive: {share:.0%}")
