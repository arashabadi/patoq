# Find the word that comes back, in the names of a royal inscription
text = "great king king of kings king of Persia king of lands"
words = text.split()

for word in sorted(set(words), key=words.count, reverse=True)[:3]:
    print(word, words.count(word))

# The pattern also hides inside a longer word
print([w for w in words if "king" in w and w != "king"])
