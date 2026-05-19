# Workshop checkpoints

This repository is scaffolded as a series of **checkpoint branches**. Each
checkpoint is a complete, working repo state captured at the start of one
workshop lab. If you fall behind, or your experiments leave the repo in a
mess, you can jump straight to any checkpoint and rejoin the group.

## The checkpoints

| Branch | What it contains | Starts |
|---|---|---|
| `checkpoint-01-boilerplate` | Project skeleton only: `src/` stubs, `docs/`, `scripts/`, `.vscode/`. **No** Copilot config. | Lab 01 |
| `checkpoint-02-instructions` | + `.github/copilot-instructions.md` and `.github/instructions/` | Lab 02 |
| `checkpoint-03-chatmodes` | + the ten-agent `.github/chatmodes/` | Lab 03 |
| `checkpoint-04-prompts` | + `.github/prompts/` | Lab 04 |
| `checkpoint-05-skills` | + `.github/skills/` | Labs 05 & 06 |
| `checkpoint-06-final` | + `AGENTS.md`, `.github/workflows/`, and repo metadata. The finished state. | — |

`main` points at `checkpoint-06-final` — the complete reference repo.

Each checkpoint is one commit on `main`'s history, so `git log` reads as the
scaffolding story from boilerplate to finished.

## Start the workshop

Begin on the first checkpoint, then make your own working branch so the
checkpoint stays a clean reference:

```bash
git checkout checkpoint-01-boilerplate
git checkout -b my-work
```

Now build along with each lab in `docs/workshop/`.

## Fell behind? Catch up to the group

Say the group has finished Lab 02 and you have not. Jump to the checkpoint that
*starts* Lab 03 — it already contains everything Labs 01–02 produced:

```bash
git stash            # park anything you want to keep
git checkout checkpoint-03-chatmodes
git checkout -b my-work-lab03
```

You are now exactly where everyone else is. Continue from Lab 03.

## Compare your work against the reference

To see how your version of a lab differs from the official solution, diff your
branch against the *next* checkpoint:

```bash
# You just finished Lab 02 on your branch — compare to the reference:
git diff checkpoint-03-chatmodes -- .github/
```

Anything the reference has that you do not will show as additions.

## Rules

- The `checkpoint-*` branches are **read-only references**. Never commit onto
  them — always work on your own branch.
- Every checkpoint is a complete, runnable repo state.
- `main` is the finished repo; use it when you want the whole picture.
