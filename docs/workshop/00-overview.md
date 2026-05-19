# Lab 00 — Overview

**Goal:** understand the five customization surfaces of GitHub Copilot and how
this repo wires them into one coordinated agent team.

> **New here?** This repo is built as checkpoint branches. Start with
> `git checkout checkpoint-01-boilerplate`. If you fall behind during a lab,
> check out a later checkpoint to catch up — see [checkpoints.md](checkpoints.md).

## The five surfaces

| Surface | File(s) | When it loads | Scope |
|---|---|---|---|
| Custom instructions | `.github/copilot-instructions.md` | Every request | Whole repo |
| Path instructions | `.github/instructions/*.instructions.md` | When a matching file is in context | `applyTo` glob |
| Chat modes | `.github/chatmodes/*.chatmode.md` | When you select the mode | That conversation |
| Prompt files | `.github/prompts/*.prompt.md` | When you run the `/slash` command | That message |
| Skills | `.github/skills/*/SKILL.md` | When the agent matches the task to the skill | That task |

Plus two things that are not strictly "Copilot Chat" but complete the picture:

- **`AGENTS.md`** — the contract the asynchronous Copilot **coding agent** reads.
- **`scripts/`** — deterministic tools the agents are told to call instead of
  doing exact work themselves.

## Mental model

Think of it as concentric scopes:

```
copilot-instructions.md   always on, everywhere      (the constitution)
  └─ instructions/*       always on, per path        (local bylaws)
       └─ chatmodes/*     per conversation, opt-in    (a hired specialist)
            └─ prompts/*  per message, opt-in         (a work order)
                 └─ skills/* per task, auto-matched   (a reference procedure)
```

Lower, more specific layers refine — never contradict — the layers above.

## Steps

1. Skim each file referenced in the table above. Notice how short the
   always-on files are and how specific the opt-in files are.
2. Open `docs/sdlc-agent-map.md` and trace one "new feature" flow.
3. Run the deterministic scripts so you see the gates the agents must pass:
   ```bash
   node scripts/validate-customizations.mjs
   python3 scripts/context-budget.py
   ```

## Checkpoint

You can answer:
- Which file is loaded into *every* Copilot request?
- Where would a TypeScript-only rule go, and how does Copilot know to apply it?
- What is the difference between a chat mode and a prompt file?

Next: [Lab 01 — Instructions](01-instructions.md).
