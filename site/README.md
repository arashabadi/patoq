# The site

How the book looks and moves. The words are not here: they are in [`book/`](../book/). `tools/assemble.py` puts both together.

| Folder | What is in it |
| --- | --- |
| `scripts/` | what every page needs |
| `figures/` | the pictures that move, and the line under each (`tips.js`) |
| `terminals/` | the practice terminals: `shell-core.js` is the small computer, `shell-labs.js` and `nf-labs.js` say what each step shows |
| `styles/` | `book.css` for every page, `home.css` for the first one |
| `pictures/`, `fonts/` | files as they are. No font comes from another server |
| `book-head.html`, `book-end.html` | what stands at the beginning and the end of every page. **The version of the book is in the first one** |
| `_quarto.yml` | the settings of Quarto. The list of chapters comes from the folders of `book/` |

| Script | What it does |
| --- | --- |
| `book.js` | the header, the contents, search, language, day and night, size of the text, the way to the next page |
| `lesson.js` | puts a picture beside the text on a wide screen, and into the text on a small one |
| `code.js` | the code of a section. Press a line: only that line lights up, and Mirza says at the foot of the page what it does |
| `mirza.js` | Mirza: how he moves, his faces, and his one bubble. Whoever needs him calls `window.mirza`: `read` (line by line), `card`, `talk`, `feel`, `act`. Nobody else draws him |
| `mirza-life.js` | when he does what: his greeting, his offers, his memory, what he notices, how often he may speak |
| `games.js` | the three questions, and the game of each lesson |
| `home.js`, `suggest.js` | the first page, and the forms |
| `ltr.js` | small helpers that must load first: Mirza’s drawing, Latin words in Persian text, and what a small screen is (`FLOW`) |
| `ot-*.js` | the deeper part of the lesson on optimal transport |

Rules that are easy to break:

- Nothing is pinned over the text on a small screen. `FLOW` in `ltr.js` and the same query in `book.css` must stay equal.
- Never ask the browser for sizes in every frame of scrolling. Measure once, and again when the size changes.
- No animation without an end. Respect `prefers-reduced-motion`. Only Mirza is always alive: short acts with rests between them, seldom beside a text, and nothing runs in the rests.
- One Mirza, one bubble, always at the foot of the page. A picture or a code block never makes a bubble of its own.
- Mirza offers a thing once. What he remembers is kept in the reader's own browser and goes nowhere, and one press makes him forget it.
- Sizes are in `rem`, so that the reader’s choice of size reaches everything. Only the header has its own.
- Links between pages are relative. Files are reached with `window.PATOQ_ROOT`, because the pages live in `/en/` and `/fa/`.
