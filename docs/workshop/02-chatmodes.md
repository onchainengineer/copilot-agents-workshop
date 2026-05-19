# Lab 02 — Chat modes

**Goal:** use the agent team, understand the `*.chatmode.md` format, and build
a new agent.

## Background

A chat mode is a persona: a system prompt plus a declared tool set (and
optionally a model). Files in `.github/chatmodes/` appear in the Copilot Chat
**mode dropdown**.

```yaml
---
description: 'One line — shown in the dropdown.'
tools: ['codebase', 'search', 'editFiles']
model: Claude Sonnet 4.5
---
# Agent name
System prompt: role, process, rules, handoff contract.
```

## Steps

1. Open the Copilot Chat mode dropdown. All ten agents are listed.
2. Select **planner**. Ask: *"We want users to export their order history."*
   Note it returns requirements and acceptance criteria — and no code, because
   its prompt forbids code.
3. Switch to **implementer**. Note it *can* edit files (`editFiles` in its
   `tools`) where the Planner could not.
4. Select **reviewer** and ask it to review `src/ts/src/orders.ts`. It produces
   severity-grouped findings and does not edit — it is read-only by design.
5. Compare the `tools` arrays across `planner`, `implementer`, and `reviewer`.
   The tool set *is* the boundary.

## Exercise — build an agent

Create `.github/chatmodes/data-engineer.chatmode.md`:

- `description`: a one-liner.
- `tools`: include `codebase`, `search`, `editFiles`.
- Body: role, a numbered process, rules, and a **handoff contract** (who it
  receives from, who it hands to).

Then register it:
1. Add it to the table in `docs/sdlc-agent-map.md`.
2. Add its handoffs to `GRAPH` in `scripts/agent-handoff.mjs`.
3. Validate:
   ```bash
   node scripts/validate-customizations.mjs
   ```

## Checkpoint

- Your new agent appears in the dropdown and the validator passes.
- You can explain how `tools` enforces what an agent may and may not do.

Next: [Lab 03 — Prompts](03-prompts.md).
