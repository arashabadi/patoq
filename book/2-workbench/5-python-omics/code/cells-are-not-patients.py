import numpy as np
from scipy import stats

rng = np.random.default_rng(4)

def study():
    """Three healthy and three ill people, 200 cells each. The disease does nothing here."""
    people = rng.normal(5, 1, 6)                       # people differ from each other
    return rng.normal(people[:, None], 1, (6, 200))    # and so do the cells inside a person

def false_alarms(test, studies=500):
    return np.mean([test(study()) < 0.05 for _ in range(studies)])

by_cell = lambda x: stats.ttest_ind(x[:3].ravel(), x[3:].ravel()).pvalue
by_person = lambda x: stats.ttest_ind(x[:3].mean(axis=1), x[3:].mean(axis=1)).pvalue

print(f"cells as samples:  {false_alarms(by_cell):.0%} false alarms")
print(f"people as samples: {false_alarms(by_person):.0%} false alarms")
