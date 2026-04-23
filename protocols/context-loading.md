# Context Loading Protocol

Agents should not load all resources at once.
Load only what the task requires — this preserves context window and reduces noise.

## Difficulty Assessment (Step 0 of every task)

Before loading anything beyond SKILL.md, assess difficulty:

| Level | Criteria | Action |
|-------|----------|--------|
| **Simple** | Single file, well-understood pattern, no new abstractions | Proceed directly — no extra resources |
| **Medium** | New page/route, multi-file change, unfamiliar pattern | Load `resources/execution-protocol.md` |
| **Complex** | New feature flow, state design, DB schema, integration | Load `resources/execution-protocol.md` + `resources/checklist.md` |

## Always Load
1. `SKILL.md` for the relevant domain — lightweight index, always safe

## Load on Error Only
- `resources/error-playbook.md` (if it exists) — only when blocked by a specific error

## Never Load Proactively
- Unrelated domain skills (loading backend skill during a UI task)
- Checklists before implementation starts — load at verify step

## For Multi-Domain Tasks (Frontend + Backend)
Each agent loads only its own domain resources.
The orchestrating agent (Planner or main Claude) reads both SKILL.md files to plan handoffs.
