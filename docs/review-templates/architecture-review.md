# Architecture review template

Used by the **Architect** (self-check) and the **Reviewer** when a change
carries a design. Pair it with the relevant ADR.

## 1. Problem fit

- [ ] The design satisfies every acceptance criterion.
- [ ] It solves the actual problem, not an adjacent one.
- [ ] Non-goals are respected — no gold-plating.

## 2. Simplicity

- [ ] This is the simplest design that meets the criteria.
- [ ] Every component, layer, and dependency earns its place.
- [ ] No speculative generality for requirements that do not exist.

## 3. Trade-offs

- [ ] At least two viable options were considered.
- [ ] The rejected options have explicit reasons.
- [ ] An ADR records the decision and its consequences.

## 4. Interfaces & contracts

- [ ] Public interfaces are minimal and hard to misuse.
- [ ] Backward compatibility assessed (see the `api-contract-review` skill).
- [ ] Failure modes are part of the contract, not an afterthought.

## 5. Cross-cutting concerns

- [ ] Security implications identified and routed to the Security Auditor.
- [ ] Observability: failures will be diagnosable.
- [ ] Data: migrations follow expand/contract (see the `db-migration` skill).
- [ ] Performance: no obvious hot-path regression; scaling limits noted.

## 6. Risk

- [ ] Top risks are named with mitigations.
- [ ] The rollout/rollback story is clear.
- [ ] Known limitations are documented, not hidden.

## Verdict

**Sound** / **Sound with revisions** / **Needs rework** — with reasoning.
