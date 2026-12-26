# Copies are made at a fixed speed and lost as a share of what is there
def settle(made_per_hour, lost_share, hours=200):
    copies = 0.0
    for _ in range(hours):
        copies += made_per_hour - lost_share * copies
    return round(copies)

print("make 10, lose 10%:", settle(10, 0.10))
print("make 20, lose 10%:", settle(20, 0.10))
print("make 10, lose  5%:", settle(10, 0.05))
# The last two give the same count for two different reasons
