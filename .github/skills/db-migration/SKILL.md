---
name: db-migration
description: Author a safe, reversible database migration. Use when adding, altering, or removing database schema, especially on tables with existing data.
---

# Database migration authoring

A procedure for writing schema migrations that are safe to run against a live
database with existing data and concurrent traffic.

## The expand / contract pattern

Never do a breaking schema change in one step. Split it across releases:

1. **Expand** — add the new structure, keep the old. Both work at once.
2. **Migrate** — backfill data; deploy code that writes both / reads new.
3. **Contract** — once nothing uses the old structure, remove it.

## Safety checklist

- [ ] The migration has a tested `down`/rollback path.
- [ ] Adding a `NOT NULL` column? Provide a default, or add nullable → backfill
      → set `NOT NULL` across separate steps.
- [ ] Backfills are batched — no single `UPDATE` over a huge table.
- [ ] Index creation is concurrent / non-blocking where the engine supports it.
- [ ] No rename in place — add new, copy, drop old (expand/contract).
- [ ] The migration is idempotent or guarded against partial re-runs.
- [ ] Estimated lock time and row count are stated in the PR.
- [ ] Forward and backward compatible with the currently deployed app version.

## Dangerous operations — require explicit sign-off

- Dropping a column or table.
- Changing a column type.
- Adding a `NOT NULL` constraint without a default.
- Any non-concurrent index build on a large table.

## Procedure

1. Classify the change as additive (safe) or destructive (needs expand/contract).
2. For destructive changes, split into expand/migrate/contract steps and state
   which release each lands in.
3. Write the `up` and the `down`.
4. State the expected lock behavior and affected row count.
5. Route the result to the Security Auditor if the change touches columns
   holding user or sensitive data.

## Why a skill

Migration safety depends on engine-specific locking behavior and a multi-release
discipline that does not fit in a single prompt. This skill encodes the
expand/contract procedure so it is applied consistently.
