# AGENTS.md

Cross-tool agent contract for this repository. The GitHub Copilot coding agent
reads this file automatically, as do other agent runtimes that follow the
`AGENTS.md` convention. It is the single source of truth for *how* automated
agents should behave here.

> For VS Code Copilot Chat, the equivalent always-on context lives in
> [`.github/copilot-instructions.md`](.github/copilot-instructions.md). Keep
> the two consistent — this file is the superset that also covers async,
> headless coding-agent runs.

## Project shape

This is a workshop repository. The deliverable is the `.github/` Copilot
configuration plus documentation, not a running application. `src/` contains
**minimal polyglot stubs** (TypeScript + Python) that exist only so that
path-scoped instructions and demos have real files to apply to.

## Setup commands

```bash
# TypeScript stub
cd src/ts && npm install && npm test

# Python stub
cd src/py && python3 -m venv .venv && . .venv/bin/activate \
  && pip install -e ".[dev]" && pytest
```

## Golden rules

1. **Stay in scope.** Change only what the task asks for. No drive-by
   refactors, no reformatting unrelated files.
2. **Run the deterministic scripts.** Do not hand-count, hand-validate, or
   hand-diff. Call the tools in [`scripts/`](scripts/) — see
   [`scripts/README.md`](scripts/README.md). LLMs are unreliable at exact
   counting and schema checks; the scripts are not.
3. **Conventional Commits.** Every commit message must pass
   `scripts/check-conventional-commits.sh`.
4. **Tests with behavior changes.** Any change to `src/` ships with tests.
5. **Never weaken a gate to pass it.** If coverage or lint fails, fix the
   code, not the threshold.
6. **No secrets.** Never commit `.env`, tokens, or credentials.

## Validation gates (run before opening a PR)

```bash
node scripts/validate-customizations.mjs   # .github/ frontmatter is valid
node scripts/coverage-gate.mjs             # coverage >= threshold
python3 scripts/context-budget.py          # instruction files within budget
cd src/ts && npm test
cd src/py && pytest
```

All five must pass. CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml))
runs the same checks.

## PR conventions

- Title follows Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:` …).
- Fill in [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md)
  completely, including the agent-attribution section.
- Keep PRs small and single-purpose.

## Agent team

When working interactively, route through the chat modes in
[`.github/chatmodes/`](.github/chatmodes/). The **Orchestrator** decides which
specialist owns a task. See [`docs/sdlc-agent-map.md`](docs/sdlc-agent-map.md).

## Safety boundaries

- Do not run destructive git commands (`reset --hard`, `push --force`,
  branch deletion) without explicit instruction.
- Do not edit `.github/workflows/` unless the task is explicitly about CI.
- Do not add dependencies without noting them in the PR description.
