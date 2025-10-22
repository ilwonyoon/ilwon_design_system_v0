# Ilwon Design System Website

A Next.js documentation website for the Ilwon Design System. This website provides visual exploration of foundations, components, and design tokens.

## 📁 Structure

```
website/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with sidebar
│   ├── page.tsx                 # Home page
│   ├── foundations/             # Foundation pages
│   │   ├── page.tsx            # Foundations index
│   │   ├── color/              # Color system page
│   │   ├── typography/         # Typography page
│   │   └── ...                 # Other foundations
│   ├── components/              # Component showcase pages
│   │   ├── page.tsx            # Components index
│   │   ├── button/             # Button component page
│   │   └── ...                 # Other components
│   └── tokens/                  # Token reference pages
│       ├── page.tsx            # Tokens index
│       ├── color/              # Color tokens page
│       └── ...                 # Other token pages
├── components/                  # Reusable React components
│   └── Sidebar.tsx             # Navigation sidebar
├── styles/                      # CSS files
│   └── globals.css             # Global styles with CSS variables
├── lib/                         # Utility functions
├── public/                      # Static assets
├── package.json               # Project dependencies
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.ts         # Tailwind CSS configuration
└── next.config.js             # Next.js configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## 🛠 Technologies

- **Next.js 15+** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **CSS Variables** - Design tokens

## 📝 Adding New Pages

### New Foundation Page
1. Create directory: `app/foundations/[name]/`
2. Create file: `page.tsx`
3. Add navigation link in `components/Sidebar.tsx`

### New Component Page
1. Create directory: `app/components/[name]/`
2. Create file: `page.tsx`
3. Add navigation link in `components/Sidebar.tsx`

### New Token Page
1. Create directory: `app/tokens/[name]/`
2. Create file: `page.tsx`
3. Add navigation link in `components/Sidebar.tsx`

## 🎨 Design System Integration

All pages have access to Ilwon Design System tokens through:

### CSS Variables
```css
var(--ilwon-color-black)
var(--ilwon-space-md)
var(--ilwon-corner-button)
```

### Tailwind Classes
```jsx
className="text-ilwon-gray-700 p-ilwon-md rounded-ilwon"
```

### JavaScript/React
```javascript
const tokenValue = getComputedStyle(document.documentElement)
  .getPropertyValue('--ilwon-space-md')
```

## 📦 Development Workflow

1. Create/update pages in their respective directories
2. Update sidebar navigation if adding new main sections
3. Use Ilwon tokens for all styling
4. Test at http://localhost:3000
5. Commit changes to git

## 🔄 Roadmap (TODOs)

- [ ] Color System visualization with swatches
- [ ] Typography scale display
- [ ] Interactive component previews
- [ ] Code snippet with copy functionality
- [ ] Token reference tables
- [ ] Dark mode toggle
- [ ] Search functionality
- [ ] Component state showcase
- [ ] Live code editor
- [ ] Export token functionality

## 🌐 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Self-hosted
```bash
npm run build
npm start
```

## 📞 Contributing

When adding new components or foundations:
1. Update the corresponding page in `/app`
2. Update the sidebar navigation in `components/Sidebar.tsx`
3. Follow the Ilwon Design System specifications
4. Test all page transitions
5. Commit with descriptive messages

## 📄 License

[Your License Here]

---

**Version**: 1.1.0
**Last Updated**: October 22, 2025
