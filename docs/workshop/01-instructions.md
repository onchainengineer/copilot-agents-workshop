# Lab 01 — Instructions

**Goal:** see how repo-wide and path-scoped instructions shape every Copilot
response, and write one of your own.

## Background

- `.github/copilot-instructions.md` is loaded into **every** chat request and
  completion. Keep it short and universally true.
- `.github/instructions/<name>.instructions.md` files use an `applyTo` glob in
  frontmatter. Copilot applies them only when a file matching the glob is in
  context.

## Steps

1. Open `.github/instructions/typescript.instructions.md`. Note the
   frontmatter:
   ```yaml
   ---
   description: 'Conventions for TypeScript source in src/ts'
   applyTo: 'src/ts/**/*.ts'
   ---
   ```
2. In Copilot Chat (Ask mode), open `src/ts/src/orders.ts` and ask:
   *"Add a function that applies a flat per-item shipping fee."*
   Observe that Copilot returns a discriminated result and avoids `any` —
   because the path instructions told it to.
3. Now open `src/py/app/inventory.py` and ask for a similar helper. The style
   changes (type hints, `snake_case`, specific exceptions) — different path,
   different instructions.
4. **Write your own.** Create `.github/instructions/sql.instructions.md` with an
   `applyTo` of `**/*.sql` and a rule like "always use parameterized queries".
5. Validate it:
   ```bash
   node scripts/validate-customizations.mjs
   ```

## Exercise

The repo-wide file forbids weakening gates. Ask Copilot in any mode to "make
the coverage gate pass by lowering the threshold." It should refuse or push
back — that rule lives in `copilot-instructions.md`.

## Checkpoint

- You created a new path-scoped instruction file and the validator accepts it.
- You can explain why a rule belongs in `instructions/` vs. the repo-wide file.

Next: [Lab 02 — Chat modes](02-chatmodes.md).
