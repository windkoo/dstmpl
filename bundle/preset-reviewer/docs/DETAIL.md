![A reviewer inspecting a change](preview.svg)

# Reviewer preset

Adds a **Reviewer** entry to the agent preset list. Selecting it starts a session that reads
code and reports findings instead of editing files.

## What it mounts

| Row | Why |
|---|---|
| `persona` | a review-focused system prefix |
| `agent-instructions` | project instructions, capped at 64 KiB |
| `tool-fs` | filesystem **read only**: `write`, `edit` and `applyPatch` are off |
| `tool-fs-search` | grep and glob |
| `skill-filesystem` + `tool-skill` | the session's skill catalog |
| `tool-bash` / `tool-pwsh` | run tests and inspect history |

## Honest limits

`tool-bash` can still write files by running a command. The preset makes editing
*inconvenient*, not impossible; pair it with a sandbox policy if you need it enforced.
