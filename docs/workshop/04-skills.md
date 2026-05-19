# Lab 04 — Skills

**Goal:** understand Agent Skills (`SKILL.md`), see how they are matched, and
author one.

## Background

A skill is a packaged procedure the agent pulls in **on demand** when a task
matches it. Each skill is a directory under `.github/skills/` with a `SKILL.md`:

```yaml
---
name: skill-name
description: What it does and WHEN to use it — this is what the agent matches against.
---
# Skill body: the procedure, checklists, examples.
```

The key idea: the `description` is a *trigger*. The agent reads only the short
descriptions until a task matches one, then loads that skill's full body. Long
material goes in sibling files (e.g. `reference/`) the body links to — so the
context cost stays low until the skill is actually needed.

## Why skills exist

Instructions are always on; skills are *conditionally* on. Put a procedure in a
skill when it is:
- detailed enough to bloat an always-on instruction file, and
- only relevant to a subset of tasks.

`db-migration` is a good example — irrelevant to most changes, essential to a
few.

## Steps

1. Read `.github/skills/conventional-commits/SKILL.md`. Note the `description`
   names *when* to use it.
2. Read `.github/skills/adr-authoring/SKILL.md` and its
   `reference/example-adr.md`. The body stays short; the worked example lives
   in a linked file.
3. In **architect** mode, ask: *"Record our decision to use a token-bucket
   rate limiter."* The agent should reach for the `adr-authoring` skill and
   produce the ADR in the standard format.
4. In **security-auditor** mode, ask for a threat model of a new upload
   endpoint. It should apply the `threat-model` (STRIDE) skill.

## Exercise — author a skill

Create `.github/skills/error-messages/SKILL.md`:

- `name`: `error-messages`
- `description`: when to use it — "Use when writing or reviewing user-facing
  error messages."
- Body: a short checklist (state what happened, why, and the next action;
  no jargon; no leaking internals).

Validate:
```bash
node scripts/validate-customizations.mjs
```

## Checkpoint

- Your skill validates and has a trigger-worthy `description`.
- You can explain why detail belongs in `reference/` rather than `SKILL.md`.

Next: [Lab 05 — Orchestration](05-orchestration.md).
