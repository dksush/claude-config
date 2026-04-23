# Backend Execution Protocol

## Step 1 — Understand
- Read the target route/function and its callers
- Check existing patterns in `src/app/api/` and `src/lib/`
- Identify Supabase tables involved and their RLS policies

## Step 2 — Plan
- List files to create/modify (max scope from Charter)
- Identify input validation boundary (what comes from client)
- Plan error response shape (consistent with existing API responses)

## Step 3 — Implement
- Validate all inputs with zod at the route boundary
- Use Supabase server client (not browser client) in API routes
- Return consistent error shape: `{ error: string, code?: string }`
- Never expose raw DB errors or stack traces to client

## Step 4 — Migration (if schema changed)
- File name: `{next_number}_{description}.sql`
- Include RLS policy for every new table
- Include index for every foreign key
- Run locally before committing

## Step 5 — Verify
- API route returns correct status codes (200/201/400/401/404/500)
- Error cases return descriptive messages
- No secrets or internal paths in response body
- TypeScript compiles clean: `npx tsc --noEmit`
