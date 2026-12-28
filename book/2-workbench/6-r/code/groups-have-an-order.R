group <- factor(c("treated", "control", "treated", "control"))
print(levels(group))                        # in the order of the alphabet: control comes first

drug <- factor(c("aspirin", "placebo", "aspirin", "placebo"))
print(levels(drug))                         # now the drug stands first, by accident
drug <- relevel(drug, ref = "placebo")      # say who the others are compared with
print(levels(drug))

# A factor hides numbers behind its words
dose <- factor(c("10", "20", "10"))
print(as.numeric(dose))                     # places in the list, not doses
print(as.numeric(as.character(dose)))
