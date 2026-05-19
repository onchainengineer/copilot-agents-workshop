# Contributing

## Workflow

1. Branch from `main`: `git checkout -b feat/<short-name>`.
2. Make the change. Keep PRs small and single-purpose.
3. Run the validation gates (see below).
4. Open a PR and fill in the template completely.

## Validation gates

```bash
node scripts/validate-customizations.mjs   # .github/ frontmatter
python3 scripts/context-budget.py          # instruction-file size budget
node scripts/coverage-gate.mjs             # test coverage threshold
cd src/ts && npm test
cd src/py && pytest
```

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/). Enforced by
`scripts/check-conventional-commits.sh` and CI.

```
feat(chatmodes): add data-engineer agent
fix(scripts): handle empty frontmatter in validator
docs(workshop): clarify lab 04 setup
```

## Adding a new agent (chat mode)

1. Copy an existing file in `.github/chatmodes/` as a starting point.
2. Keep the frontmatter schema: `description`, `tools`, optional `model`.
3. Define the handoff contract — who this agent receives from and hands to.
4. Register it in [`docs/sdlc-agent-map.md`](docs/sdlc-agent-map.md).
5. Run `node scripts/validate-customizations.mjs`.

## Adding a skill

1. Create `.github/skills/<kebab-name>/SKILL.md` with `name` + `description`
   frontmatter.
2. Keep `SKILL.md` short; put long material in sibling `reference/` files and
   link to them.
3. The `description` is what the agent matches against — make it specific.
