# Vercel CLI Setup Guide for Claude Code

This guide covers setting up and using the Vercel CLI for deploying and managing the Ilwon Design System website.

## Installation

The Vercel CLI is available via `npx` and doesn't require global installation:

```bash
npx vercel --version
```

For more convenience, you can install it locally in your project:

```bash
cd website
npm install -D vercel
```

Or globally (requires appropriate permissions):

```bash
npm install -g vercel
```

## Quick Start

### 1. Login to Vercel

```bash
npx vercel login
```

This will:
- Open a browser window to authenticate
- Save your authentication token locally in `~/.vercel`
- Allow you to deploy projects without re-authenticating

### 2. Link Project to Vercel

Navigate to the website directory and link it to Vercel:

```bash
cd website
npx vercel link
```

This will:
- Prompt you to select or create a Vercel project
- Create a `.vercel` folder with project configuration
- Store your project ID and org ID locally

### 3. Deploy to Production

```bash
cd website
npx vercel deploy --prod
```

This will:
- Build the Next.js project
- Deploy to Vercel's CDN
- Provide you with a production URL
- Create an automatic deployment workflow

### 4. Deploy to Preview

```bash
cd website
npx vercel deploy
```

This will create a preview deployment with a unique URL for testing.

## Authentication Setup

### Store Vercel Token (For CI/CD or Automated Deployments)

Create a `.vercelignore` file to exclude files from deployment:

```
node_modules
.next
.env.local
TEST_REPORT.md
playwright-report
test-results
.git
.gitignore
```

### Environment Variables

If your project needs environment variables, create them in Vercel:

```bash
npx vercel env pull
```

This creates a `.env.local` file with production environment variables.

For development, create a `.env.local` file:

```bash
# .env.local (not committed to git)
# Add any needed environment variables here
```

## Common Commands

### Check Status
```bash
npx vercel status
```

### View Project Info
```bash
npx vercel projects list
```

### View Deployments
```bash
npx vercel deployments
```

### View Logs
```bash
npx vercel logs [project-name]
```

### Set Environment Variables
```bash
npx vercel env add SECRET_NAME
```

### Pull Environment Variables
```bash
npx vercel env pull
```

### Configure Project Settings
```bash
npx vercel env ls
```

## Vercel Project Configuration

The `.vercel/project.json` file stores project-specific configuration:

```json
{
  "projectId": "your-project-id",
  "orgId": "your-org-id"
}
```

This file is created when you run `vercel link`.

## GitHub Integration

For automatic deployments on GitHub push:

1. Connect your GitHub repository in Vercel dashboard
2. Enable automatic deployments for `main` branch
3. Set up production deployments
4. Configure preview deployments for pull requests

### GitHub Actions Integration (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
        working-directory: website
      - run: npx vercel deploy --prod
        working-directory: website
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

## Troubleshooting

### Authentication Issues

If you get "Not authenticated" error:

```bash
# Clear cached credentials
rm -rf ~/.vercel

# Re-authenticate
npx vercel login
```

### Project Not Found

If your project isn't recognized:

```bash
# Re-link the project
npx vercel link --yes
```

### Build Errors

Check the build logs:

```bash
# View recent deployments and their status
npx vercel deployments

# View logs for a specific deployment
npx vercel logs [deployment-url]
```

## For Claude Code

### Setup Steps in Claude Code:

1. **Authenticate once:**
   ```bash
   npx vercel login
   ```
   (This saves your token for future use)

2. **When ready to deploy:**
   ```bash
   cd website
   npx vercel deploy --prod
   ```

3. **View deployment:**
   ```bash
   npx vercel deployments
   ```

### Recommended Workflow:

1. Make changes to the website
2. Test locally: `npm run dev`
3. Run tests: `npx playwright test`
4. Commit to git: `git add . && git commit -m "..."`
5. Push to GitHub: `git push origin main`
6. Deploy to Vercel: `npx vercel deploy --prod`

## Production Deployment Checklist

Before deploying to production:

- [ ] Run tests: `npx playwright test`
- [ ] Check build: `npm run build`
- [ ] Verify all pages load: Test at `http://localhost:3000`
- [ ] Test copy-to-clipboard on Color System page
- [ ] Check responsive design on mobile/tablet
- [ ] Review recent commits in git
- [ ] Update version in docs if needed
- [ ] Commit all changes to git
- [ ] Push to GitHub
- [ ] Deploy with: `npx vercel deploy --prod`

## Useful Links

- Vercel Dashboard: https://vercel.com/dashboard
- Vercel CLI Docs: https://vercel.com/docs/cli
- Next.js Deployment: https://nextjs.org/docs/deployment
- Environment Variables: https://vercel.com/docs/environment-variables
- Custom Domains: https://vercel.com/docs/custom-domains

## Alternative: Vercel Dashboard

You can also manage deployments through the web dashboard:

1. Go to https://vercel.com/dashboard
2. Select your project
3. View deployments
4. Configure environment variables
5. Set up custom domains
6. Monitor analytics

---

**Last Updated:** October 22, 2025
**Version:** 1.0
