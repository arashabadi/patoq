# PATOQ Version 2 roadmap

**Version 2.0.0 scope** · The paper-Mirza home, the first four-step route and spatial detour, a topic index for every lesson, and the bilingual section catalogue. Existing lesson addresses and sources carry forward. This roadmap is for maintainers and contributors. The reader’s roadmap will be part of the bilingual book.

**Reader outcome** · A first-semester biology student can start on a phone, make a biological prediction, distinguish a measurement from an interpretation, and tell a colleague what evidence could change the conclusion. A reader with a computer can repeat the analysis, inspect the code and hand over the result.

## The reader’s path

- **Start with a question.** Use a quiet home page with bilingual search and direct routes to start a small project or browse the roadmap. Keep the current home photograph and typography. A short scrolling story progressively reveals the observation, competing explanations, and next measurement. Links and the exercise remain readable without effects.
- **See a project through.** Start with a fictional tissue in which each observation counts 100 cells. Ask whether the same cells stayed. Use the distinct histories to motivate identifiability, then ask what observation would discriminate among them. Let the reader first choose a prediction and then see the result.
- **Follow the need.** Connect the project to existing lessons on a biological unit, a mixed-up data table, confounding, interpretation of code, and a reproducible run. A 120-cell, two-donor exercise tests the unit of analysis. A synthetic dataset with switched values and confounded groups tests two different failure modes. Keep separate scoring for these exercises.
- **Grow in place.** The project map answers where to go next. The knowledge map shows which concepts and evidence apply. The growth map uses observable skills such as explaining, predicting, diagnosing, transferring and designing a new test. Reading and comparing on a phone, running code, and reproducing an entire analysis are access options. Teach indispensable checks before the corresponding decision.
- **Branch by question.** After the shared path, a reader may ask what changed in the whole sample, which cells changed, where a change occurred, or whether another measurement supports it. These lead into bulk, single-cell, spatial and multimodal work. Use systems biology and modelling to reconnect the branches. Structural biology and tool building can grow when there is a worked project and a reviewer.
- **Learn through mistakes and transfer.** Each new exercise should contain a plausible wrong answer, the observation or test that exposes it, and a different setting in which the reader applies the same reasoning. Use a diagram, recorded output and explicit expected results on a phone. Offer runnable, complete code and an optional higher-compute path.

## Implementation sequence

Progress through the gates in this order. Interface prototypes and writing can proceed while implementation is underway. Expand the number of lessons after the first path works from first click to final handoff.

### 1. Establish the content contract

**Started.** [Architecture](ARCHITECTURE.md) defines the authoring and build boundaries. Optional section metadata is tested first on independent samples and confounding. One build supplies the browser index and the bilingual public section catalogue. Existing lessons, source paths and runtime entry points remain in place.

- [x] Use the lesson inventory directly at build time and add optional, validated section metadata.
- [x] Produce a versioned catalogue and language-specific search data from the same text.
- [ ] Extend the schema after the pilot with reusable concept, project and evidence records. Claims should link to a source and a precise location or saved run. Add typed relations for prerequisites, demonstrations and evidence. Keep experience reports dated and distinguish their review status.
- [ ] Add an automated inventory for old public URLs and anchors. Compare it against the new build on pull requests that move or rename content.

**Gate.** Each pilot question opens the right section in both languages. A generated record has a resolvable URL and source path. An author can change the QMD or the optional metadata with the normal checks. Generated files share a version and have verifiable checksums.

### 2. Deliver one project and a usable home page

- [x] Build the 100-cell project in both languages with a plain reading path and a reader-controlled reveal.
- [ ] Link three to five existing sections as follow-up decisions. Include a worked transfer exercise, visible evidence and a short handoff.
- [x] Wire the home search and project entry into that path. Put the map underneath as readers ask for more context or scroll. Keep text, code and outputs in one place. Mirza remains on his line and asks one context-specific question at a time.
- [ ] Give the page a clear link from the lesson and a clear next action. Test the first action and the final interpretation with beginners on a phone and with a reader who wants the full code.

**Gate.** A reader can complete the first activity without an account, tool install or AI model. A second reader can run the example from the public source. Record where readers get stuck and whether they can transfer the reasoning before adding another branch.

### 3. Make each edition readable by the web and by agents

- [ ] Render the main text and real navigation links for each language in its own HTML. Preserve the bilingual QMD and canonical URLs. Include equivalent headings, title, description, direction and language links.
- [x] Generate a sitemap from canonical pages and their alternate-language URLs. Keep existing page and anchor addresses in the canonical output. Submit the PATOQ sitemap under the book’s own verified search property when available.
- [ ] Extend `llms.txt` with curated entry points for the main projects and links to the relevant Markdown and data. Keep the public section catalogue usable without a client library. Carry reviewed sources and licence boundaries into each applicable output.
- [ ] Give each new lesson a short visible statement of the problem it solves. Give a concept its own page when it can stand alone and adds material for a reader.

**Gate.** Fetch each language with scripts disabled. Check text, heading, language, internal links, canonicals, sitemap and HTTP responses. Treat finding the page through an external AI search as an observable outcome with variable coverage. Track representative queries without sending readers’ searches to a service.

### 4. Improve retrieval against a baseline

- [ ] Build a public test set of authored questions and acceptable section IDs. Start with exact terms and code identifiers, plain Persian, ordinary English, mixed input, spelling variants and out-of-scope queries. Split by intent so paraphrases of the same question do not appear in both tuning and evaluation.
- [ ] Compare the current search with exact match, BM25 and reviewed phrase expansion. Normalize Persian forms and spacing while preserving code, gene names and identifiers. Results should link to sections and show a reason or snippet that supports the match.
- [ ] Test a local dense encoder against the improved baseline. BGE-M3 is the first reference for experimentation. Compare other open models or a compact encoder if their measured benefit justifies the cost. Treat semantic ranking as optional for the offline client. Explicit relations handle navigation to prerequisites, sources and experiences.
- [ ] Store model revision, tokenization, text preparation, chunk boundaries, dimensions, quantization and test-set revision with generated vector files. Reuse a cached vector only when its inputs and configuration match. Use the same encoder for a new query if deploying free-text dense retrieval.
- [ ] Keep the base search usable from an extracted HTML ZIP with scripts and files distributed together. Use 2 MiB compressed as the initial search asset ceiling for the current book size. Measure latency and memory on old phone hardware and report recall at five, first-result quality and confident misses separately by language.

**Gate.** Freeze the baseline and the evaluation set before judging a candidate. A new engine must improve the queries it targets, preserve the exact queries people already find, and meet measured offline and phone budgets. Publish the comparison conditions with any optional semantic search bundle.

### 5. Keep offline and release versions coherent

- [ ] Make the release manifest identify book version, a consistent build ID, index format, file paths and checksums. Stage the entire compatible browser snapshot before swapping the active release.
- [ ] On a reader-approved update, reuse matching bytes, validate the new manifest and keep the previous release readable until staging succeeds. Open tabs must carry a consistent release identity across pages, assets and search. Test updates from the current installed format as well as new installs.
- [ ] Make extracted ZIPs independent versioned snapshots. Exercise a fresh unzip with the network blocked, two simultaneously open editions, corrupted or missing files, a failed download and a retry.
- [ ] Generate a portable Obsidian package or small topic pack from the same sources. Use an `Index.md`, relative links, bilingual Markdown and local figures. Keep notes created by the reader outside the generated release folder. Interactive activities should carry static instructions and expected output in Markdown.

**Gate.** A failed update leaves a readable, searchable prior version. The downloaded HTML can open directly, navigate and search in both languages. A sample Obsidian export can be browsed on mobile and desktop from its local files.

### 6. Make publication and contribution repeatable

- [ ] Keep the public build and fast PR checks model-free. Run heavier index generation on a maintainer’s machine or in an explicitly invoked workflow. Match artifacts to the reviewed source commit and configuration. Use checksums and a source allowlist before an artifact can enter a release. GitHub Actions builds previews and runs regression checks.
- [ ] Extend the current page-level feedback form to individual sections and code blocks. Carry the language, section link and original file. Let the reader copy a reference offline, propose a correction, report an issue or share a reviewed experience after previewing the public text.
- [ ] Teach with the evaluation lesson. Have readers define what “better” means, compare against a baseline, inspect an agent’s changes, rerun a control and capture the handoff. Include the search experiment as one case and a small reproducible analysis as another. Use a worked example with public or invented data.
- [ ] Document one first contribution and the quickest local checks. An agent-free fork build is the reference workflow. Add a second maintainer review for release-critical cases and document how to recover when a build fails.
- [ ] Run the full compatibility matrix, review both editions on mobile and desktop, and confirm publication scope and privacy. When the gates pass, record the actual release date, run the version tool once for 2.0.0, update the changelog and bilingual About history, and prepare the release for the maintainer’s publish step.

## Checks for Version 2 and its follow-up work

- One complete beginner project works in English and Persian, with an answer check and a new problem to try.
- Search opens a relevant section online and from an extracted offline ZIP. Catalogue and reader URLs resolve against the same build.
- Public URLs and saved anchors still work. Each page has useful language-specific HTML and the sitemap reflects the release.
- Follow-up verification covers interrupted kept-copy updates and a generated topic pack in Obsidian.
- A contributor with an ordinary laptop can fix a section and verify the change. A reader can report something at the passage they are reading.
- The build, link and browser checks pass, and the maintainer can reproduce the release artifacts from tagged sources.

Further project branches, broader model support, additional evidence views and large collections can follow the same content contract after the first release. Their scope depends on what readers use and which experiments contributors can maintain.
