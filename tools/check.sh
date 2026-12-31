#!/usr/bin/env bash
# Everything to run before a pull request, in about two minutes. It changes nothing in book/ or site/.
#   tools/check.sh            all of it. The pages are only looked at if the book is built (tools/build.sh) and Playwright is there
#   tools/check.sh --quick    only the checks that read text: a few seconds
set -uo pipefail
cd "$(dirname "$0")/.."
bad=0
step() { printf '%-46s' "$1"; shift; if out=$("$@" 2>&1); then tail -1 <<<"$out"; else echo "FAULT"; sed 's/^/    /' <<<"$out"; bad=1; fi; }

step "The shape of every lesson"               python3 tools/check-lessons.py
step "One version everywhere"                  python3 tools/version.py --check
step "The book fits together"                  python3 tools/assemble.py
step "The notebooks follow the code"           python3 tools/notebooks.py --check
step "The map follows the folders"             python3 tools/read.py --write-map --check
step "Every formula comes out"               python3 tools/formulas.py
step "Mirza has a sentence for every line"     python3 tools/check-explain.py
if command -v node >/dev/null; then step "The checklists follow the pilot's rules" node tools/check-checklists.cjs; step "The paper of Mirza is baked" node tools/bake-mirza.cjs --check; fi

if [ "${1:-}" != "--quick" ]; then
    if [ -f .build/docs/knowledge/manifest.json ]; then
        step "The catalogue and offline search match" python3 tools/check-knowledge.py
    else echo "The catalogue: skipped. See tools/build.sh"; fi
    python=.dev/envs/patoq-python/bin/python
    if [ -x "$python" ]; then
        step "The core experiments do what we say"  "$python" tools/check-notebooks.py --core --try
    else echo "The notebooks: skipped. See tools/README.md for the room patoq-python"; fi
    if [ -d .build/docs/en ] && node -e 'require("playwright")' 2>/dev/null; then
        step "Every page, in both languages"   node tools/check-pages.cjs
    else echo "The pages: skipped. They need: tools/build.sh, and npm install playwright"; fi
fi
[ $bad = 0 ] && echo "All good" || { echo "Something needs your eyes"; exit 1; }
