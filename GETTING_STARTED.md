# Getting Started - Ilwon Design System Website

Welcome! This guide will help you get the design system website up and running for the first time.

## ⚡ Quick Start (2 minutes)

```bash
# 1. Navigate to website directory
cd website

# 2. Install dependencies (first time only)
npm install

# 3. Start development server
npm run dev

# 4. Open browser and visit:
# http://localhost:3000
```

That's it! The website will be running and hot-reload as you make changes.

## 📖 What You'll See

When you open http://localhost:3000, you'll see:

- **Home Page**: Overview of the design system with quick links to Foundations, Components, and Tokens
- **Sidebar Navigation**: Left sidebar with all available pages organized in three main sections
- **Responsive Layout**: Mobile-friendly design that adapts to different screen sizes
- **Design Tokens**: All Ilwon design tokens applied throughout the website

## 🗂️ Project Organization

### `/docs` - Design System Specifications
Contains all the design system documentation:
- `Ilwon_Design_System_Complete.md` - Master reference (v1.1.0)
- Implementation guides and detailed specifications

### `/website` - Next.js Documentation Site
The interactive website for exploring the design system:
- `app/` - Page components and routes
- `components/` - Reusable UI components
- `styles/` - Global styles and CSS variables
- `public/` - Static assets

## 🎯 Development Workflow

### Building a Page

When you're ready to build a section (e.g., Color System):

1. **Find the page file**:
   - Path: `app/foundations/color/page.tsx`

2. **Open and edit**:
   ```bash
   # Using VS Code or your preferred editor
   code app/foundations/color/page.tsx
   ```

3. **Use the Ilwon tokens**:
   ```tsx
   // CSS Variables
   className="text-[var(--ilwon-text-primary)]"

   // Tailwind Classes
   className="text-ilwon-gray-900 bg-ilwon-gray-50"
   ```

4. **Preview changes**:
   - Development server auto-reloads at http://localhost:3000/foundations/color
   - Check how it looks and test functionality

5. **Mark as complete**:
   - Update the todo list when the page is done

### Available Design Tokens

#### Colors
```tsx
// CSS Variables
var(--ilwon-color-black)
var(--ilwon-color-white)
var(--ilwon-color-gray-900)  // through gray-50
var(--ilwon-bg-primary)
var(--ilwon-text-primary)
var(--ilwon-border-focus)

// Tailwind Classes
text-ilwon-black
bg-ilwon-white
text-ilwon-gray-700
border-ilwon-gray-300
```

#### Spacing
```tsx
// CSS Variables
var(--ilwon-space-xs)      // 4px
var(--ilwon-space-sm)      // 8px
var(--ilwon-space-md)      // 16px
var(--ilwon-space-lg)      // 24px
var(--ilwon-space-xl)      // 32px

// Tailwind Classes
p-ilwon-md
gap-ilwon-sm
m-ilwon-lg
```

#### Border Radius
```tsx
// CSS Variables
var(--ilwon-corner-button)  // 12px
var(--ilwon-corner-card)    // 12px
var(--ilwon-corner-modal)   // 16px

// Tailwind Classes
rounded-ilwon           // 12px
rounded-ilwon-card      // 12px
rounded-ilwon-modal     // 16px
```

#### Typography
```tsx
// CSS Variables
var(--ilwon-font-size-100)  // 12px
var(--ilwon-font-size-300)  // 16px
var(--ilwon-font-weight-bold)  // 700

// Tailwind Classes
text-ilwon-300
font-bold
```

See `website/styles/globals.css` for all available tokens.

## 📝 Recommended Build Order

Start with one section at a time. Recommended order:

### Phase 1: Foundations (Pick one)
1. **Color System** ← Good starting point
   - Display color swatches
   - Show token names and values
   - Add copy-to-clipboard

2. **Typography**
   - Show typography scale
   - Display all font sizes

3. **Spacing**
   - Visualize spacing scale
   - Show pixel/rem values

4. **Radius, Shadows, Motion**
   - Similar approaches

### Phase 2: Components (Pick one)
5. **Button** - Live component preview
6. **Input** - Form field showcase
7. **Card** - Container examples

### Phase 3: Tokens (Pick one)
8. **Color Tokens** - Token reference table
9. **Spacing Tokens** - Token values
10. **Typography Tokens** - Font token values

### Phase 4: Features
11. Dark mode toggle
12. Component code preview
13. Search functionality

## 🔧 Useful Commands

```bash
# Development
npm run dev              # Start development server

# Build for production
npm run build           # Build the project
npm start              # Start production server

# Linting
npm run lint           # Check code quality
```

## 📂 File Structure for Pages

When creating a new page, follow this pattern:

```tsx
// app/foundations/color/page.tsx
export default function ColorPage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section>
        <h1 className="text-4xl font-bold">Color System</h1>
        <p className="text-lg text-ilwon-gray-700">
          Description of the page...
        </p>
      </section>

      {/* Main Content */}
      <section className="space-y-4">
        {/* Add your content here */}
      </section>

      {/* Optional: Info Box */}
      <section className="bg-ilwon-gray-50 p-8 rounded-[var(--ilwon-corner-card)]
                         border border-ilwon-gray-200">
        <h2 className="text-2xl font-bold mb-4">Title</h2>
        <p className="text-ilwon-gray-700">Content...</p>
      </section>
    </div>
  )
}
```

## 🎨 Common Patterns

### Info Box / Card
```tsx
<div className="p-8 rounded-[var(--ilwon-corner-card)]
               border border-ilwon-gray-200
               bg-ilwon-gray-50">
  <h2 className="text-2xl font-bold mb-4">Title</h2>
  <p className="text-ilwon-gray-700">Content...</p>
</div>
```

### Button Style
```tsx
<button className="px-[var(--ilwon-button-padding-md)]
                  py-[var(--ilwon-button-height-md)]
                  rounded-[var(--ilwon-corner-button)]
                  border border-ilwon-gray-300
                  text-ilwon-gray-900
                  hover:bg-ilwon-gray-50
                  transition-colors">
  Click me
</button>
```

### Color Swatch
```tsx
<div className="flex items-center gap-4">
  <div className="w-20 h-20 bg-ilwon-black rounded-[var(--ilwon-corner-button)]"></div>
  <div>
    <h3 className="font-bold">Black</h3>
    <p className="text-sm text-ilwon-gray-600">#000000</p>
  </div>
</div>
```

## 🔍 Navigation & Sidebar

The sidebar is automatically populated from `components/Sidebar.tsx`. To add a new page:

1. Create your page file (e.g., `app/foundations/color/page.tsx`)
2. Add the link to the navigation in `components/Sidebar.tsx`:
   ```tsx
   { label: 'Color System', href: '/foundations/color' },
   ```

The sidebar will automatically highlight the current page based on the URL.

## 💡 Tips & Tricks

### Hot Reload
- Changes to files are automatically reflected in the browser
- No need to restart the development server

### Browser DevTools
- Open DevTools (F12) to inspect CSS variables
- Check the computed styles to see Ilwon tokens in action

### Responsive Testing
- Use browser DevTools device mode to test mobile responsiveness
- Test at different viewport sizes

### Checking Tokens
In browser console:
```javascript
// Get a CSS variable value
getComputedStyle(document.documentElement)
  .getPropertyValue('--ilwon-space-md')
```

## 📱 Responsive Design

The website is mobile-first. Remember:

- Sidebar becomes a hamburger menu on mobile (can be added later)
- Content area adapts to screen width
- All pages should work on mobile and desktop

## 🆘 Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
npm run dev -- -p 3001  # Use port 3001 instead
```

### Module Not Found
If you get a module error:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Changes Not Showing
1. Save the file (Ctrl+S / Cmd+S)
2. Check the terminal for build errors
3. Hard refresh browser (Ctrl+Shift+R / Cmd+Shift+R)

## 📞 Need Help?

- Check `website/README.md` for development documentation
- Review existing pages for examples
- Check `SETUP_SUMMARY.md` for project overview
- Read the main `README.md` for project structure

## ✅ Checklist Before Building

- [ ] Ran `npm install` in the website directory
- [ ] Started development server with `npm run dev`
- [ ] Website loads at http://localhost:3000
- [ ] Sidebar navigation works
- [ ] Home page displays correctly
- [ ] Ready to build first page!

---

**Next Steps:**
1. Start the development server
2. Browse to http://localhost:3000
3. Choose your first page to build (recommend: Color System)
4. Preview your changes as you code
5. Have fun building! 🎨

**Version**: 1.1.0
**Created**: October 22, 2025
