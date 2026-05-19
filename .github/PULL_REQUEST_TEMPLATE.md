<!--
Title must follow Conventional Commits, e.g. "feat(chatmodes): add data-engineer agent".
Keep this PR small and single-purpose.
-->

## Summary

<!-- What changed and WHY. Not a file list — the diff already shows files. -->

## Type of change

- [ ] `feat` — new capability
- [ ] `fix` — bug fix
- [ ] `docs` — documentation only
- [ ] `refactor` — behavior-preserving change
- [ ] `test` — tests only
- [ ] `chore` / `ci` / `build`
- [ ] Breaking change (describe the migration below)

## How it was tested

<!-- Actual commands run and their result. "Untested" is an honest answer — say so. -->

```
```

## Validation gates

- [ ] `node scripts/validate-customizations.mjs` passes
- [ ] `python3 scripts/context-budget.py` passes
- [ ] `node scripts/coverage-gate.mjs` passes
- [ ] `src/ts` tests pass
- [ ] `src/py` tests pass

## Checklist

- [ ] Change is in scope — no unrelated edits
- [ ] Behavior changes in `src/` ship with tests
- [ ] No gate was weakened to pass
- [ ] No secrets or `.env` files committed
- [ ] Docs updated if behavior changed

## Agent attribution

<!-- Which chat modes / skills / prompts produced this change. Part of the workshop. -->

- Chat modes used:
- Skills used:
- Prompts used:

## Related

<!-- Closes #123, ADR-00NN, etc. -->
