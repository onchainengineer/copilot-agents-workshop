---
description: 'Generate a complete PR description from the current diff.'
mode: 'ask'
---

# PR description

Generate a pull request description for the changes currently on this branch.

1. Inspect the diff against the base branch.
2. Fill in every section of `.github/PULL_REQUEST_TEMPLATE.md`:
   - Summary — what changed and *why*, not a file list.
   - Type of change.
   - How it was tested — actual commands and results.
   - Checklist — only tick what is genuinely true.
   - Agent attribution — which chat modes / skills produced the change.
3. Write a Conventional Commits-style title under 70 characters.

Be honest. Do not tick a checklist item you cannot verify. If something is
untested, say so under "How it was tested".
