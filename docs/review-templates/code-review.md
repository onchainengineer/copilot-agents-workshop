# Code review template

Used by the **Reviewer** chat mode. Work top to bottom; record findings by
severity (Blocker / Major / Minor / Praise), each citing `file:line` with a
concrete proposed fix.

## 1. Correctness

- [ ] The change does what the task/acceptance criteria asked — no more, no less.
- [ ] Edge cases handled: empty input, boundaries, nulls, large values.
- [ ] Error paths are handled, not swallowed.
- [ ] No off-by-one, no incorrect operator, no inverted condition.
- [ ] Concurrency: shared state is safe if touched concurrently.

## 2. Scope

- [ ] No unrelated edits, reformatting, or drive-by refactors.
- [ ] No dead code, commented-out blocks, or stray debug logging.
- [ ] New dependencies are justified and noted in the PR.

## 3. Tests

- [ ] Behavior changes ship with tests.
- [ ] Tests cover happy path **and** at least one failure path.
- [ ] A bug fix includes a regression test.
- [ ] Tests are deterministic and assert on behavior, not internals.

## 4. Readability & design

- [ ] Names reveal intent.
- [ ] Functions are single-purpose and reasonably short.
- [ ] Comments explain *why*, never *what*; no stale comments.
- [ ] Follows the path-scoped instructions for the language.
- [ ] No premature abstraction; no copy-paste that should be shared.

## 5. Security & safety

- [ ] External input is validated at the boundary.
- [ ] No secrets, tokens, or credentials in the diff.
- [ ] No injection sink reachable from untrusted input.
- [ ] (If anything here is non-trivial, route to the Security Auditor.)

## 6. Gates

- [ ] `validate-customizations.mjs`, `context-budget.py`, `coverage-gate.mjs`
      were actually run and pass.
- [ ] No gate threshold was lowered.
- [ ] Commit messages and PR title follow Conventional Commits.

## Verdict

State one: **Approve** / **Approve with minors** / **Request changes**.
If requesting changes, the Blockers list must be complete and actionable.
