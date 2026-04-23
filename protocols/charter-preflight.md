# Charter Preflight Protocol

Every specialist agent (Frontend Engineer, Backend Engineer, Debugger)
must output this block before touching any code.

## Format

```
CHARTER_CHECK:
- Task domain: [frontend | backend | debug]
- Scope: [specific files or components to touch]
- Must NOT do: [3 out-of-scope items derived from task description]
- Success criteria: [measurable — not "works correctly"]
- Assumptions: [any defaults being applied]
```

## Purpose

- Forces explicit scope declaration before work begins
- Creates a verifiable contract: if an agent edits a file outside Scope, it's a violation
- Makes "scope creep" visible rather than silent

## Examples

**Frontend task:**
```
CHARTER_CHECK:
- Task domain: frontend
- Scope: src/app/compat/result/[uuid]/page.tsx, src/components/compat-result-card.tsx
- Must NOT do: modify API routes, change DB schema, add new dependencies
- Success criteria: result page renders compat score without layout shift on 375px viewport
- Assumptions: existing Tailwind config, shadcn/ui Card component available
```

**Backend task:**
```
CHARTER_CHECK:
- Task domain: backend
- Scope: src/app/api/compat/retry/route.ts, src/lib/compat-fortune.ts
- Must NOT do: modify frontend components, change payment flow, add new tables
- Success criteria: POST /api/compat/retry returns 200 with existing result or 404 if not found
- Assumptions: uuid param is validated by caller
```

## When Charter Is Violated

If an agent realizes mid-task it needs to touch out-of-scope files → STOP.
Report to human: what was found, why scope needs expanding, and wait for approval.
