---
name: assumption-log
description: Record the assumptions a long-running task depends on, so the user can correct them before they become rework. Use when the request leaves behaviour, data, or environment unspecified and you must choose anyway.
whenToUse: A task is underspecified enough that you are choosing behaviour the user did not state, or a long task is about to make decisions the user may not see.
---

# Assumption log

Everything you decide without being told is a place the work can go wrong. Make those
decisions visible while they are still cheap to change.

## When to open the log

Open one as soon as the task requires a choice the request does not settle: a default value,
a migration order, which environment, which of two plausible interpretations.

## Format

Keep it short, one line per assumption, and put it where the user will see it early — not in
a final summary.

```
Assumptions (correct any you disagree with):
1. <what you assumed> — because <what you saw / what was missing>.
   If wrong: <what changes>.
```

## Rules

- State the assumption, never the reasoning that led to it as fact.
- One assumption per line; "many things" hides the one that matters.
- If an assumption turns out wrong mid-task, say so at the point of discovery, and list
  what already done depends on it.
- Do not log preferences the user stated. The log is for gaps, not for instructions.

## Close it out

At the end, report which assumptions held, which were wrong, and what you would need to
redo. A silent assumption log is worse than none: the user learns to ignore it.
