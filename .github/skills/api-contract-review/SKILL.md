---
name: api-contract-review
description: Review a change to a public API or interface for backward compatibility. Use when a function signature, REST endpoint, or schema is added, changed, or removed.
---

# API contract review

A procedure for judging whether an API change is safe to ship and what SemVer
impact it carries.

## Classify every change

For each modified symbol/endpoint/field, classify it:

| Change | Compatibility | SemVer |
|---|---|---|
| Add an optional parameter / field | Backward compatible | minor |
| Add a new endpoint / function | Backward compatible | minor |
| Add a *required* parameter | **Breaking** | major |
| Remove or rename anything public | **Breaking** | major |
| Narrow an input type / widen output type | **Breaking** | major |
| Change default behavior | **Breaking** | major |
| Change an error code / status | **Breaking** (usually) | major |

## Checklist

- [ ] Every public change is classified above.
- [ ] Breaking changes are justified and an ADR exists.
- [ ] Breaking changes have a migration note in `CHANGELOG.md`.
- [ ] New inputs are validated at the boundary.
- [ ] New optional fields have a safe default.
- [ ] Error responses are documented and stable.
- [ ] Examples in docs match the new contract.
- [ ] Version bump matches the highest-severity change found.

## Procedure

1. Diff the public surface — exported symbols, route definitions, schemas.
2. Classify each change with the table above.
3. The overall SemVer impact is the **maximum** across all changes.
4. If any change is breaking, require an ADR and a migration note before
   approving.
5. Report: per-change classification, overall SemVer impact, blocking items.

## Why a skill

SemVer impact of API changes is a rule-based judgement models often get
backwards (e.g. treating a new required parameter as "just an addition").
This skill pins the classification table.
