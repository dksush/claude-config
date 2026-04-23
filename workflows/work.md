# Workflow: Work

Triggered by `/work` or a complex multi-domain task request when a spec/plan exists.

## Prerequisites
- Task described by user or SPEC.md exists
- Human has reviewed and confirmed scope (or will confirm at Step 2)

---

## Step 1 — Assess

Read SPEC.md if present. Identify:
- Domain(s): frontend / backend / both
- Complexity: Simple / Medium / Complex (see `~/.claude/protocols/context-loading.md`)
- Agents needed

**Single domain → skip to Step 3.**
**Multiple domains → proceed to Step 2.**

---

## Step 2 — Plan (multi-domain only)

Dispatch Planner agent to break down the task:
- Assign each sub-task to frontend or backend domain
- Define the handoff contract (what frontend expects from backend API)
- Output priority order: which must complete first?

**Present plan to human. Wait for confirmation before Step 3.**

---

## Step 3 — Charter

All agents output Charter Preflight before writing any code.
See `~/.claude/protocols/charter-preflight.md`.

---

## Step 4 — Implement

**Single domain:**
Spawn relevant specialist agent directly.

**Multiple domains (parallel where file scopes don't overlap):**
```
Frontend Engineer ──┐
Backend Engineer  ──┤ parallel (separate file scopes: src/app/ vs src/app/api/ + src/lib/)
                    ↓
               Reviewer (sequential — reads both outputs)
```

Each agent writes output summary to `.claude/results/result-{agent}.md` if result needs handoff.

---

## Step 5 — Review Gate

Reviewer checks:
- Spec alignment (all success criteria from SPEC.md addressed)
- No scope creep (Charter violations)
- Security (if API or auth touched → also run Security Reviewer in parallel)

---

## Step 6 — Human Approval

Present:
- What changed (file list)
- Reviewer verdict
- Any open issues

**Wait for explicit approval before committing.**

---

## Rules
- Never skip Step 3 (Charter)
- Parallel agents must not modify the same file — resolve conflicts before spawning
- If scope needs expanding mid-task → STOP, report to human, restart from Step 2
- Simple tasks (single file, well-understood change) → skip to Step 3 directly
