---
description: 'Investigate a bug, find root cause, and propose a minimal fix with a regression test.'
mode: 'debugger'
---

# Fix bug

Bug report: **${input:bug:Describe the bug and how to trigger it}**.

Follow the Debugger process strictly:

1. Establish the smallest reliable reproduction. If you cannot reproduce it
   from the description, stop and list exactly what you need.
2. Localize the suspect code using search, usages, and history.
3. Confirm the root cause with evidence — a failing test or a traced path.
   Do not guess-and-patch.
4. State the root cause in one or two sentences.
5. Propose the minimal fix and write a regression test that fails on the
   current code.

Output: reproduction steps, root-cause statement, proposed fix, regression test.
Then recommend handing off to `implementer`.
