---
title: "Where to begin"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/prerequisites.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/prerequisites.html>

# How do you read something nobody can read?

I start by looking for patterns. Let’s try it with Old Persian cuneiform, a script made of wedge-shaped marks, then with [DNA](https://www.genome.gov/genetics-glossary/Deoxyribonucleic-Acid).

## Find the word that comes back.

I’ve picked a short [inscription](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/) from the palace of Darius at [Persepolis](https://www.livius.org/articles/place/persepolis/), an ancient royal center in Iran. Drag across it. Can you spot a word you’ve seen before?

> **Mirza: You walk past the same yellow door three times in a strange town.**
>
> You do not know what is behind it, but now you know that it matters. Patterns begin like this.

I keep seeing the same seven signs. Even before we know what they mean, we can mark where they occur.

Old Persian writing is partly a syllabary: one sign often stands for a consonant with its vowel, such as *xa* or *ya*. A small slanted wedge separates the words. That wedge is a gift to a decipherer, because it shows where a word begins and ends before anybody can read a single sound. DNA has no such wedge. Finding where its “words” begin is a whole branch of bioinformatics.

Now check the [translation](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/). That word means “king.” It even turns up inside “king of kings.” Where does the pattern show up inside a longer word?

This is close to how the script was really opened. In 1802 Georg Friedrich Grotefend guessed that royal inscriptions repeat a formula: a name, “great king, king of kings, son of …”. He looked for a word that repeats and grows an ending, and matched it with the known family of Darius and Xerxes. A guess, a pattern and an outside fact that can prove it wrong. That is also the method of this book.

<img src="figures/script-en.svg" style="width:62.0%" alt="An inscription of Darius with one word repeated" />

``` python
# Find the word that comes back, in the names of a royal inscription
text = "great king king of kings king of Persia king of lands"
words = text.split()

for word in sorted(set(words), key=words.count, reverse=True)[:3]:
    print(word, words.count(word))

# The pattern also hides inside a longer word
print([w for w in words if "king" in w and w != "king"])
```

What it printed when we ran it:

``` default
king 4
of 3
kings 1
['kings']
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb#scrollTo=section-first-pattern)

## DNA is a long text too.

DNA is written with only four letters: A, C, G and T. Slide the small window along the text. The rule is the same. Look for what comes back.

One copy of the human genome has about 3.1 billion letters. DNA is also double: A always faces T, and C faces G. So the second strand is not new information, but it runs in the opposite direction, and a real search must read both. The partner of TATAAA, read in its own direction, is TTTATA.

> **Mirza: The same bell at eight every morning probably means school. Probably.**
>
> You still have to look out of the window. In DNA too, a repeated word is a reason to look, not an answer.

TATAAA appears three times here. In some genes, a word like this sits just before the place where copying begins. Biologists call it the TATA box.

Where this box exists, it usually sits about 25 to 35 letters before the start of copying. A protein called TBP holds it and bends the DNA, and the copying machine gathers around. But most human genes have no clear TATA box. So “no TATA box” never means “no gene”. A motif is a tendency, not a law.

> **Mirza: A word in a short note is a surprise. The same word in a library is not.**
>
> Find “cat” on one page and you smile. Find it in a million books and you say: of course. So first ask how large the text was.

A repeat is a clue, not a proof. Short words also come back by luck. To tell the two apart you need biology, mathematics and computing together. That mix is bioinformatics.

Let us count the luck. If all four letters were equally common, a given word of six letters would appear once in every 4 × 4 × 4 × 4 × 4 × 4 = 4,096 places. In our 42 letters we expect about 0.01 of them and we saw three, so something is going on (I put them there). In three billion letters you expect more than 700,000 by luck alone. The same word is a surprise in a short text and noise in a long one.

<img src="figures/motif-en.svg" style="width:62.0%" alt="A repeated word in DNA" />

``` python
import re

dna = "GCTATAAAGGCGTTACGTATAAACCGTAGGCATATAAAGC"
motif = "TATAAA"

def other_strand(seq):
    """The partner of each letter, read in its own direction."""
    return seq.translate(str.maketrans("ACGT", "TGCA"))[::-1]

# (?=...) also finds copies that overlap
def places(motif, seq):
    return [m.start() for m in re.finditer(f"(?={motif})", seq)]

print("this strand: ", places(motif, dna))
print("other strand:", places(other_strand(motif), dna))
print("expected by luck here:", round((len(dna) - 5) / 4**6, 3))
print("expected by luck in 3.1 billion letters:", round(3.1e9 / 4**6))
```

What it printed when we ran it:

``` default
this strand:  [2, 17, 32]
other strand: []
expected by luck here: 0.009
expected by luck in 3.1 billion letters: 756836
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb#scrollTo=section-pattern-in-dna)

## Where do you stand today?

Biology asks the question. Mathematics says how sure we can be. Computing does the work when there are millions of letters.

Take the question from the last picture. Biology says where a TATA box could matter. Mathematics says how many to expect by luck. Computing looks through three billion places in seconds. Remove one of them and the answer breaks: a list without meaning, a story without numbers, or a good idea that nobody can test.

> **Mirza: Before you ask the way, find the red “you are here” on the map.**
>
> Then walk to the corner that is farthest from you. The part you know least makes the biggest difference.

Put the orange face where you feel at home. Almost nobody starts in the middle. The corner that is farthest from you is where one hour of reading helps most.

Choose a corner: [Biology](https://arashabadi.github.io/patoq/en/biology_fundamentals.html), [Mathematics](https://arashabadi.github.io/patoq/en/mathematics_fundamentals.html) or [Computing](https://arashabadi.github.io/patoq/en/computer_science_fundamentals.html). Each one takes a few minutes and starts from zero.

<img src="figures/triangle-en.svg" style="width:62.0%" alt="Your place between biology, mathematics and computing" />

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Change one letter of the word you search for.**

  ``` default
  - motif = "TATAAA"
  + motif = "TATAGA"
  ```

  The list is empty. One letter was enough to lose all three places.

  Living things tolerate small differences and an exact search does not. When a tool finds nothing, ask what it was allowed to find.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/prerequisites.ipynb) also runs in Jupyter. The files are in [`1-prerequisites/code/`](https://github.com/arashabadi/patoq/tree/main/book/1-start-here/1-prerequisites/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13.

## Read the source

- [Good enough practices in scientific computing](https://doi.org/10.1371/journal.pcbi.1005510)

  Wilson and others. PLOS Computational Biology, 2017

  Simple habits for people who are just starting to work with data.

- [Molecular Structure of Nucleic Acids](https://doi.org/10.1038/171737a0)

  Watson, Crick. Nature, 1953

  One page that described the shape of DNA. It is short enough to read today.

- [The inscription DPa](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/)

  Livius.org

  The words of the stone above, with a translation.
