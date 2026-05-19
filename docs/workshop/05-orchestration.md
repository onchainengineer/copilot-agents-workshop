# Lab 05 — Orchestration

**Goal:** run a feature end to end through the agent team, managing handoffs.

## Background

No single chat mode owns a whole feature. The **Orchestrator** decomposes work
into SDLC phases and routes each to a specialist. You drive the handoffs by
switching modes; the legal routes are enforced by `scripts/agent-handoff.mjs`
and documented in `docs/sdlc-agent-map.md`.

## The scenario

> Add a token-bucket rate limiter to a (hypothetical) orders endpoint.

## Steps

1. **Orchestrator.** Select `orchestrator` mode (or run `/new-feature`). Give it
   the scenario. It produces a routing plan and the first handoff.
2. **Planner.** Switch to `planner`. Paste the objective. Get requirements and
   acceptance criteria. Keep the criteria — they travel with the work.
3. **Architect.** Switch to `architect`. Feed it the criteria. It produces a
   design and an ADR (via the `adr-authoring` skill). See
   `.github/skills/adr-authoring/reference/example-adr.md` for the target shape.
4. **Implementer.** Switch to `implementer`. It writes code against the design.
5. **Tester.** Switch to `tester`. It turns acceptance criteria into tests and
   runs the coverage gate.
6. **Reviewer.** Switch to `reviewer`. It reviews against
   `docs/review-templates/code-review.md`.
7. **Security Auditor.** Switch to `security-auditor`. STRIDE threat model.
8. **Release Manager.** Switch to `release-manager`. Version bump + changelog.
9. **Docs Writer.** Switch to `docs-writer`. Update any user-facing docs.

At each step, return to the Orchestrator if you are unsure where to go next.

## Validate a handoff

Before switching modes, you can check the route is legal:
```bash
node scripts/agent-handoff.mjs planner architect   # OK
node scripts/agent-handoff.mjs planner release-manager   # INVALID
```

## Key lessons

- **Context is the handoff.** When you switch modes, the new agent only knows
  what you carry over. Paste the acceptance criteria / design forward.
- **Boundaries are real.** The Planner cannot write code; the Reviewer cannot
  edit files. That is enforced by each mode's `tools` list.
- **The Orchestrator does not do the work.** It routes. If it starts writing
  code, that is a smell.

## Checkpoint

- You ran a feature through at least Planner → Architect → Implementer → Tester.
- You used `agent-handoff.mjs` to validate a route.
- You can explain why explicit handoffs beat one giant prompt.

Next: [Lab 06 — Coding agent](06-coding-agent.md).
