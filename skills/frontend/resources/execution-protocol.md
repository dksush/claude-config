# Frontend Execution Protocol

## Step 1 — Understand
- Read the target page/component and its parent layout
- Check if shadcn/ui already has what's needed (`npx shadcn@latest add` candidates)
- Identify existing patterns in `src/components/` to reuse

## Step 2 — Plan
- List files to create/modify (max scope from Charter)
- Confirm Server vs Client Component boundary
- Identify props interface and data flow

## Step 3 — Implement
- Server Component by default
- Add `use client` only if: event handlers, browser APIs, hooks (useState/useEffect)
- Use `next/image` for all images
- Tailwind classes only — no inline styles, no `style={{}}`
- shadcn/ui primitives first, extend via className prop

## Step 4 — Type Check
```bash
npx tsc --noEmit
```
Fix all type errors before proceeding.

## Step 5 — Verify
- Component renders without console errors
- All interactive states work (default, loading, error, empty)
- Mobile viewport (375px) looks correct
- No unused imports
