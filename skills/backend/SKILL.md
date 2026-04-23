---
name: backend
description: Next.js API routes, Supabase, server actions — server-side logic only
---

# Backend Skill

## When to use
API routes, server actions, Supabase queries, RLS policies, migrations, external API integration.

## When NOT to use
- UI components or styling → frontend skill
- Deployment config → vercel skill
- Git operations → github skill

## Stack
| Category | Choice |
|----------|--------|
| Framework | Next.js 15 App Router |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Payment | Toss Payments |
| Language | TypeScript |
| Validation | zod |

## Difficulty → Resources

- **Simple** (single route, straightforward query): proceed directly
- **Medium** (new table, RLS policy, multi-step logic): load `resources/execution-protocol.md`
- **Complex** (payment flow, multi-table migration, new integration): load `resources/execution-protocol.md` + `resources/checklist.md`

## Key References
- Execution steps: `resources/execution-protocol.md`
- Pre-submit checklist: `resources/checklist.md`
