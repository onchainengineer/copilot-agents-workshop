---
description: 'Kick off a new feature through the full SDLC agent pipeline.'
mode: 'orchestrator'
---

# New feature

Drive a new feature from idea to release using the agent team.

The feature request is: **${input:feature:Describe the feature in one sentence}**.

Do the following:

1. Restate the request and classify which SDLC phases it touches.
2. Produce an ordered routing plan: `(agent, objective, done-when)` per phase.
3. Print the handoff for the **first** phase only, in the standard handoff
   format, so the user can switch modes and begin.
4. Print a phase checklist (pending / active / done) to track progress.

Do not implement anything yourself — you are routing only.
