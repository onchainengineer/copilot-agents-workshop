# PR self-review template

A fast pre-flight the **Implementer** runs on its own change before handing
off. It is the cheap filter; the Reviewer is the thorough one.

## Before you hand off

- [ ] Re-read the diff start to finish as if someone else wrote it.
- [ ] The change is in scope — nothing unrelated crept in.
- [ ] No debug prints, no commented-out code, no `TODO` you meant to resolve.
- [ ] Names and comments still make sense after the final state of the code.
- [ ] Tests exist for new behavior and they actually run.
- [ ] All five validation gates pass locally (see `AGENTS.md`).
- [ ] Commit messages follow Conventional Commits.
- [ ] The PR description explains *why*, not just *what*.
- [ ] Every assumption you made is written down in the PR description.

## Honesty check

- [ ] You did not tick any box above that is not actually true.
- [ ] Anything untested is labeled "untested" in the PR, not hidden.

If every box is honestly ticked, hand off to the Reviewer.
