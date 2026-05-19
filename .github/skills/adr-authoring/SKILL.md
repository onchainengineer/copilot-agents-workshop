---
name: adr-authoring
description: Author an Architecture Decision Record (ADR) in the repo's standard format. Use when recording a significant technical decision or trade-off.
---

# ADR authoring

An ADR captures one significant decision, its context, and its consequences,
so future readers understand *why* — not just *what*.

## When to write one

Write an ADR when a decision is **costly to reverse** or **non-obvious**:
choosing a datastore, an auth model, a public API shape, a dependency with
lock-in. Do not write one for routine, easily reversed choices.

## File location & naming

- Folder: `docs/adr/`.
- File: `NNNN-short-kebab-title.md`, zero-padded sequential number.
- The number is permanent. A superseded ADR is not deleted — its status
  changes and the new ADR links back to it.

## Template

```markdown
# ADR-NNNN: <short decision phrase>

- Status: Proposed | Accepted | Superseded by ADR-MMMM
- Date: YYYY-MM-DD
- Deciders: <roles or names>

## Context

The forces at play — requirements, constraints, what triggered this decision.
Written neutrally, before any recommendation.

## Decision

What we decided, in active voice: "We will …".

## Alternatives considered

- **Option A** — description. Why it lost.
- **Option B** — description. Why it lost.

## Consequences

What becomes easier and what becomes harder. Include the negative consequences
and any new constraints this decision imposes.
```

## Rules

- One decision per ADR.
- Keep it to a page. An ADR is a record, not a design document.
- The "Consequences" section must contain at least one negative consequence —
  if you cannot name one, you have not analyzed the trade-off.
- Status starts at `Proposed`; a human moves it to `Accepted`.

## See also

- The `/adr` prompt drives this skill interactively.
- `reference/example-adr.md` — a fully worked example.
