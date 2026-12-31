# PATOQ architecture

PATOQ teaches scientific judgment through biological questions, small projects and reproducible work. The English and Persian editions share one set of concepts and stable addresses. Each edition serves readers with a phone, a browser and intermittent internet. See the [Version 2 roadmap](ROADMAP.md) for scope and release gates.

## Where a change belongs

| Place | Owns |
| --- | --- |
| `book/<part>/<number>-<lesson>/` | The bilingual `text.qmd`, code, experiments, saved results, formulas and Mirza. Optional `knowledge.json` attaches questions, concepts and related sections to this lesson. |
| `book/shared/` | Material shared by the whole book. Add shared concept, evidence, project and path records when multiple lessons actually use them. |
| `site/` | Interaction, presentation, accessibility and offline runtime. |
| `tools/` | Source validation, Quarto assembly, exports and checks. Generated copies live under `.build/`. |
| `notebooks/` | Colab notebooks generated from lesson sources. |
| `extras/` | The original wiki and puzzle. |

A lesson ID comes from the part of its folder name after the number. Use explicit QMD anchors for sections that other content references. The shared record ID is `lesson#section` and each language adds its own URL. Moving a lesson or changing its title leaves that ID intact. Keep old URLs and anchors as redirects or aliases when a migration requires a new address.

The source files and their Git history are the record. HTML, Markdown exports, search indexes, vector files and graphs are reproducible views. Reading, editing and validating a supported lesson work with the existing tools and publicly licensed inputs.

## Section metadata and build outputs

The optional `knowledge.json` in a lesson folder is an object keyed by explicit `text.qmd` anchors. Each annotated section can carry:

- `questions` with an `en` list and a `fa` list. Include real ways to ask about material covered by the section.
- `concepts` with stable lowercase slugs. Reuse an existing slug for the same concept.
- `related` with explicit `lesson#section` targets. Use it for a useful reading connection. Future evidence and prerequisite relations will carry their own meaning and provenance.

For an example, see [Python for omics metadata](book/2-workbench/5-python-omics/knowledge.json). Add metadata only where it helps a reader find or use something. Run `tools/check.sh --quick` to catch malformed records, duplicate keys and missing anchors. For text, notebook or code edits, follow [CONTRIBUTING.md](CONTRIBUTING.md).

1. `tools/assemble.py` discovers lessons through `tools/lessons.py`. `tools/knowledge.py` validates and collects metadata at the same time.
2. Quarto renders the book. `tools/downloads.ts` extracts the searchable text in each language from the same trees used for the Markdown and PDF exports.
3. `tools/knowledge.ts` writes `knowledge/manifest.json`, `sections-en.jsonl` and `sections-fa.jsonl` in the public build. The manifest identifies the format, book version, row counts and file checksums. Each line identifies the language, page or section address, original source file, licence and extracted text. Reviewed question and relation fields travel with the line when present. Use the canonical page to read the surrounding evidence.
4. The same text and question metadata feed the lazy-loaded browser search files inside the HTML ZIP. `llms.txt` points to the section manifest for tools that already know the site. Search, the public catalogue and page text are built together. The catalogue files and the mobile UI have independent size budgets.

## Development and release boundaries

Fork contributors can change a single lesson, use the existing checks, and open a pull request with the usual tools. GitHub Actions checks the public inputs and builds the book with Quarto. Maintainer-side index experiments can use a locked model and cache under ignored build paths. Only reviewed authored data and reproducible release artifacts may feed an official build. The current model and search experiments are tracked in the [roadmap](ROADMAP.md#4-improve-retrieval-against-a-baseline).

The website and offline HTML use the same local assets. The future Obsidian export uses portable Markdown and local attachments as a generated view. The public build reads the repository sources. See [PRIVACY.md](PRIVACY.md) for the scope of public inputs.
