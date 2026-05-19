# Copilot instructions — repo-wide

These instructions are **always on**. GitHub Copilot loads this file into the
context of every chat request and code completion in this repository. Keep it
short, stable, and universally true — anything language- or path-specific
belongs in [`.github/instructions/`](instructions/) instead.

## What this repository is

A workshop reference for GitHub Copilot customization. The product is the
`.github/` configuration: a coordinated team of agents covering the full SDLC.
`src/` holds minimal TypeScript and Python stubs only.

## How to behave

- **Be precise and concise.** Prefer the smallest change that fully solves the
  task. Do not refactor, reformat, or "improve" code you were not asked to touch.
- **Match existing patterns.** Read neighboring files before writing new ones.
- **Explain non-obvious decisions**, not obvious code. Comments answer *why*,
  never *what*.
- **Ask when genuinely ambiguous.** Otherwise state your assumption and proceed.

## Hard rules

- Conventional Commits for every commit and PR title.
- Behavior changes in `src/` require accompanying tests.
- Never weaken a lint/coverage/CI gate to make it pass — fix the underlying code.
- Never commit secrets, `.env` files, or credentials.
- Use the deterministic helpers in [`scripts/`](../scripts/) for counting,
  frontmatter validation, coverage math, and commit linting. Do not do these
  by hand — you will get them subtly wrong.

## Tooling

- TypeScript stub: `cd src/ts && npm test` (Vitest, strict TS).
- Python stub: `cd src/py && pytest` (pytest, type hints required).
- Validate `.github/` customization files: `node scripts/validate-customizations.mjs`.

## The agent team

Specialized personas live in [`.github/chatmodes/`](chatmodes/). When a task
spans multiple SDLC phases, start in **Orchestrator** mode and follow its
routing. Each chat mode declares the tools it is allowed to use and the
handoff contract it follows — respect those boundaries.

## When unsure where something goes

| You want to… | Put it in… |
|---|---|
| A rule true everywhere | this file |
| A rule for one language/path | `.github/instructions/<name>.instructions.md` |
| A reusable persona | `.github/chatmodes/<name>.chatmode.md` |
| A reusable task prompt | `.github/prompts/<name>.prompt.md` |
| A packaged procedure + resources | `.github/skills/<name>/SKILL.md` |
