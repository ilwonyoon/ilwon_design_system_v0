# Claude Code - Ilwon Design System

This file provides Claude Code with essential context and instructions for working on the Ilwon Design System project.

## Project Overview

**Project**: Ilwon Design System v1.1.0
**Status**: Active Development
**Type**: Design System + Documentation Website

The project includes:
- `/docs/` - Design system specifications (v1.1.0)
- `/website/` - Next.js documentation website
- GitHub repository with full version control
- Comprehensive testing suite (Playwright)
- Vercel deployment ready

## Quick Start Commands

```bash
# Navigate to website
cd website

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npx playwright test

# Build for production
npm run build

# Deploy to Vercel
npx vercel deploy --prod
```

## Current Project Structure

```
ilwon_design_system_v0/
├── docs/                          # Design specifications
│   └── Ilwon_Design_System_Complete.md (v1.1.0)
│
├── website/                       # Next.js application
│   ├── app/                       # Routes and pages
│   │   ├── foundations/           # 6 foundation pages
│   │   ├── components/            # 3 component pages
│   │   └── tokens/                # 3 token reference pages
│   ├── components/                # React components
│   │   └── Sidebar.tsx
│   ├── styles/                    # CSS with design tokens
│   │   └── globals.css
│   ├── tests/                     # Playwright tests
│   ├── playwright.config.ts
│   ├── tailwind.config.ts
│   ├── next.config.js
│   └── package.json
│
├── GETTING_STARTED.md             # Developer quick start
├── SETUP_SUMMARY.md               # Setup documentation
├── VERCEL_SETUP.md                # Vercel deployment guide
├── README.md                      # Project overview
└── .claude/                       # Claude Code guides
    ├── CLAUDE.md                  # This file
    └── vercel.md                  # Vercel CLI guide
```

## What's Been Completed

✅ **Phase 1: Design System Updates (v1.1.0)**
- Removed orange accent color
- Changed button radius to 12px
- Optimized button padding (4×12px, 8×16px, 12×20px)
- Updated button heights (28px, 40px, 48px)
- Changed focus border to black

✅ **Phase 2: Website Infrastructure**
- Next.js 15 setup with TypeScript
- All 16 routes created and working
- Sidebar navigation component
- Design tokens as CSS variables + Tailwind
- Home page with hero section
- All index pages (Foundations, Components, Tokens)

✅ **Phase 3: Color System Page**
- Interactive color swatches
- Copy-to-clipboard functionality
- Primitive, State, and Semantic colors
- Usage examples
- Accessibility information

✅ **Phase 4: Testing**
- 44 Playwright tests created
- 88.6% pass rate (5 failures are test issues, not site issues)
- 100% page load success
- Zero console errors
- Responsive design validated
- Performance benchmarks: ~750ms per page

✅ **Phase 5: Git & Deployment**
- GitHub repository configured
- Git commit: `feat: Complete design system website foundation and testing`
- Vercel CLI setup ready
- `.vercelignore` configured
- Documentation complete

## What's Pending

🔄 **Foundation Pages** (Placeholders exist, ready for content)
- [ ] Typography page - Font scale, weights, line heights
- [ ] Spacing page - Spacing scale visualization
- [ ] Radius page - Border radius showcase
- [ ] Shadows page - Elevation levels
- [ ] Motion page - Animation timing

🔄 **Component Pages** (Placeholders exist)
- [ ] Button component - Interactive variants
- [ ] Input component - Form field states
- [ ] Card component - Container variations

🔄 **Token Reference Pages** (Placeholders exist)
- [ ] Color Tokens - Token reference table
- [ ] Spacing Tokens - Spacing table
- [ ] Typography Tokens - Typography table

🔄 **Enhanced Features**
- [ ] Dark mode toggle
- [ ] Component code preview
- [ ] Search functionality
- [ ] Vercel production deployment

## Key Technologies

**Frontend:**
- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- CSS Variables

**Testing:**
- Playwright (E2E testing)
- 44 comprehensive tests

**Deployment:**
- Vercel
- GitHub integration
- CI/CD ready

**Documentation:**
- Markdown
- Comprehensive guides

## Common Development Tasks

### Run Development Server
```bash
cd website
npm run dev
# Navigate to http://localhost:3000
```

### Run Tests
```bash
cd website
npx playwright test
# View results
npx playwright show-report
```

### Build Website
```bash
cd website
npm run build
npm start
```

### Create New Page
1. Create file at `app/[section]/[page]/page.tsx`
2. Follow pattern in existing pages
3. Update `components/Sidebar.tsx` navigation if needed
4. Test at `http://localhost:3000/[section]/[page]`

### Deploy to Vercel
```bash
cd website

# First time setup
npx vercel login
npx vercel link

# Deploy
npx vercel deploy --prod
```

### Commit and Push
```bash
git add .
git commit -m "feat: Description of changes"
git push origin main
```

## Design Tokens Available

All tokens from Ilwon Design System v1.1.0:

**Colors:**
- CSS: `var(--ilwon-color-*)`, `var(--ilwon-text-primary)`, etc.
- Tailwind: `text-ilwon-gray-900`, `bg-ilwon-white`, etc.

**Spacing:**
- CSS: `var(--ilwon-space-xs)` to `var(--ilwon-space-3xl)` (4px to 64px)
- Tailwind: `p-ilwon-md`, `gap-ilwon-sm`, etc.

**Border Radius:**
- CSS: `var(--ilwon-corner-button)` (12px), etc.
- Tailwind: `rounded-ilwon`, `rounded-ilwon-card`, etc.

**Typography:**
- CSS: `var(--ilwon-font-size-100)` to `var(--ilwon-font-size-800)`
- Tailwind: `text-ilwon-300`, `font-bold`, etc.

**Shadows:**
- CSS: `var(--ilwon-shadow-xs)` to `var(--ilwon-shadow-lg)`
- CSS: `var(--ilwon-elevation-raised)`, `var(--ilwon-elevation-modal)`, etc.

See `website/styles/globals.css` for all tokens.

## Testing Notes

- Use Playwright for end-to-end testing
- Tests validate functionality, not just rendering
- Run before deploying: `npx playwright test`
- Test selectors should be specific to avoid flakiness
- Use `page.waitForNavigation()` for navigation tests

## Git Workflow

```bash
# Before working
git pull origin main

# Work on changes
# Edit files as needed

# When ready to commit
git status  # Review changes
git add .
git commit -m "feat: Description"

# Push to GitHub
git push origin main

# (Optional) Deploy to Vercel
cd website && npx vercel deploy --prod
```

## Important Files for Claude Code

- **GETTING_STARTED.md** - How to set up locally
- **SETUP_SUMMARY.md** - Project status and structure
- **VERCEL_SETUP.md** - Detailed Vercel deployment guide
- **website/TEST_REPORT.md** - Test results and analysis
- **website/README.md** - Website-specific documentation
- **docs/Ilwon_Design_System_Complete.md** - Design system specs

## Common Issues & Solutions

### Development Server Won't Start
```bash
# Clear build cache
rm -rf .next
npm run dev
```

### Tests Failing
```bash
# Ensure server is running
npm run dev

# In another terminal
npx playwright test --headed  # See what's happening
```

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Git Issues
```bash
# Check status
git status

# Reset local changes (be careful!)
git checkout -- .

# Undo last commit (keep changes)
git reset --soft HEAD~1
```

## Security Notes

- Never commit `.env.local` or secrets
- Never commit `.vercel/auth.json`
- Use `.vercelignore` to exclude sensitive files
- Environment variables go in Vercel dashboard
- GitHub token: Use GitHub Secrets for CI/CD

## Performance Tips

- Pages load in ~750ms on average
- Next.js automatically optimizes for production
- CSS variables are fast and efficient
- Copy-to-clipboard works without libraries
- Responsive design works across all devices

## Next Steps When Returning to Project

1. **Pull latest**: `git pull origin main`
2. **Start dev server**: `npm run dev`
3. **Check tests**: `npx playwright test`
4. **Make changes**: Edit files in `website/app/`
5. **Test changes**: Navigate to `http://localhost:3000`
6. **Commit**: `git add . && git commit -m "..."`
7. **Push**: `git push origin main`
8. **Deploy** (optional): `npx vercel deploy --prod`

---

**Project Version**: 1.1.0
**Last Updated**: October 22, 2025
**Status**: Ready for development
**Website**: http://localhost:3000 (local dev)
**GitHub**: https://github.com/ilwonyoon/ilwon_design_system_v0
