---
description: 'Generate a comprehensive test suite for a file or function from acceptance criteria.'
mode: 'tester'
---

# Write tests

Target to test: **${input:target:File path or function name}**.

1. Read the target and its current tests, if any.
2. List every behavior the target exhibits — happy paths, failure paths,
   boundaries, and edge cases.
3. Map each behavior to a test case. If acceptance criteria are in context,
   ensure every criterion is covered and note the mapping.
4. Write the tests following `.github/instructions/tests.instructions.md`.
5. Run them, then run `node scripts/coverage-gate.mjs` and close any gap.

Do not add tautological assertions to inflate coverage. If something cannot be
tested as written, report it as a finding instead.
