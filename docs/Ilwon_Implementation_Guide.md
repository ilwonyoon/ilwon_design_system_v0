# Ilwon Design System: Implementation Guide

> **Purpose**: How to leverage Ilwon Design System across different projects, frameworks, and platforms
> **Audience**: Developers building web projects with React, Next.js, Vue, Svelte, and mobile apps
> **Approach**: Framework-agnostic token system with platform-specific implementation examples

---

## Table of Contents

1. [Framework Selection Guide](#1-framework-selection-guide)
2. [Quickest Setup Path](#2-quickest-setup-path)
3. [Token Format Strategy](#3-token-format-strategy)
4. [Framework-Agnostic Token Usage](#4-framework-agnostic-token-usage)
5. [Multi-Framework Implementation](#5-multi-framework-implementation)
6. [Mobile (iOS) Adaptation](#6-mobile-ios-adaptation)
7. [Design System Consistency Across Platforms](#7-design-system-consistency-across-platforms)

---

## 1. Framework Selection Guide

### Quick Comparison for Your Use Case

**Your Requirements**:
- Interaction-heavy projects (reactbits, unicorn studio, d3js, p5js)
- Multiple visualization libraries
- Rapid development across many projects
- Potential mobile future (iOS)

| Framework | Best For Your Case | Setup Time | Library Compatibility | Bundle Size | Recommendation |
|-----------|-------------------|------------|---------------------|-------------|-----------------|
| **Vite + React** | ✅✅✅ Perfect | 30 seconds | Excellent | ~50kb | **START HERE** |
| Next.js | ✅ Good | 1 minute | Very Good | ~100kb | Use if need SSR/API |
| SvelteKit | ✅ Great | 1 minute | Good | ~20kb | If performance critical |
| Remix | ⚠️ Overkill | 2 minutes | Good | ~80kb | Skip for now |
| Vue 3 + Vite | ✅ Good | 30 seconds | Very Good | ~35kb | Alternative if prefer Vue |

### **Recommendation: Vite + React** 🎯

**Why for your specific stack:**

```
reactbits          → Works directly with React hooks
unicorn studio     → React integration available
d3.js              → Zero conflicts, full DOM access
p5.js              → Canvas rendering independent of framework
visualization libs → All play nicely with Vite's hot reload
```

**Decision Matrix:**

```
Question: Do you need server-side rendering?
  ├─ YES → Use Next.js
  └─ NO → Use Vite + React ✅ (your case)

Question: Do you need API routes built-in?
  ├─ YES → Use Next.js or Remix
  └─ NO → Use Vite + React ✅ (your case)

Question: Is bundle size critical?
  ├─ YES → Use SvelteKit
  └─ NO → Use Vite + React ✅ (your case, acceptable ~50kb)

Question: Multiple projects, different frameworks later?
  └─ YES → Design system tokens must be framework-agnostic ✅
```

---

## 2. Quickest Setup Path

### **Minute-by-Minute Setup** (5 minutes total)

#### **Minute 1-2: Create Project**
```bash
# Create Vite + React project
npm create vite@latest ilwon-project -- --template react

# Navigate to project
cd ilwon-project

# Install dependencies
npm install
```

#### **Minute 3: Add Styling (Choose One)**

**Option A: Styled Components** (easiest for tokens)
```bash
npm install styled-components
```

**Option B: Tailwind CSS** (alternative, also good)
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

#### **Minute 4: Add Visualization Libraries**
```bash
# Only install what you need
npm install d3           # If using D3
npm install p5           # If using P5.js
npm install reactbits    # If using Reactbits
npm install gsap         # Animation library (optional)
```

#### **Minute 5: Create Token System (Provided Below)**
```bash
# Create token files (copy-paste from Section 3 below)
mkdir src/tokens
touch src/tokens/tokens.json
touch src/tokens/tokens.css
touch src/tokens/tokens.ts
```

### **Result After 5 Minutes**
- ✅ Project created
- ✅ Styling system ready
- ✅ Libraries installed
- ✅ Ready for component development

### **Project Structure**
```
ilwon-project/
├── src/
│   ├── tokens/
│   │   ├── tokens.json          # Source of truth
│   │   ├── tokens.css           # CSS variables
│   │   └── tokens.ts            # TypeScript types (optional)
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.jsx
│   │   │   └── Button.styles.ts
│   │   └── Input/
│   │       ├── Input.jsx
│   │       └── Input.styles.ts
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

---

## 3. Token Format Strategy

### **Why Multiple Formats?**

```
Single Source of Truth (JSON)
         ↓
    ┌────┴────┐
    ↓         ↓
CSS Variables  TypeScript Types
(Web Runtime) (Developer DX)
```

**Benefits of this approach:**
- JSON: Design tools export here, version control friendly
- CSS Variables: Works in any framework, even vanilla JS
- TypeScript: Full type safety in React/Vue/Angular

### **A. JSON Token Format** (Source of Truth)

**File**: `src/tokens/tokens.json`

```json
{
  "version": "1.0.0",
  "tokens": {
    "color": {
      "primitive": {
        "white": { "value": "#FFFFFF", "type": "color" },
        "black": { "value": "#000000", "type": "color" },
        "accent": { "value": "#FFA500", "type": "color" },
        "accent-hover": { "value": "#FFB733", "type": "color" },
        "accent-pressed": { "value": "#C68000", "type": "color" },
        "gray-50": { "value": "#FAFAFA", "type": "color" },
        "gray-100": { "value": "#F5F5F5", "type": "color" },
        "gray-200": { "value": "#EEEEEE", "type": "color" },
        "gray-300": { "value": "#E0E0E0", "type": "color" },
        "gray-400": { "value": "#BDBDBD", "type": "color" },
        "gray-500": { "value": "#9E9E9E", "type": "color" },
        "gray-600": { "value": "#757575", "type": "color" },
        "gray-700": { "value": "#616161", "type": "color" },
        "gray-800": { "value": "#424242", "type": "color" },
        "gray-900": { "value": "#212121", "type": "color" },
        "state-success": { "value": "#007A33", "type": "color" },
        "state-warning": { "value": "#E07A1E", "type": "color" },
        "state-error": { "value": "#D32F2F", "type": "color" }
      },
      "semantic": {
        "bg-primary": { "value": "{color.primitive.white}", "type": "color" },
        "bg-secondary": { "value": "{color.primitive.gray-50}", "type": "color" },
        "text-primary": { "value": "{color.primitive.gray-900}", "type": "color" },
        "text-secondary": { "value": "{color.primitive.gray-700}", "type": "color" },
        "text-inverse": { "value": "{color.primitive.white}", "type": "color" },
        "border-default": { "value": "{color.primitive.gray-300}", "type": "color" },
        "border-accent": { "value": "{color.primitive.accent}", "type": "color" },
        "bg-accent": { "value": "{color.primitive.accent}", "type": "color" },
        "bg-accent-hover": { "value": "{color.primitive.accent-hover}", "type": "color" },
        "bg-accent-pressed": { "value": "{color.primitive.accent-pressed}", "type": "color" }
      }
    },
    "spacing": {
      "primitive": {
        "4": { "value": "4px", "type": "dimension" },
        "8": { "value": "8px", "type": "dimension" },
        "12": { "value": "12px", "type": "dimension" },
        "16": { "value": "16px", "type": "dimension" },
        "24": { "value": "24px", "type": "dimension" },
        "32": { "value": "32px", "type": "dimension" },
        "40": { "value": "40px", "type": "dimension" },
        "64": { "value": "64px", "type": "dimension" }
      },
      "semantic": {
        "space-xs": { "value": "{spacing.primitive.4}", "type": "dimension" },
        "space-sm": { "value": "{spacing.primitive.8}", "type": "dimension" },
        "space-md": { "value": "{spacing.primitive.16}", "type": "dimension" },
        "space-lg": { "value": "{spacing.primitive.24}", "type": "dimension" },
        "space-xl": { "value": "{spacing.primitive.32}", "type": "dimension" },
        "space-2xl": { "value": "{spacing.primitive.40}", "type": "dimension" },
        "space-3xl": { "value": "{spacing.primitive.64}", "type": "dimension" }
      }
    },
    "typography": {
      "primitive": {
        "font-family-base": { "value": "'Inter', sans-serif", "type": "fontFamily" },
        "font-size-100": { "value": "12px", "type": "dimension" },
        "font-size-200": { "value": "14px", "type": "dimension" },
        "font-size-300": { "value": "16px", "type": "dimension" },
        "font-size-400": { "value": "20px", "type": "dimension" },
        "font-size-500": { "value": "24px", "type": "dimension" },
        "font-size-600": { "value": "32px", "type": "dimension" },
        "font-size-700": { "value": "40px", "type": "dimension" },
        "font-size-800": { "value": "56px", "type": "dimension" },
        "font-weight-regular": { "value": "400", "type": "fontWeight" },
        "font-weight-medium": { "value": "500", "type": "fontWeight" },
        "font-weight-bold": { "value": "700", "type": "fontWeight" },
        "line-height-tight": { "value": "1.2", "type": "lineHeight" },
        "line-height-normal": { "value": "1.4", "type": "lineHeight" },
        "line-height-relaxed": { "value": "1.5", "type": "lineHeight" },
        "letter-spacing-tight": { "value": "-0.5px", "type": "dimension" },
        "letter-spacing-normal": { "value": "0px", "type": "dimension" },
        "letter-spacing-loose": { "value": "0.5px", "type": "dimension" }
      },
      "semantic": {
        "text-display": {
          "value": {
            "fontFamily": "{typography.primitive.font-family-base}",
            "fontSize": "{typography.primitive.font-size-800}",
            "fontWeight": "{typography.primitive.font-weight-bold}",
            "lineHeight": "{typography.primitive.line-height-tight}"
          },
          "type": "typography"
        },
        "text-heading-1": {
          "value": {
            "fontFamily": "{typography.primitive.font-family-base}",
            "fontSize": "{typography.primitive.font-size-700}",
            "fontWeight": "{typography.primitive.font-weight-bold}",
            "lineHeight": "{typography.primitive.line-height-normal}"
          },
          "type": "typography"
        },
        "text-body": {
          "value": {
            "fontFamily": "{typography.primitive.font-family-base}",
            "fontSize": "{typography.primitive.font-size-300}",
            "fontWeight": "{typography.primitive.font-weight-regular}",
            "lineHeight": "{typography.primitive.line-height-relaxed}"
          },
          "type": "typography"
        },
        "text-label": {
          "value": {
            "fontFamily": "{typography.primitive.font-family-base}",
            "fontSize": "{typography.primitive.font-size-200}",
            "fontWeight": "{typography.primitive.font-weight-medium}",
            "lineHeight": "{typography.primitive.line-height-tight}",
            "letterSpacing": "{typography.primitive.letter-spacing-loose}"
          },
          "type": "typography"
        }
      }
    },
    "sizing": {
      "primitive": {
        "4": { "value": "4px", "type": "dimension" },
        "8": { "value": "8px", "type": "dimension" },
        "16": { "value": "16px", "type": "dimension" },
        "24": { "value": "24px", "type": "dimension" },
        "32": { "value": "32px", "type": "dimension" },
        "40": { "value": "40px", "type": "dimension" },
        "44": { "value": "44px", "type": "dimension" },
        "48": { "value": "48px", "type": "dimension" },
        "56": { "value": "56px", "type": "dimension" },
        "64": { "value": "64px", "type": "dimension" }
      },
      "semantic": {
        "icon-xs": { "value": "{sizing.primitive.16}", "type": "dimension" },
        "icon-sm": { "value": "{sizing.primitive.20}", "type": "dimension" },
        "icon-md": { "value": "{sizing.primitive.24}", "type": "dimension" },
        "icon-lg": { "value": "{sizing.primitive.32}", "type": "dimension" },
        "tap-target-minimum": { "value": "{sizing.primitive.44}", "type": "dimension" },
        "tap-target-default": { "value": "{sizing.primitive.48}", "type": "dimension" },
        "control-height-default": { "value": "{sizing.primitive.40}", "type": "dimension" }
      }
    },
    "radius": {
      "primitive": {
        "0": { "value": "0px", "type": "dimension" },
        "4": { "value": "4px", "type": "dimension" },
        "8": { "value": "8px", "type": "dimension" },
        "12": { "value": "12px", "type": "dimension" },
        "16": { "value": "16px", "type": "dimension" },
        "24": { "value": "24px", "type": "dimension" },
        "32": { "value": "32px", "type": "dimension" },
        "48": { "value": "48px", "type": "dimension" }
      },
      "semantic": {
        "corner-button": { "value": "{radius.primitive.8}", "type": "dimension" },
        "corner-card": { "value": "{radius.primitive.12}", "type": "dimension" },
        "corner-modal": { "value": "{radius.primitive.16}", "type": "dimension" },
        "corner-pill": { "value": "{radius.primitive.48}", "type": "dimension" }
      }
    },
    "shadow": {
      "primitive": {
        "shadow-none": { "value": "none", "type": "shadow" },
        "shadow-xs": { "value": "0 1px 4px 0 rgba(0, 0, 0, 0.1)", "type": "shadow" },
        "shadow-sm": { "value": "0 4px 8px 0 rgba(0, 0, 0, 0.1)", "type": "shadow" },
        "shadow-md": { "value": "0 8px 16px 0 rgba(0, 0, 0, 0.1)", "type": "shadow" },
        "shadow-lg": { "value": "0 12px 24px 0 rgba(0, 0, 0, 0.1)", "type": "shadow" },
        "shadow-xl": { "value": "0 16px 32px 0 rgba(0, 0, 0, 0.1)", "type": "shadow" }
      },
      "semantic": {
        "elevation-flat": { "value": "{shadow.primitive.shadow-none}", "type": "shadow" },
        "elevation-raised": { "value": "{shadow.primitive.shadow-sm}", "type": "shadow" },
        "elevation-overlay": { "value": "{shadow.primitive.shadow-md}", "type": "shadow" },
        "elevation-modal": { "value": "{shadow.primitive.shadow-lg}", "type": "shadow" }
      }
    },
    "motion": {
      "primitive": {
        "motion-fast": { "value": "100ms", "type": "duration", "easing": "ease-in-out" },
        "motion-medium": { "value": "150ms", "type": "duration", "easing": "ease-out" },
        "motion-modal": { "value": "250ms", "type": "duration", "easing": "cubic-bezier(0.4, 0.0, 0.2, 1)" },
        "motion-navigation": { "value": "350ms", "type": "duration", "easing": "cubic-bezier(0.4, 0.0, 0.2, 1)" }
      },
      "semantic": {
        "motion-feedback": { "value": "{motion.primitive.motion-fast}", "type": "duration" },
        "motion-hover": { "value": "{motion.primitive.motion-medium}", "type": "duration" },
        "motion-focus": { "value": "{motion.primitive.motion-medium}", "type": "duration" }
      }
    }
  }
}
```

### **B. CSS Variables** (Runtime Consumption)

**File**: `src/tokens/tokens.css`

```css
/* Ilwon Design System - CSS Variables */

:root {
  /* Color - Primitive */
  --ilwon-color-white: #FFFFFF;
  --ilwon-color-black: #000000;
  --ilwon-color-accent: #FFA500;
  --ilwon-color-accent-hover: #FFB733;
  --ilwon-color-accent-pressed: #C68000;
  --ilwon-color-gray-50: #FAFAFA;
  --ilwon-color-gray-100: #F5F5F5;
  --ilwon-color-gray-200: #EEEEEE;
  --ilwon-color-gray-300: #E0E0E0;
  --ilwon-color-gray-400: #BDBDBD;
  --ilwon-color-gray-500: #9E9E9E;
  --ilwon-color-gray-600: #757575;
  --ilwon-color-gray-700: #616161;
  --ilwon-color-gray-800: #424242;
  --ilwon-color-gray-900: #212121;
  --ilwon-color-state-success: #007A33;
  --ilwon-color-state-warning: #E07A1E;
  --ilwon-color-state-error: #D32F2F;

  /* Color - Semantic */
  --ilwon-bg-primary: var(--ilwon-color-white);
  --ilwon-bg-secondary: var(--ilwon-color-gray-50);
  --ilwon-text-primary: var(--ilwon-color-gray-900);
  --ilwon-text-secondary: var(--ilwon-color-gray-700);
  --ilwon-text-inverse: var(--ilwon-color-white);
  --ilwon-border-default: var(--ilwon-color-gray-300);
  --ilwon-border-accent: var(--ilwon-color-accent);
  --ilwon-bg-accent: var(--ilwon-color-accent);
  --ilwon-bg-accent-hover: var(--ilwon-color-accent-hover);
  --ilwon-bg-accent-pressed: var(--ilwon-color-accent-pressed);

  /* Spacing */
  --ilwon-space-xs: 4px;
  --ilwon-space-sm: 8px;
  --ilwon-space-md: 16px;
  --ilwon-space-lg: 24px;
  --ilwon-space-xl: 32px;
  --ilwon-space-2xl: 40px;
  --ilwon-space-3xl: 64px;

  /* Typography */
  --ilwon-font-family-base: 'Inter', sans-serif;
  --ilwon-font-size-100: 12px;
  --ilwon-font-size-200: 14px;
  --ilwon-font-size-300: 16px;
  --ilwon-font-size-400: 20px;
  --ilwon-font-size-500: 24px;
  --ilwon-font-size-600: 32px;
  --ilwon-font-size-700: 40px;
  --ilwon-font-size-800: 56px;
  --ilwon-font-weight-regular: 400;
  --ilwon-font-weight-medium: 500;
  --ilwon-font-weight-bold: 700;
  --ilwon-line-height-tight: 1.2;
  --ilwon-line-height-normal: 1.4;
  --ilwon-line-height-relaxed: 1.5;

  /* Sizing */
  --ilwon-icon-xs: 16px;
  --ilwon-icon-sm: 20px;
  --ilwon-icon-md: 24px;
  --ilwon-icon-lg: 32px;
  --ilwon-tap-target-minimum: 44px;
  --ilwon-tap-target-default: 48px;

  /* Radius */
  --ilwon-corner-button: 8px;
  --ilwon-corner-card: 12px;
  --ilwon-corner-modal: 16px;
  --ilwon-corner-pill: 48px;

  /* Shadow */
  --ilwon-shadow-none: none;
  --ilwon-shadow-xs: 0 1px 4px 0 rgba(0, 0, 0, 0.1);
  --ilwon-shadow-sm: 0 4px 8px 0 rgba(0, 0, 0, 0.1);
  --ilwon-shadow-md: 0 8px 16px 0 rgba(0, 0, 0, 0.1);
  --ilwon-shadow-lg: 0 12px 24px 0 rgba(0, 0, 0, 0.1);
  --ilwon-elevation-raised: var(--ilwon-shadow-sm);
  --ilwon-elevation-overlay: var(--ilwon-shadow-md);
  --ilwon-elevation-modal: var(--ilwon-shadow-lg);

  /* Motion */
  --ilwon-motion-fast: 100ms;
  --ilwon-motion-medium: 150ms;
  --ilwon-motion-hover-easing: ease-out;
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  :root {
    --ilwon-bg-primary: #0F0F0F;
    --ilwon-bg-secondary: #1A1A1A;
    --ilwon-text-primary: #FFFFFF;
    --ilwon-text-secondary: #B0B0B0;
    --ilwon-border-default: #404040;
  }
}
```

### **C. TypeScript Types** (Optional, for type safety)

**File**: `src/tokens/tokens.ts`

```typescript
// Ilwon Design System Token Types

export type ColorToken =
  | 'bg-primary'
  | 'bg-secondary'
  | 'text-primary'
  | 'text-secondary'
  | 'text-inverse'
  | 'border-default'
  | 'border-accent'
  | 'bg-accent'
  | 'bg-accent-hover'
  | 'bg-accent-pressed'
  | 'state-success'
  | 'state-warning'
  | 'state-error'

export type SpacingToken =
  | 'space-xs'
  | 'space-sm'
  | 'space-md'
  | 'space-lg'
  | 'space-xl'
  | 'space-2xl'
  | 'space-3xl'

export type SizingToken =
  | 'icon-xs'
  | 'icon-sm'
  | 'icon-md'
  | 'icon-lg'
  | 'tap-target-minimum'
  | 'tap-target-default'

export type RadiusToken =
  | 'corner-button'
  | 'corner-card'
  | 'corner-modal'
  | 'corner-pill'

export type ShadowToken =
  | 'elevation-flat'
  | 'elevation-raised'
  | 'elevation-overlay'
  | 'elevation-modal'

export type MotionToken =
  | 'motion-feedback'
  | 'motion-hover'
  | 'motion-focus'

// Utility function for CSS variable consumption
export const getCSSVariable = (token: string): string => {
  return `var(--ilwon-${token})`
}

// Component-specific prop types
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'danger'
export type ButtonSize = 'small' | 'medium' | 'large'
export type ButtonState = 'default' | 'hover' | 'focus' | 'pressed' | 'disabled' | 'loading'

export interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  state?: ButtonState
  icon?: React.ReactNode
  children?: React.ReactNode
}
```

---

## 4. Framework-Agnostic Token Usage

### **How Tokens Work Across All Frameworks**

**Key Principle**: Tokens are just CSS variables at runtime.

```
Any Framework (React, Vue, Svelte, Angular, Vanilla)
                         ↓
              CSS Variables (--ilwon-*)
                         ↓
        Styled in CSS/SCSS/Styled-Components/Tailwind
```

### **Implementation Pattern 1: CSS Variables (Universal)**

Works in **any** framework, any styling system:

```css
/* In any component stylesheet */
.button {
  background-color: var(--ilwon-bg-accent);
  color: var(--ilwon-text-inverse);
  padding: var(--ilwon-space-md);
  border-radius: var(--ilwon-corner-button);
  font-size: var(--ilwon-font-size-200);
}

.button:hover {
  background-color: var(--ilwon-bg-accent-hover);
  box-shadow: var(--ilwon-elevation-raised);
  transition: all var(--ilwon-motion-medium) ease-out;
}

.button:focus {
  border: 2px solid var(--ilwon-border-accent);
}
```

**Works in**:
- React (CSS, CSS Modules, Styled-Components, Emotion)
- Vue (Scoped CSS, CSS Modules)
- Svelte (Scoped CSS)
- Vanilla JS
- iOS (SwiftUI can reference JSON)
- Android (Material Design can reference JSON)

### **Implementation Pattern 2: Styled-Components (React Specific)**

```typescript
import styled from 'styled-components'
import tokens from './tokens/tokens.json'

const ButtonStyled = styled.button`
  background-color: var(--ilwon-bg-accent);
  color: var(--ilwon-text-inverse);
  padding: var(--ilwon-space-md);
  border-radius: var(--ilwon-corner-button);
  font-size: var(--ilwon-font-size-200);
  border: none;
  cursor: pointer;
  transition: all var(--ilwon-motion-medium) ease-out;

  &:hover {
    background-color: var(--ilwon-bg-accent-hover);
    box-shadow: var(--ilwon-elevation-raised);
  }

  &:focus {
    border: 2px solid var(--ilwon-border-accent);
    outline: none;
  }

  &:disabled {
    background-color: var(--ilwon-color-gray-200);
    color: var(--ilwon-color-gray-500);
    cursor: not-allowed;
    opacity: 0.4;
  }
`

export const Button = ({ variant = 'primary', children }) => (
  <ButtonStyled>{children}</ButtonStyled>
)
```

### **Implementation Pattern 3: CSS Modules (Framework Agnostic)**

```css
/* Button.module.css */
.button {
  background-color: var(--ilwon-bg-accent);
  color: var(--ilwon-text-inverse);
  padding: var(--ilwon-space-md);
  border-radius: var(--ilwon-corner-button);
  font-family: var(--ilwon-font-family-base);
  font-size: var(--ilwon-font-size-200);
  font-weight: var(--ilwon-font-weight-medium);
  border: none;
  cursor: pointer;
  transition: all var(--ilwon-motion-medium) ease-out;
  min-height: var(--ilwon-tap-target-default);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--ilwon-space-sm);
}

.button:hover {
  background-color: var(--ilwon-bg-accent-hover);
  box-shadow: var(--ilwon-elevation-raised);
}

.button:focus {
  border: 2px solid var(--ilwon-border-accent);
  outline: none;
}

.button:disabled {
  background-color: var(--ilwon-color-gray-200);
  color: var(--ilwon-color-gray-500);
  cursor: not-allowed;
  opacity: 0.4;
}

/* Variant styles */
.secondary {
  background-color: var(--ilwon-bg-secondary);
  color: var(--ilwon-text-primary);
  border: 1px solid var(--ilwon-border-default);
}

.secondary:hover {
  border-color: var(--ilwon-color-gray-400);
  box-shadow: var(--ilwon-shadow-xs);
}
```

```jsx
// React example using CSS Modules
import styles from './Button.module.css'

export const Button = ({ variant = 'primary', children, disabled }) => (
  <button
    className={`${styles.button} ${styles[variant]}`}
    disabled={disabled}
  >
    {children}
  </button>
)
```

---

## 5. Multi-Framework Implementation

### **Strategy: Single Token System, Multiple Implementations**

```
Ilwon_Design_System_Polish.md (Source of Truth)
            ↓
        tokens.json (Export)
            ↓
    ┌───────┼───────────────────┐
    ↓       ↓       ↓            ↓
  React   Vue3   Svelte       Mobile
 (Vite)  (Vite) (SvelteKit)   (iOS/Android)
```

### **Framework Decision Tree**

```
Project Type?
├─ Web Project with reactbits/d3js/p5js
│  └─ Use: Vite + React (as discussed)
│
├─ Want to switch frameworks later?
│  ├─ YES → Keep tokens framework-agnostic (CSS Variables + JSON)
│  └─ NO → Can use framework-specific tokens (TypeScript, Styled-Components)
│
├─ Building mobile app?
│  ├─ React Native → Use JSON tokens, map colors/spacing to RN props
│  ├─ iOS SwiftUI → Use JSON tokens, create Color/Spacing enums
│  └─ Android Jetpack Compose → Use JSON tokens, create Token composables
│
└─ Building multiple platforms?
   └─ Mandatory: Keep design system in Ilwon_Design_System_Polish.md
      └─ Export as: JSON (common format), then adapt per platform
```

### **Real Example: React + Vue Projects**

**Project A: React/Vite (Main Project)**
```
React Component
      ↓
styled-components
      ↓
CSS Variables (--ilwon-*)
      ↓
tokens.css (imported globally)
      ↓
tokens.json (source)
```

**Project B: Vue/Vite (New Project)**
```
Vue Component
      ↓
Scoped CSS with CSS Modules
      ↓
CSS Variables (--ilwon-*)
      ↓
tokens.css (imported globally)
      ↓
tokens.json (SAME source)
```

**Result**: Both projects share `tokens.json` and `tokens.css`. Same design system, different implementations.

---

## 6. Mobile (iOS) Adaptation

### **How to Use Ilwon Design System for iOS**

**Principle**: Convert JSON tokens to iOS-native types (SwiftUI)

### **Step 1: Map JSON to iOS Types**

```swift
// Colors.swift - Generated from tokens.json
import SwiftUI

struct IlwonColors {
  // Primitive colors
  static let white = Color(red: 1.0, green: 1.0, blue: 1.0)
  static let black = Color(red: 0.0, green: 0.0, blue: 0.0)
  static let accent = Color(red: 1.0, green: 0.647, blue: 0.0) // #FFA500
  static let accentHover = Color(red: 1.0, green: 0.716, blue: 0.2) // #FFB733
  static let accentPressed = Color(red: 0.776, green: 0.5, blue: 0.0) // #C68000

  // Gray palette
  static let gray50 = Color(red: 0.98, green: 0.98, blue: 0.98) // #FAFAFA
  static let gray100 = Color(red: 0.961, green: 0.961, blue: 0.961) // #F5F5F5
  // ... continue for all grays

  // Semantic colors
  static let bgPrimary = white
  static let bgSecondary = gray50
  static let textPrimary = gray900
  static let textSecondary = gray700
  static let textInverse = white
  static let borderDefault = gray300
  static let borderAccent = accent

  // Status colors
  static let success = Color(red: 0.0, green: 0.478, blue: 0.2) // #007A33
  static let error = Color(red: 0.827, green: 0.184, blue: 0.184) // #D32F2F
  static let warning = Color(red: 0.878, green: 0.478, blue: 0.118) // #E07A1E
}

// Spacing.swift
struct IlwonSpacing {
  static let xs = 4.0
  static let sm = 8.0
  static let md = 16.0
  static let lg = 24.0
  static let xl = 32.0
  static let 2xl = 40.0
  static let 3xl = 64.0
}

// Typography.swift
struct IlwonTypography {
  static let fontFamily = "Inter"

  struct Sizes {
    static let size100 = 12.0
    static let size200 = 14.0
    static let size300 = 16.0
    static let size400 = 20.0
    static let size500 = 24.0
    static let size600 = 32.0
    static let size700 = 40.0
    static let size800 = 56.0
  }

  struct LineHeights {
    static let tight = 1.2
    static let normal = 1.4
    static let relaxed = 1.5
  }

  struct Weights {
    static let regular = Font.Weight.regular
    static let medium = Font.Weight.semibold
    static let bold = Font.Weight.bold
  }
}

// Radius.swift
struct IlwonRadius {
  static let none = 0.0
  static let xs = 4.0
  static let sm = 8.0
  static let md = 12.0
  static let lg = 16.0
  static let xl = 24.0
  static let 2xl = 32.0
  static let 3xl = 48.0
}

// Shadows.swift
struct IlwonShadows {
  static let none: (CGFloat, CGFloat, CGFloat, CGFloat) = (0, 0, 0, 0)
  static let sm: (CGFloat, CGFloat, CGFloat, CGFloat) = (0, 4, 8, 0.1)
  static let md: (CGFloat, CGFloat, CGFloat, CGFloat) = (0, 8, 16, 0.1)
  // ... continue for all shadows
}
```

### **Step 2: Create iOS Button Component**

```swift
import SwiftUI

struct IlwonButton: View {
  enum Variant {
    case primary, secondary, tertiary, ghost, danger
  }

  enum Size {
    case small, medium, large

    var height: CGFloat {
      switch self {
      case .small: return 44
      case .medium: return 48
      case .large: return 56
      }
    }

    var padding: EdgeInsets {
      switch self {
      case .small: return EdgeInsets(top: 4, leading: 8, bottom: 4, trailing: 8)
      case .medium: return EdgeInsets(top: 8, leading: 16, bottom: 8, trailing: 16)
      case .large: return EdgeInsets(top: 8, leading: 16, bottom: 8, trailing: 16)
      }
    }
  }

  let title: String
  let variant: Variant
  let size: Size
  let action: () -> Void
  @State var isPressed = false

  var body: some View {
    Button(action: action) {
      Text(title)
        .font(.system(size: IlwonTypography.Sizes.size200, weight: .medium, design: .default))
        .foregroundColor(textColor)
        .frame(height: size.height)
        .frame(maxWidth: .infinity)
        .background(backgroundColor)
        .cornerRadius(IlwonRadius.sm)
        .overlay(
          RoundedRectangle(cornerRadius: IlwonRadius.sm)
            .stroke(borderColor, lineWidth: borderWidth)
        )
        .shadow(color: shadowColor, radius: shadowRadius, x: 0, y: shadowOffset)
    }
  }

  private var backgroundColor: Color {
    switch variant {
    case .primary: return isPressed ? IlwonColors.accentPressed : IlwonColors.accent
    case .secondary: return IlwonColors.gray100
    case .tertiary: return .clear
    case .ghost: return .clear
    case .danger: return IlwonColors.error
    }
  }

  private var textColor: Color {
    switch variant {
    case .primary: return IlwonColors.white
    case .secondary: return IlwonColors.textPrimary
    case .tertiary: return IlwonColors.accent
    case .ghost: return IlwonColors.textPrimary
    case .danger: return IlwonColors.white
    }
  }

  private var borderColor: Color {
    switch variant {
    case .secondary: return IlwonColors.borderDefault
    case .tertiary: return IlwonColors.accent
    default: return .clear
    }
  }

  private var borderWidth: CGFloat {
    switch variant {
    case .secondary, .tertiary: return 1
    default: return 0
    }
  }

  private var shadowColor: Color {
    switch variant {
    case .primary: return Color.black.opacity(0.1)
    case .secondary: return Color.black.opacity(0.05)
    default: return .clear
    }
  }

  private var shadowRadius: CGFloat {
    isPressed ? 0 : 4
  }

  private var shadowOffset: CGFloat {
    isPressed ? 0 : 2
  }
}

// Usage in SwiftUI
#Preview {
  VStack(spacing: IlwonSpacing.md) {
    IlwonButton(title: "Primary Button", variant: .primary, size: .medium) {
      print("Tapped")
    }

    IlwonButton(title: "Secondary", variant: .secondary, size: .medium) {
      print("Tapped")
    }
  }
  .padding(IlwonSpacing.md)
}
```

---

## 7. Design System Consistency Across Platforms

### **Master Principle: Single Source of Truth**

```
Ilwon_Design_System_Polish.md (Design specifications)
         ↓
   tokens.json (Token export)
         ↓
    ┌────┼────┬─────┬─────┐
    ↓    ↓    ↓     ↓     ↓
  Web   iOS  Android Desktop Mobile Web
 (React) (Swift) (Kotlin) (Electron) (React Native)
```

### **How to Maintain Consistency**

**Rule 1: All platforms use the same design specifications from Ilwon_Design_System_Polish.md**

```
Web Button (React):
├─ Height: 48px (tap-target-default)
├─ Padding: 16px (space-md)
├─ Border Radius: 8px (corner-button)
├─ Font: 14px (font-size-200), Medium (font-weight-medium)
└─ Color: #FFA500 (bg-accent)

iOS Button (SwiftUI):
├─ Height: 48.0
├─ Padding: 16.0
├─ Border Radius: 8.0
├─ Font: 14.0, .semibold
└─ Color: Color(red: 1.0, green: 0.647, blue: 0.0)

Result: Visually identical, technically different implementations
```

**Rule 2: Platform-Specific Adaptations**

```
Design System Specification (Source)
              ↓
      Platform Adaptation Layer
              ↓
    ┌─────┬───────┬─────┐
    ↓     ↓       ↓     ↓
   Web  iOS  Android Mobile
  (CSS) (SF  (Material (RN Style
  Vars) Fonts) Design)  Props)

Example: Touch Target Size
├─ Design Spec: 44-48px minimum
├─ Web: 48px CSS value
├─ iOS: 44 points (SF Symbols standard)
├─ Android: 48dp (Material Design standard)
└─ React Native: 48 (platform.OS dependent)
```

### **Consistency Checklist**

When implementing on any platform:

- [ ] **Colors**: Match hex values exactly (use color picker validation)
- [ ] **Spacing**: Use base 8px unit, same multipliers (4, 8, 16, 24, etc.)
- [ ] **Typography**: Same font family (Inter on web, SF Pro on iOS), same sizes
- [ ] **Corner Radius**: 8px buttons, 12px cards, 16px modals (platform units)
- [ ] **Shadow**: Same visual depth, adapted to platform shadow syntax
- [ ] **Motion**: Same durations (100ms, 150ms, 250ms), easing preserved
- [ ] **Touch Targets**: Minimum 44-48px across all platforms
- [ ] **Accessibility**: ARIA/a11y features implemented in web, VoiceOver on iOS, TalkBack on Android
- [ ] **State**: All components have default, hover/active, focus, disabled, loading states

---

## Quick Reference: Using Design System in New Projects

### **For Any New Web Project**

1. **Copy token files**:
   ```
   tokens/
   ├── tokens.json
   ├── tokens.css
   └── tokens.ts (optional)
   ```

2. **Import CSS variables**:
   ```jsx
   import './tokens/tokens.css'
   ```

3. **Use in components**:
   ```jsx
   const Button = () => (
     <button style={{
       backgroundColor: 'var(--ilwon-bg-accent)',
       padding: 'var(--ilwon-space-md)',
       borderRadius: 'var(--ilwon-corner-button)',
     }}>
       Click me
     </button>
   )
   ```

### **For iOS Project**

1. **Generate Swift files** from tokens.json
2. **Import into project**:
   ```swift
   import IlwonTokens
   ```
3. **Use in SwiftUI**:
   ```swift
   Button("Hello") {}
     .background(IlwonColors.bgAccent)
     .padding(IlwonSpacing.md)
     .cornerRadius(IlwonRadius.sm)
   ```

### **For Different Framework Later**

No migration needed! Just:
1. Copy same `tokens.json` and `tokens.css`
2. Create framework-specific component wrappers
3. Reference same tokens via CSS variables or framework imports

---

## Conclusion

The Ilwon Design System is built to be:

✅ **Framework-Agnostic**: Works with React, Vue, Svelte, vanilla JS, iOS, Android
✅ **Single Source of Truth**: JSON tokens exportable to any format
✅ **Scalable**: Grow from 1 project to 100+ without recreating design system
✅ **Maintainable**: Update tokens.json once, all platforms get consistent updates
✅ **Production-Ready**: Token export formats follow industry standards

Start with **Vite + React** for your interaction-heavy projects, then confidently expand to other frameworks and platforms knowing your design system travels with you.
