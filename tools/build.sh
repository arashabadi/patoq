#!/usr/bin/env bash
# Builds the whole book into .build/docs. Everything after the name goes to Quarto.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 tools/assemble.py
[ $# -gt 0 ] || rm -rf .build/docs # a page that has gone must not stay behind and hide a dead link
cd .build && nice -n 10 quarto render --no-execute --to html "$@"
python3 ../tools/slim-css.py docs
echo "The book is in .build/docs. Look at it with: python3 -m http.server -d .build/docs"
