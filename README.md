# Ilwon Design System

A comprehensive, minimalist design system with a black primary color palette, built for multi-platform consistency.

## 📁 Project Structure

```
ilwon_design_system_v0/
├── docs/                          # Design system documentation
│   ├── CLAUDE.md                 # Claude Code guidance
│   ├── Ilwon_Design_System.md    # Core specifications
│   ├── Ilwon_Design_System_Complete.md   # Master reference (v1.1.0)
│   ├── Ilwon_Design_System_Polish.md     # Detailed architecture
│   └── Ilwon_Implementation_Guide.md     # Implementation guide
│
├── website/                       # Next.js design system documentation website
│   ├── app/                      # Next.js app directory
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Home page
│   │   ├── foundations/          # Foundations pages
│   │   ├── components/           # Component showcase pages
│   │   └── tokens/               # Token reference pages
│   ├── components/               # Reusable React components
│   ├── lib/                      # Utility functions
│   ├── public/                   # Static assets
│   ├── styles/                   # CSS/styling
│   ├── package.json
│   ├── tsconfig.json
│   └── next.config.js
│
├── .git/                          # Git repository
├── .mcp.json                      # Figma MCP configuration
└── README.md                      # This file
```

## 📚 /docs

Contains all design system specifications and documentation in markdown format. This is the **source of truth** for design tokens, component specs, and guidelines.

**Current Version**: v1.1.0 (Updated - Black Primary Design)

**Key Features**:
- Complete token specifications (colors, spacing, typography, radius, shadows, motion)
- Component pattern architecture
- Accessibility guidelines
- Dark mode specifications
- Framework implementation guides

## 🌐 /website

Next.js website for visual exploration of the design system. Users can:
- View all components interactively
- Explore foundations (colors, typography, spacing)
- Reference tokens with copy-to-clipboard functionality
- See live component previews and code snippets

### Website Navigation Structure

```
Home
├─ Foundations
│  ├─ Color System
│  ├─ Typography
│  ├─ Spacing
│  ├─ Radius
│  ├─ Shadows & Elevation
│  └─ Motion & Animation
├─ Components
│  ├─ Button
│  ├─ Input
│  ├─ Card
│  └─ (More components...)
└─ Tokens
   ├─ Color Tokens
   ├─ Spacing Tokens
   └─ Typography Tokens
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Running the Website

```bash
# Navigate to website directory
cd website

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## 📝 Development Workflow

1. **Update Design Specs**: Modify files in `/docs`
2. **Update Tokens**: Edit `Ilwon_Design_System_Complete.md`
3. **Build Website**: Make changes in `/website`
4. **Test Components**: Preview in the website
5. **Commit**: Push changes to git with descriptive messages

## 🔄 Git Workflow

```bash
# Create feature branch
git checkout -b feature/website-foundations

# Make changes in both docs/ and website/
# ...

# Commit with descriptive message
git add .
git commit -m "Add color system foundation page

- Add interactive color swatch display
- Add semantic color reference table
- Add contrast checker for WCAG compliance"

# Push to remote
git push origin feature/website-foundations
```

## 📋 Design System Versions

### v1.1.0 (Current)
- **Date**: 2025-10-22
- **Status**: Production Ready - Updated
- **Changes**:
  - Removed orange accent color
  - Changed button radius from 8px to 12px
  - Optimized button padding based on Figma
  - Updated button heights (28px/40px/48px)
  - Changed focus border to black (#000000)

### v1.0
- **Date**: 2024-10-22
- **Status**: Production Ready
- **Notes**: Initial complete master reference

## 🎨 Design Philosophy

- **Minimalist**: Restrained palette, generous whitespace
- **Accessible**: WCAG AA compliance, keyboard navigation
- **Consistent**: 8px grid system, semantic tokens
- **Flexible**: Framework-agnostic, multi-platform support
- **Scalable**: Single source of truth approach

## 📊 Technology Stack

**Design Documentation**:
- Markdown (Human-readable specifications)

**Website**:
- Next.js 14+
- React 18+
- TypeScript
- Tailwind CSS (for website styling)
- Styled Components (for component libraries)

**Tools**:
- Git (Version control)
- Figma (Design reference)
- VS Code (Development)

## 📞 Contributing

To contribute updates:

1. Review the current design system in `/docs`
2. Make changes to specifications
3. Build corresponding website pages in `/website`
4. Test all components
5. Commit with clear messages
6. Update this README if needed

## 📄 License

[Your License Here]

## 🔗 Quick Links

- **Master Reference**: `docs/Ilwon_Design_System_Complete.md`
- **Website**: `website/`
- **Token Reference**: `docs/Ilwon_Design_System_Complete.md` (Section 3)
- **Implementation Guide**: `docs/Ilwon_Implementation_Guide.md`

---

**Last Updated**: 2025-10-22
**Version**: 1.1.0
