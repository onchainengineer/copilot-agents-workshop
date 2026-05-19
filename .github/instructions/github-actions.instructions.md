---
description: 'Conventions for GitHub Actions workflows'
applyTo: '.github/workflows/**/*.yml'
---

# GitHub Actions instructions

Applies to CI/CD workflow files. Editing these requires an explicit task —
do not modify workflows as a side effect of unrelated work.

## Security

- Pin third-party actions to a full commit SHA, not a floating tag.
- Set an explicit least-privilege `permissions:` block on every workflow.
- Never echo secrets. Pass them via `env:` scoped to the single step.
- Treat workflow inputs and PR titles/bodies as untrusted — never interpolate
  them directly into a `run:` shell line.

## Structure

- Name every workflow and every job.
- Set a `timeout-minutes` on every job.
- Use `concurrency` to cancel superseded runs on the same ref.
- Keep the build/test commands identical to what `CONTRIBUTING.md` documents
  for local runs.

## Cost

- Cache dependencies (`actions/cache` or the setup action's built-in cache).
- Use path filters so workflows only run when relevant files change.
