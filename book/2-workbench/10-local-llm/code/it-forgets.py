import re

talk = ["Never install a package without asking me.", "The raw samples are in the folder raw.",
        "Keep cells with at least 200 genes.", "Figure 5 shows the lungs.",
        "Make the title larger.", "Now make it blue.", "Thanks, that looks good."]
room = 3
small = {"the", "a", "is", "in", "me", "it", "to", "now", "may", "i", "with", "at", "of"}


def words(line):
    return set(re.findall(r"[a-z]+", line.lower())) - small


question = "May I install a package to read the samples?"
desk = talk[-room:]
archive = sorted(talk, key=lambda line: len(words(line) & words(question)), reverse=True)

assert talk[0] not in desk
print("on the desk:", desk)
print("from the archive:", archive[:2])
