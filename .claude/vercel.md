# Vercel CLI Integration for Claude Code

This document provides Claude Code with context for using the Vercel CLI effectively.

## Quick Reference

### Essential Commands

```bash
# Check Vercel CLI version (works via npx)
npx vercel --version

# Authenticate with Vercel (one-time setup)
npx vercel login

# Link project to Vercel (one-time setup)
cd website && npx vercel link

# Deploy to production
cd website && npx vercel deploy --prod

# Deploy preview
cd website && npx vercel deploy

# View deployment status
npx vercel status

# List all deployments
npx vercel deployments
```

## Workflow for Claude Code

### Before First Deployment

1. **Authenticate** (if not already done):
   ```bash
   npx vercel login
   ```
   - Opens browser for authentication
   - Saves token to `~/.vercel`
   - Valid for all future deployments

2. **Link project** (if not already done):
   ```bash
   cd website
   npx vercel link
   ```
   - Creates `.vercel/project.json` with project ID
   - Associates local project with Vercel project

### Standard Deployment Flow

When deploying updates to the design system website:

1. **Test locally**:
   ```bash
   npm run dev
   npx playwright test
   ```

2. **Commit to git**:
   ```bash
   git add .
   git commit -m "your message"
   git push origin main
   ```

3. **Deploy to production**:
   ```bash
   cd website
   npm run build  # Verify build succeeds
   npx vercel deploy --prod
   ```

## Configuration Files

### `.vercel/project.json`
Created after `vercel link`. Contains:
- `projectId`: Unique Vercel project ID
- `orgId`: Organization ID
- Other project metadata

### `.vercelignore`
Located at `website/.vercelignore`. Excludes from deployment:
- Test files and reports
- Build artifacts (.next, node_modules)
- Documentation backups
- Environment secrets

### `VERCEL_SETUP.md`
Detailed guide at root directory with:
- Installation instructions
- Configuration details
- Environment variable setup
- GitHub integration
- Troubleshooting

## Authentication

### Token Storage
- **Location**: `~/.vercel/auth.json`
- **Security**: Do NOT commit this file
- **Persistence**: Survives session restarts

### Authentication Status
Check if authenticated:
```bash
test -f ~/.vercel/auth.json && echo "Authenticated" || echo "Not authenticated"
```

## Deployment Status

### Check Deployments
```bash
npx vercel deployments
```

### View Specific Deployment
```bash
npx vercel logs [deployment-url]
```

### View Current Status
```bash
npx vercel status
```

## Environment Variables

### Pull from Vercel
```bash
cd website
npx vercel env pull
```
Creates `.env.local` with production variables.

### Set Environment Variable
```bash
npx vercel env add VARIABLE_NAME
```

### List Variables
```bash
npx vercel env ls
```

## Important Notes for Claude Code

### Permissions
- Uses `npx` (no global install required)
- No `sudo` needed
- Works with standard user permissions

### Project Root
- Website is in `/website` subdirectory
- Always `cd website` before deploying

### Build Requirements
- Next.js handles build automatically
- Must have `npm install` run in website
- `vercel` is in dev dependencies

### Git Integration
- GitHub automatically notifies Vercel
- Preview deployments on PRs (if configured)
- Production deployments from `main` branch

## Troubleshooting in Claude Code

### Not Authenticated
```bash
npx vercel login
```

### Project Not Linked
```bash
cd website
npx vercel link --yes
```

### Build Failures
```bash
cd website
npm run build
npx vercel logs  # View last deployment logs
```

### Clear Cache
```bash
cd website
npm run build
npx vercel deploy --prod --force
```

## One-Liner Commands

Useful shortcuts:

```bash
# Authenticate and deploy in one command (for new setup)
npx vercel login && cd website && npx vercel deploy --prod

# Check everything is ready, then deploy
cd website && npm run build && npx playwright test && npx vercel deploy --prod

# View live deployment
cd website && npx vercel deployments | head -1 && open [url]
```

## Security Practices

✅ **DO:**
- Commit `.vercelignore` (tells Vercel what to skip)
- Commit `vercel` as dev dependency
- Use environment variables for secrets
- Authenticate once, reuse token

❌ **DON'T:**
- Commit `.vercel/auth.json` (authentication token)
- Commit `.env.local` (local secrets)
- Share authentication tokens
- Use `--force` for production unless necessary

## Next Steps

When ready to deploy:

1. Review: `/VERCEL_SETUP.md` for detailed instructions
2. Setup: `npx vercel login && cd website && npx vercel link`
3. Deploy: `cd website && npx vercel deploy --prod`
4. Verify: Visit deployment URL

---

**Reference**: See `VERCEL_SETUP.md` for complete documentation
**Last Updated**: October 22, 2025
**Status**: Ready for deployment
