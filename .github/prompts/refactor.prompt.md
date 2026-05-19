---
description: 'Refactor code safely without changing observable behavior.'
mode: 'implementer'
---

# Refactor

Refactor target: **${input:target:File or function to refactor}**.
Goal of the refactor: **${input:goal:e.g. reduce duplication, clarify naming}**.

Rules for a safe refactor:

1. Confirm tests exist and pass *before* you touch anything. If coverage is
   thin, add characterization tests first.
2. Make the change in small steps. Behavior must not change — only structure.
3. Run the test suite after each step.
4. Do not expand scope. No feature changes, no unrelated cleanup.
5. If you find a real bug while refactoring, stop and report it — do not fix it
   silently inside the refactor.

Output: the refactored code, confirmation tests still pass, and a summary of
what structurally changed and why.
