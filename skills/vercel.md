# Skill: vercel

## Description
Deployment to Vercel via CLI or GitHub integration.

## When to Invoke
- PR merged and ready for preview/production deployment
- Checking deployment status or logs
- Configuring environment variables

## How to Use
Use the Bash tool with `vercel` CLI commands, or rely on GitHub→Vercel auto-deploy.

## Common Commands
```bash
vercel          # deploy to preview
vercel --prod   # deploy to production
vercel env add  # add environment variable
vercel logs     # check deployment logs
```

## Notes
- Preview deploys happen automatically on PR push (if GitHub integration active)
- Production deploy requires explicit `--prod` flag or merging to main
- Never commit `.env` files — use `vercel env add` for secrets
