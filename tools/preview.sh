#!/usr/bin/env bash
# A live copy of the book in your browser. It follows every change in book/ and site/. Stop it with Ctrl+C.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 tools/assemble.py
python3 tools/assemble.py --watch &
trap 'kill %1 2>/dev/null' EXIT
cd .build && quarto preview --no-execute "$@"
