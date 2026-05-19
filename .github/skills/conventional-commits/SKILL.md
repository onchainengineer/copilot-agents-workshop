---
name: conventional-commits
description: Write and validate Conventional Commits messages. Use whenever composing a commit message, a PR title, or grouping commits for a changelog.
---

# Conventional Commits

A procedure for producing commit messages that pass this repo's commit lint
and feed the changelog tooling.

## Format

```
<type>(<optional scope>): <description>

<optional body>

<optional footer>
```

- `<description>` is imperative mood, lower-case, no trailing period, ≤ 72 chars.
- A breaking change is marked with `!` after the type/scope **and** a
  `BREAKING CHANGE:` footer.

## Allowed types

| Type | Use for | SemVer |
|---|---|---|
| `feat` | A new capability | minor |
| `fix` | A bug fix | patch |
| `docs` | Documentation only | — |
| `test` | Adding or fixing tests | — |
| `refactor` | Behavior-preserving code change | — |
| `perf` | A performance improvement | patch |
| `build` | Build system or dependencies | — |
| `ci` | CI/CD configuration | — |
| `chore` | Maintenance, no src/ or test impact | — |

Scope, when used, is the affected area: `chatmodes`, `scripts`, `instructions`,
`docs`, `ci`, `ts`, `py`.

## Examples

```
feat(chatmodes): add data-engineer agent to the SDLC team
fix(scripts): handle missing frontmatter without crashing
refactor(ts): extract order-total calculation into pure function
feat(py)!: drop Python 3.10 support

BREAKING CHANGE: minimum supported runtime is now Python 3.11.
```

## Procedure

1. Determine the single dominant type of the change. If a change is genuinely
   two types, it should be two commits.
2. Pick the narrowest accurate scope, or omit it.
3. Write the imperative description.
4. Add a body only if the *why* is non-obvious from the description.
5. **Validate before committing** — do not eyeball it:

   ```bash
   echo "feat(scope): your message" | bash scripts/check-conventional-commits.sh -
   ```

## Why a skill

Models routinely drift on the exact type list, the imperative mood, and the
breaking-change syntax. This skill pins the spec and routes the final check
through the deterministic linter.
