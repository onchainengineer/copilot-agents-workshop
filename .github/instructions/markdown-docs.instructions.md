---
description: 'Documentation and Markdown conventions'
applyTo: 'docs/**/*.md,**/*.md'
---

# Documentation instructions

Applies to all Markdown files.

## Voice

- Write for a reader who is skilled but new to *this* repo.
- Active voice, present tense, second person ("you run", not "one would run").
- Lead with the answer; put background after.

## Structure

- One `#` H1 per file, matching the topic.
- Wrap prose at a natural width; do not hard-wrap mid-sentence inconsistently.
- Every code block declares its language.
- Use relative links between repo files so they work on GitHub and in editors.

## Accuracy

- Every command shown must be runnable as written from the stated directory.
- When you reference a file, link to it.
- Do not document features that do not exist. If something is aspirational,
  label it clearly.

## Workshop docs specifically

- Each lab states its **goal**, **steps**, and a **checkpoint** to confirm
  success.
- Keep labs independently runnable where possible.
