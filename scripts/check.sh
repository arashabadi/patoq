#!/usr/bin/env bash
# Everything to run before a pull request, in about two minutes. It changes nothing.
#   scripts/check.sh            all of it. The pages are only looked at if the book is built (quarto render) and Playwright is there
#   scripts/check.sh --quick    only the checks that read text: a few seconds
set -uo pipefail
cd "$(dirname "$0")/.."
bad=0
step() { printf '%-46s' "$1"; shift; if out=$("$@" 2>&1); then tail -1 <<<"$out"; else echo "FAULT"; sed 's/^/    /' <<<"$out"; bad=1; fi; }

step "The shape of every lesson"               python3 scripts/check-lessons.py
step "Pages and notebooks follow the code"      python3 scripts/sync-code.py --check
step "Mirza has a sentence for every line"      python3 scripts/check-explain.py
if command -v node >/dev/null; then step "The briefings follow the pilot's rules" node scripts/check-brief.cjs; fi

if [ "${1:-}" != "--quick" ]; then
    python=.dev/envs/patoq-python/bin/python
    if [ -x "$python" ]; then
        step "The experiments do what we say"   "$python" scripts/check-notebooks.py --try
    else echo "The notebooks: skipped. See DEVELOPING.md for the room patoq-python"; fi
    if [ -d docs/en ] && node -e 'require("playwright")' 2>/dev/null; then
        step "Every page, in both languages"    node _review/check-book.cjs
    else echo "The pages: skipped. They need: quarto render, and npm install playwright"; fi
fi
[ $bad = 0 ] && echo "All good" || { echo "Something needs your eyes"; exit 1; }
