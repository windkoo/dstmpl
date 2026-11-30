---
name: changelog-from-commits
description: Turn a range of commits into a changelog section that a human will actually read. Use when preparing a release, writing release notes, or converting commit history into user-facing changes.
whenToUse: The task asks for release notes or a changelog entry covering a set of commits or a tag range.
---

# Changelog from commits

Commit messages are written for reviewers; a changelog is written for users. The work is
translation, not concatenation.

## Process

1. **Read the range, not the log.** `git log --oneline <from>..<to>` for shape, then the
   full message of anything ambiguous. Skip merge commits and pure formatting.
2. **Sort into three buckets**, and drop the rest: user-visible changes, breaking changes,
   and fixes for bugs users could hit. Internal refactors, test changes, and CI work do not
   belong in a user-facing changelog.
3. **Rewrite each entry from the user's side**: what changed for them, and what they must
   do, if anything. Name the affected surface (endpoint, flag, package, screen).
4. **Group, then order within a group** by impact, not by commit date.

## Rules

- A breaking change always states the migration step in the same entry.
- Never invent a version number, a date, or a credit that the inputs do not contain.
- If a commit's user impact is unclear, say so instead of guessing.
- Keep one line per change; link the PR or issue when the input provides one.

## Output

```
## <version> — <date>

### Breaking
- <what changed>; migrate by <step>.

### Added
- ...
```

If the inputs do not support a version or a date, write `## Unreleased` and omit the date.
