# The book

**Version 2.0.1**

One folder for each part, one for each lesson, in reading order. The name after the number is the address on the web: `2-workbench/1-terminal` is <https://arashabadi.github.io/patoq/en/terminal.html>. This page is written by `tools/read.py --write-map`.

| In a lesson folder | |
| --- | --- |
| `text.qmd` | the text, in both languages |
| `mirza.json` | what Mirza says: notes, checklist, links, jokes, the three questions, the game |
| `code/` | one file for each section, with the name of the section |
| `explain.json` | what each line of code does, `[English, Persian]` |
| `experiments.json` | what the reader changes at the end |
| `results.json` | what the code printed. A tool writes it |

`shared/` holds the words of Mirza that fit every lesson. `parts.json` holds the names of the parts.

**To read without opening all of this:** `python3 tools/read.py terminal` prints one lesson in one language as plain text, and `python3 tools/read.py terminal find-lines` one section. The size below is what the English text of a lesson costs an AI agent, in thousands of tokens, without the code.

## 0. Home · خونه

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-index`](0-home/1-index/text.qmd) | Home · خونه | 0.0k |  |

## 1. Start here · شروع

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-prerequisites`](1-start-here/1-prerequisites/text.qmd) | Where to begin · از کجا شروع کنیم | 1.4k | first-pattern, pattern-in-dna, your-place |
| [`2-biology_fundamentals`](1-start-here/2-biology_fundamentals/text.qmd) | Biology · زیست‌شناسی | 2.0k | gene-expression, from-letters-to-protein, one-genome-many-cells, try |
| [`3-mathematics_fundamentals`](1-start-here/3-mathematics_fundamentals/text.qmd) | Luck and numbers · شانس و عددها | 2.7k | uncertainty, signal-and-noise, many-tests, pca, try |
| [`4-computer_science_fundamentals`](1-start-here/4-computer_science_fundamentals/text.qmd) | Thinking in steps · فکر کردن قدم‌به‌قدم | 3.3k | algorithm, search, git, try |

## 2. Your workbench · میز کار

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-terminal`](2-workbench/1-terminal/text.qmd) | The terminal · خط فرمان | 2.6k | where-am-i, look-inside, find-lines, join-tools, keep-the-answer, many-files, move-and-remove, packed-files, your-own-command, read-the-error, your-computer, sheet, try |
| [`2-git-github`](2-workbench/2-git-github/text.qmd) | Git and GitHub · گیت و گیت‌هاب | 3.4k | start-a-diary, choose, take-the-photo, see-the-change, go-back, leave-things-out, a-second-road, join-the-roads, two-stories, take-it-back, send-it, get-it-back, pull-requests, your-computer, sheet, try |
| [`3-conda-docker`](2-workbench/3-conda-docker/text.qmd) | Conda and Docker · کاندا و داکر | 3.2k | part-1, make-a-room, walk-in, two-versions, the-right-shelf, write-the-recipe, part-2, first-box, borrow-a-tool, lend-a-folder, what-stays, build-a-box, which-one, your-computer, sheet, try |
| [`4-python`](2-workbench/4-python/text.qmd) | Read Python · پایتون رو بخون | 2.6k | a-name-for-a-value, many-in-a-row, a-word-and-its-meaning, again-and-only-if, a-recipe-with-a-name, the-dot, a-table, read-the-error-from-below, read-what-an-agent-wrote, try |
| [`5-python-omics`](2-workbench/5-python-omics/text.qmd) | Python for omics · پایتون برای اومیکس | 2.1k | rows-and-columns, join-by-name, the-box-called-anndata, the-usual-script, raw-or-not, cells-are-not-patients, ask |
| [`6-r`](2-workbench/6-r/text.qmd) | Read R · R رو بخون | 1.8k | the-arrow-and-the-row, nothing-is-something, a-data-frame, groups-have-an-order, the-formula, genes-in-rows, two-languages |
| [`7-bash-groovy`](2-workbench/7-bash-groovy/text.qmd) | Read Bash and Groovy · بش و گرووی رو بخون | 1.9k | one-word-or-two, a-careful-script, a-loop-over-samples, a-small-recipe-in-braces, two-kinds-of-dollar, repair-a-process, which-language |
| [`8-data-structures`](2-workbench/8-data-structures/text.qmd) | Boxes for single-cell data · جعبه‌های داده تک‌سلولی | 2.9k | ten-drawers, cut-the-box, two-measurements, where-is-the-cell, the-seurat-cupboard, side-by-side, old-lines, which-box, what-changed |
| [`9-colab`](2-workbench/9-colab/text.qmd) | Google Colab · گوگل کولب | 3.1k | run-in-order, inside-the-file, how-it-came, whose-computer, free-today, your-drive, same-tools-tomorrow, r-and-others, try |
| [`10-local-llm`](2-workbench/10-local-llm/text.qmd) | A model of your own · مدلی مال خودت | 3.7k | why-at-home, will-it-fit, fewer-bits, the-desk, where-the-time-goes, ask-it, which-model, it-forgets, ten-steps, check-the-answer, toolbox, try |

## 3. Nextflow · نکست فلو

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-nextflow-intro`](3-nextflow/1-nextflow-intro/text.qmd) | What it is · نکست فلو چیه؟ | 3.1k | a-channel, the-old-pain, the-story, orchestration, the-language, one-pipeline-many-places, five-words, four-friends, first-lines, a-way-to-work, agents, skills, credit |
| [`2-nextflow-run`](3-nextflow/2-nextflow-run/text.qmd) | Run it · اجراش کن | 2.7k | part-1, hello, work-folder, many-inputs, resume, whole-pipeline, part-2, settings, defaults, profile, another-machine, share-settings, keep-results, part-3, timeline, history, rehearse, clean-up, part-4, from-github, pin-a-version, your-computer, credit |
| [`3-nextflow-build`](3-nextflow/3-nextflow-build/text.qmd) | Build it · خودت بساز | 3.0k | part-1, a-process, an-input, an-output, part-2, a-channel, open-the-packet, from-a-table, part-3, next-step, wait-for-all, two-outputs, part-4, one-file-each, part-5, command-not-found, part-6, where-to-run, profiles, yours, your-script, with-an-agent, try, credit |
| [`4-nextflow-real`](3-nextflow/4-nextflow-real/text.qmd) | Real data · با داده واقعی | 2.2k | part-1, samplesheet, test-profile, results, part-2, memory, cluster, part-3, nf-test, snapshot, part-4, local-model, try, credit |

## 4. Fields · حوزه‌ها

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-omics-data`](4-fields/1-omics-data/text.qmd) | Counting molecules · شمردن مولکول‌ها | 4.5k | transcriptomics, genomics, epigenomics, proteomics, metagenomics, network-and-pathway-analysis, try |
| [`2-single-cell`](4-fields/2-single-cell/text.qmd) | Single cells · سلول به سلول | 5.6k | one-cell-one-drop, two-in-one-drop, soup-in-every-drop, who-stays, pca-step-by-step, a-map-is-not-a-ruler, two-days, name-the-cells, more-or-fewer, a-road-not-a-clock, who-talks, every-layer, layer-table, will-my-laptop-do, toolbox, try |
| [`3-spatial-intro`](4-fields/3-spatial-intro/text.qmd) | Spatial biology · زیست‌شناسی فضایی | 3.2k | why-space, resolution, two-families, three-records, picture-to-cells, intensity-scale, tile-borders, design, first-python, road, try, credit |
| [`4-spatial-python`](4-fields/4-spatial-python/text.qmd) | Inside a tissue · توی بافت | 3.0k | near-is-not-contact, lab, spatial-foundation-labs, flat-pictures, mixed-spots, line-up-two-slices, cells-or-animals, a-good-average, try |
| [`5-spatial-omics`](4-fields/5-spatial-omics/text.qmd) | Every layer in its place · هر لایه سر جاش | 5.1k | which-map, a-code-of-light, forty-proteins, draw-the-cell, when-walls-leak, quality-on-the-map, near-things-are-alike, streets-and-cities, weigh-the-molecules, rna-is-not-protein, flat-or-deep, toolbox, try, credit |
| [`6-modeling-simulation`](4-fields/6-modeling-simulation/text.qmd) | Models · مدل‌ها | 4.0k | steady-state, systems-biology, molecular-modeling-and-dynamics, computational-pharmacology-and-drug-design, computational-ecology-evolution-and-phylogenetics, mathematical-modeling-of-biological-systems, try |
| [`7-specialized-topics`](4-fields/7-specialized-topics/text.qmd) | Designing life · طراحی زیستی | 3.9k | synthetic-biology, genetic-engineering, artificial-intelligence, clinical-bioinformatics, personalized-medicine, try |

## 5. Go deeper · عمیق‌تر

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-optimal-transport`](5-deeper/1-optimal-transport/text.qmd) | Optimal transport · انتقال بهینه | 2.2k | ot-start, the-cheapest-plan, cells-on-two-days, how-sure, cells-divide, deeper |
| [`2-integrated-platforms`](5-deeper/2-integrated-platforms/text.qmd) | Work others can repeat · کاری که بشه تکرارش کرد | 4.3k | workflow-management-systems, devops-for-bioinformatics, high-performance-computing-hpc, data-visualization-techniques, try |
| [`3-research-directions`](5-deeper/3-research-directions/text.qmd) | Research with AI · پژوهش با هوش مصنوعی | 4.2k | ai-reads-tablets, the-lazy-guess, habits, check-ai, try |

## 6. Find · پیدا کن

| Lesson | Name | Size | Sections |
| --- | --- | --- | --- |
| [`1-learning-map`](6-find/1-learning-map/text.qmd) | Questions · سوال‌ها | 1.7k | ask |
| [`2-atlas`](6-find/2-atlas/text.qmd) | Words · واژه‌ها | 1.5k |  |
| [`3-additional-resources`](6-find/3-additional-resources/text.qmd) | Library · کتابخونه | 5.7k | first-steps, persian-resources, courses, videos, biology-and-drawing, single-cells, genes-and-rna, molecules, python, r-and-statistics, lists, book-papers |
| [`4-write-to-us`](6-find/4-write-to-us/text.qmd) | Write to us · برامون بنویس | 0.1k |  |
| [`5-first-issue`](6-find/5-first-issue/text.qmd) | Your first note on GitHub · اولین یادداشتت توی گیت‌هاب | 0.4k | first-time, a-good-issue, issue-or-discussion |
| [`6-about`](6-find/6-about/text.qmd) | About · درباره | 5.5k | people, join, clear-words, history |

The whole book in English is about 103k tokens. On the web it is one file, with the code: <https://arashabadi.github.io/patoq/downloads/patoq-en.md>.
