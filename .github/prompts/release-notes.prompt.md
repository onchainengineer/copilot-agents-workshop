---
description: 'Draft changelog entries and release notes from commit history.'
mode: 'release-manager'
---

# Release notes

Draft release notes for the range: **${input:range:e.g. v1.0.0..HEAD}**.

1. List the commits in the range. Trust the deterministic helper, not your
   memory of the history.
2. Group them by Conventional Commit type into:
   **Added / Changed / Fixed / Security / Removed**. Drop pure `chore:` noise.
3. Rewrite each entry in user-facing language — what changed for *them*, not
   the internal mechanics.
4. Recommend the SemVer bump: any `BREAKING CHANGE`/`!` → major, any `feat:` →
   minor, otherwise patch.
5. Produce two outputs: a `CHANGELOG.md` block and a friendlier GitHub release
   summary.

Call out breaking changes prominently with a migration note.
