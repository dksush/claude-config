# Backend Pre-Submit Checklist

## Security
- [ ] All user inputs validated with zod at route boundary
- [ ] No raw DB errors or stack traces in client response
- [ ] No hardcoded secrets or API keys
- [ ] Auth check present where required

## Supabase
- [ ] Server client used (not browser client) in API routes
- [ ] New table has RLS policy
- [ ] New table has `created_at DEFAULT now()`
- [ ] Foreign keys have indexes
- [ ] Migration file named `{number}_{description}.sql`

## API Design
- [ ] Correct HTTP status codes (200/201/400/401/404/500)
- [ ] Consistent error shape: `{ error: string }`
- [ ] No unnecessary data exposed in response

## Final
- [ ] `npx tsc --noEmit` passes
- [ ] Edge cases handled (empty results, invalid UUID, missing params)
