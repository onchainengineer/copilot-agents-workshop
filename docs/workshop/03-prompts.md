# Lab 03 — Prompt files

**Goal:** run reusable prompts as `/slash` commands and write one.

## Background

A prompt file is a saved, parameterized task. Files in `.github/prompts/`
become `/`-commands in Copilot Chat. Frontmatter can pin the `mode` the prompt
runs in; `${input:name:hint}` placeholders prompt the user for values.

```yaml
---
description: 'One line shown in the /command picker.'
mode: 'implementer'
---
# Task
Do X with ${input:target:what to operate on}.
```

## Steps

1. In Copilot Chat, type `/` and look at the picker — every file in
   `.github/prompts/` is listed.
2. Run `/write-tests`. It asks for a target (the `${input:target}` placeholder),
   then generates tests in **tester** mode (pinned by `mode:` in the frontmatter).
3. Run `/fix-bug` and give it a bug description. Notice it forces the Debugger
   process: reproduce → localize → confirm → diagnose.
4. Open `.github/prompts/new-feature.prompt.md`. See how it pins `mode:
   orchestrator` so the prompt and the persona work together.

## Exercise — write a prompt

Create `.github/prompts/explain-file.prompt.md`:

```markdown
---
description: 'Explain a file to a newcomer.'
mode: 'ask'
---
# Explain file
Explain ${input:file:path to the file} to someone new to this repo:
its purpose, its public surface, and one thing that would surprise them.
```

Validate and try it:
```bash
node scripts/validate-customizations.mjs
```
Then run `/explain-file` in chat.

## When to use which

| You want… | Use |
|---|---|
| A standing persona you switch into | a **chat mode** |
| A one-shot, parameterized task | a **prompt file** |
| Both — a task that runs in a persona | a prompt file with `mode:` set |

## Checkpoint

- `/explain-file` appears in the picker and runs.
- You can explain the difference between a chat mode and a prompt file.

Next: [Lab 04 — Skills](04-skills.md).
