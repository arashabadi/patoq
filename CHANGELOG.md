# What changed

The same history, in English and Persian, is at the end of the [contributors page](https://arashabadi.github.io/patoq/contributors.html#history).

## 1.2.3, 26 December 2026

- In the Persian book Mirza explains the code line by line, in everyday words, while you scroll or when you press a line. The 1,367 sentences are in `assets/explain/`, and `scripts/check-explain.py` finds a line without one.
- There is one set of notebooks, and all of it is in English.
- A PDF or Markdown file from the book shows the version and the day you took it, inside the file and in its name.
- The notebook of the Conda lesson builds its room again from the recipe. Before this it stopped there on a new computer such as Colab.

## 1.2.2, 26 December 2026

- The book shows its own history, at the end of the contributors page. The version at the foot of each page leads there.

## 1.2.1, 26 December 2026

- Every lesson has a notebook, `notebooks/<lesson>.ipynb`, with a button that opens it in Google Colab. GitHub runs all 19 of them after each change.
- Above its title, each lesson shows its part of the book and the other lessons of that part.
- Pages no longer wait for Google Fonts. Where that server is slow or closed, they opened late or stayed empty.
- “How to help” is in clear groups, with the notebook pattern for new code, how to send a pull request, and a map of the repository.
- The code sections name only the versions that each lesson uses, and they say which blocks we have not run ourselves.
- The link can choose the language: `/fa`, `/en`, and for one page `/fa/terminal.html`. Without it the book opens in English.
- Mirza puts on his running headband when you scroll fast, and each frame of the scrolling costs less work.
- The code on the pages is again exactly the code of the files. A fault in our script had turned some `\n` into real new lines.
- Dead links, wrong lesson titles under the figures, a doubled list in the Contents and pictures without a description are repaired.

## 1.2.0, 26 December 2026

PATOQ came out: a free and interactive book in English and Persian, with Mirza, the moustached agent of Arash, as your guide.
