# Agent notes

- Grader-style verification: `out=$(mktemp -d); MAKEFUN_OUTPUT_DIR="$out" /opt/node22/bin/node main.ts`; inspect `"$out/entry.txt"`.
- `/output/entry.txt` must be UTF-8 text of 1 to 1000 characters and not only whitespace; the program must exit 0 and be deterministic across two runs.
- Do not commit generated output directories, caches, or other regenerated artifacts.
