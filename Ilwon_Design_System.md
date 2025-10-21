# Ilwon Design System

## Introduction

Ilwon Design System is a cohesive foundation for crafting premium digital products. It unifies color, typography, spacing, layout and grid, and corner radius into a single minimalistic theme. The system prioritizes clarity, generous white‑space, and soft yet refined shapes to evoke a modern, premium feel. All tokens in this system are derived from a consistent base unit (8 px) and designed to work together seamlessly.

## Color

### Principles

**Neutral palette with accent:** Use a restrained grayscale palette (white through gray‑900) as the foundation. Text appears dark on light surfaces (e.g., primary text #333333 on white backgrounds) and backgrounds step up in subtle increments of grey. There is no dark mode; instead, a single accent colour provides energy and focus.

**Accent usage:** The brand accent is orange. It is reserved for interactive elements—buttons, links, sliders—and small highlights. The base accent value is #FFA500 with lighter (#FFB733) and darker (#C68000) tones for hover and pressed states. Do not use black as an accent; black is only used for text, icons and logos.

**Accessibility:** Ensure sufficient contrast between foreground and background. Use lighter greys (100–300) for surfaces and darker greys (600–900) for text. Avoid pure white on pure black to prevent eye strain.

**Layering:** To indicate elevation, stack surfaces using slightly darker greys. Higher surfaces should contrast subtly with the base layer.

### Primitive color tokens (hex values)

| Name | Value | Description |
|------|-------|-------------|
| color-white | #FFFFFF | Pure white; primary background colour |
| color-black | #000000 | Brand colour and darkest value; used for logos, icons and headlines |
| color-gray-50 | #FAFAFA | Very light surface background |
| color-gray-100 | #F5F5F5 | Base surface colour |
| color-gray-200 | #EEEEEE | Raised surfaces and cards |
| color-gray-300 | #E0E0E0 | Elevated surfaces |
| color-gray-400 | #BDBDBD | Borders and subtle dividers |
| color-gray-500 | #9E9E9E | Disabled text, icons |
| color-gray-600 | #757575 | Secondary text |
| color-gray-700 | #616161 | Tertiary text |
| color-gray-800 | #424242 | Dark accents and icon fills |
| color-gray-900 | #212121 | Headings and strong text |
| color-accent | #FFA500 | Brand accent colour (orange) used for interactive elements |
| color-accent-hover | #FFB733 | Lighter tint of the accent for hover states |
| color-accent-pressed | #C68000 | Darker shade of the accent for pressed or active states |

To provide tonal variation, derive lighter and darker shades of the accent:

| Name | Value | Description |
|------|-------|-------------|
| color-accent-light | #FFB733 | Light tint of the accent for backgrounds and subtle highlights |
| color-accent-dark | #C68000 | Dark shade of the accent for hover or pressed states |

### Semantic color tokens

| Token | Value | Description |
|-------|-------|-------------|
| bg-primary | color-white | Primary page background |
| bg-secondary | color-gray-50 | Secondary surfaces such as cards |
| surface-overlay | color-gray-100 | Elevated layers (modals, floating panels) |
| text-primary | color-gray-900 | Primary body text |
| text-secondary | color-gray-700 | Secondary text (labels, helper text) |
| text-inverse | color-white | For text on dark elements like black buttons |
| border-default | color-gray-300 | Standard borders and dividers |
| border-strong | color-gray-400 | Emphasized borders (e.g., card outlines) |
| bg-accent | color-accent | Primary accent background for buttons and call‑to‑action elements |
| bg-accent-hover | color-accent-hover | Hover background for accent buttons |
| bg-accent-pressed | color-accent-pressed | Pressed background for accent buttons |
| text-accent | color-accent | Accent colour for text links and icons |
| border-accent | color-accent | Accent colour for selected or focused borders |
| state-success | #007A33 | Success feedback colour (green) when needed |
| state-warning | #E07A1E | Warning feedback colour (orange‑brown) |
| state-error | #D32F2F | Error feedback colour (red) |

**Accent colour:** Orange is the signature brand colour. Use it intentionally for primary actions, links, sliders and interactive accents. Reserve the darker (color-accent-pressed) and lighter (color-accent-hover) tones for hover and active states, respectively. Black should only be used for text, icons and the brand mark; it is not an accent colour.

## Typography

### Principles

**Readable sizes:** Body text should be at least 16 px (font‑size 5 in USWDS) to ensure comfortable reading. Smaller sizes are reserved for captions or labels.

**Balanced line length:** Keep lines of text between 45–90 characters to improve readability. This influences container widths and grid columns.

**Appropriate line heights:** Running text requires a generous line height (≈1.5×) for comfortable reading. Headings and UI labels can use tighter line heights.

**Clear hierarchy:** Use a consistent type scale derived from an 8 pt step. Each level should be visually distinct yet harmonious.

**Weight and letter spacing:** Use at most three weights (Regular, Medium, Bold) to maintain consistency. Adjust letter spacing for uppercase labels.

**Typeface:** Ilwon Design System uses Inter as the primary sans‑serif typeface for both mobile and web. Inter is highly legible at small sizes and scales gracefully across platforms. On Apple platforms, map semantic tokens to the native text styles (e.g., Large Title, Title 1, Body, Caption) to support Dynamic Type. When possible, use platform APIs (UIFont.preferredFont(forTextStyle:) on iOS) to adapt text sizes automatically while keeping the base type scale as a reference.

### Primitive typography tokens

| Token | px (mobile/web) | rem | Usage |
|-------|-----------------|-----|-------|
| font-size-100 | 12 px | 0.75 rem | Extra small captions, meta info |
| font-size-200 | 14 px | 0.875 rem | Captions, button text |
| font-size-300 | 16 px | 1 rem | Base body text |
| font-size-400 | 20 px | 1.25 rem | Secondary body / lead paragraphs |
| font-size-500 | 24 px | 1.5 rem | Small heading (H3) |
| font-size-600 | 32 px | 2 rem | Medium heading (H2) |
| font-size-700 | 40 px | 2.5 rem | Large heading (H1) |
| font-size-800 | 56 px | 3.5 rem | Hero titles |

| Token | Value | Usage |
|-------|-------|-------|
| line-height-tight | 1.2 | Buttons, labels |
| line-height-normal | 1.4 | Headings |
| line-height-relaxed | 1.5 | Body text |
| font-weight-regular | 400 | Normal reading |
| font-weight-medium | 500 | Emphasized labels |
| font-weight-bold | 700 | Headings |
| letter-spacing-tight | −0.5 px | Large headings |
| letter-spacing-normal | 0 px | Body text |
| letter-spacing-loose | 0.5 px | Button uppercase labels |
| font-family-base | 'Inter', sans-serif | Primary typeface for all text |

### Semantic typography tokens

| Token | Primitive mapping | Description |
|-------|-------------------|-------------|
| text-display | font-size-800, font-weight-bold, line-height-tight | Hero or marketing headlines |
| text-heading-1 | font-size-700, font-weight-bold, line-height-normal | H1 page titles |
| text-heading-2 | font-size-600, font-weight-bold, line-height-normal | H2 section headings |
| text-heading-3 | font-size-500, font-weight-medium, line-height-normal | H3 subheadings |
| text-body | font-size-300, font-weight-regular, line-height-relaxed | Main body copy |
| text-body-large | font-size-400, font-weight-regular, line-height-relaxed | Lead paragraphs |
| text-caption | font-size-200, font-weight-regular, line-height-normal | Captions, annotations |
| text-label | font-size-200, font-weight-medium, line-height-tight, letter-spacing-loose | Button labels, uppercase chips |

## Spacing

### Principles

**8‑point grid:** All spacing is based on an 8 px unit; this consistency aids alignment and rhythm.

**Generous white space:** Use larger margins and padding to convey a sense of calm and luxury. On mobile, maintain at least 16 px margins on the left and right, and increase margins on larger screens.

**Consistent rhythm:** Vertical spacing should be multiples of the base unit and typically larger than horizontal spacing to create clear separation between sections.

**Safe area:** Content and interactive elements must respect system safe areas (e.g., notch, home indicator) on mobile platforms.

### Primitive spacing tokens (px)

| Token | Value | Description |
|-------|-------|-------------|
| space-4 | 4 px | Extra fine space (small adjustments) |
| space-8 | 8 px | Base unit; small gaps between related elements |
| space-12 | 12 px | Slightly larger gap |
| space-16 | 16 px | Default gutter on mobile |
| space-24 | 24 px | Default gutter on tablet |
| space-32 | 32 px | Default gutter/margin on desktop |
| space-40 | 40 px | Section separation |
| space-64 | 64 px | Large sections, hero components |

### Semantic spacing tokens

| Token | Primitive mapping | Usage |
|-------|-------------------|-------|
| space-xs | space-4 | Micro adjustments (icon padding) |
| space-sm | space-8 | Small gaps between related items |
| space-md | space-16 | Standard padding inside cards and lists |
| space-lg | space-24 | Default gutters on tablet; large separation on mobile |
| space-xl | space-32 | Desktop gutters; section margins |
| space-2xl | space-40 | Separation between major content blocks |
| space-3xl | space-64 | Landing pages, hero sections |

Spacing should be combined thoughtfully: for example, apply space-md vertical padding inside a card, with space-sm between items in a list. Use space-lg or larger to separate unrelated sections and to create breathing room for premium experience.

## Layout & Grid

### Principles

**Responsive grid:** Use a mobile‑first, column‑based grid that adapts across breakpoints. The grid is composed of columns, gutters and margins; column widths are percentage‑based to allow fluid layouts.

**Column counts:** At 360 dp (mobile), use 4 columns; at 600 dp (tablet), use 8 columns; at desktop widths (≥960 px), use 12 columns; on large monitors, consider 16 columns for greater flexibility.

**Gutters and margins:** Gutters (spaces between columns) increase with screen size: 16 dp on mobile, 24 dp on tablet, and 32 px on desktop. Larger gutters signal separation; smaller gutters denote related content. Avoid gutters as wide as the columns themselves.

**Containers:** Center content within a max-width container. USWDS recommends a default max width of 1024 px for content, but this can expand at larger breakpoints.

**Auto‑layout columns:** Use auto‑layout for equal‑width columns when the exact span is unknown. The grid system should support fractional columns, allowing flexible layouts within the overarching 12‑ or 16‑column structure.

### Primitive grid tokens

| Token | Value | Description |
|-------|-------|-------------|
| breakpoint-xs | 320 px | Extra‑small screens (phones) |
| breakpoint-sm | 480 px | Small phones |
| breakpoint-md | 600 px | Phablets/tablets |
| breakpoint-lg | 960 px | Laptops/desktops |
| breakpoint-xl | 1312 px | Large desktops |
| columns-xs | 4 | Column count at xs breakpoints |
| columns-sm | 4 | Column count at small phones |
| columns-md | 8 | Column count at 600 dp |
| columns-lg | 12 | Column count at ≥960 px |
| columns-xl | 16 | Column count at large desktops |
| gutter-xs | 16 px | Gutters and margins on mobile |
| gutter-md | 24 px | Gutters on tablets |
| gutter-lg | 32 px | Gutters on desktops |
| container-max-width | 1024 px | Default max width for content |

### Semantic layout tokens

| Token | Primitive mapping | Usage |
|-------|-------------------|-------|
| grid-xs | 4 columns, gutter-xs, breakpoint-xs | Mobile layouts and small components |
| grid-md | 8 columns, gutter-md, breakpoint-md | Tablets, medium screens |
| grid-lg | 12 columns, gutter-lg, breakpoint-lg | Desktop content |
| grid-xl | 16 columns, gutter-lg, breakpoint-xl | Large desktop or widescreen layouts |
| container-narrow | 40 rem (≈640 px) | Text-heavy pages (45–90 char line length) |
| container-default | 64 rem (≈1024 px) | Standard content pages |
| container-wide | 80 rem (≈1280 px) | Data‑dense dashboards |

Use semantic grid tokens to quickly select an appropriate layout: for example, grid-xs with container-narrow for mobile articles or grid-lg with container-default for standard desktop pages. Ensure text columns respect the recommended line length to maintain readability.

## Corner Radius (Shape)

### Principles

**Premium softness:** Rounded corners soften interfaces and, when used generously, convey a sense of quality and approachability. Ilwon Design System favours larger corner radii for cards, modals and key components.

**Scale from small to large:** Adopt a consistent scale derived from Material Design's shape tokens: 0 dp, 4 dp, 8 dp, 12 dp, 16 dp, 20 dp, 28 dp, 32 dp, and 48 dp. These values map to our 8 px base grid and allow progressive increases in curvature.

**Functional differentiation:** Use smaller radii for interactive controls (e.g., chips, badges) and larger radii for containers (e.g., cards, sheets) to visually communicate hierarchy.

### Primitive corner radius tokens

| Token | Value | Description |
|-------|-------|-------------|
| radius-none | 0 px | Sharp corners |
| radius-xs | 4 px | Subtle rounding for small components |
| radius-sm | 8 px | Buttons, input fields |
| radius-md | 12 px | Cards, dropdowns |
| radius-lg | 16 px | Modals, panels |
| radius-xl | 24 px | Feature cards, callouts |
| radius-2xl | 32 px | Sheets, drawers |
| radius-3xl | 48 px | Full‑width banners or pill‑shaped elements |

### Semantic corner radius tokens

| Token | Primitive mapping | Usage |
|-------|-------------------|-------|
| corner-button | radius-sm | Standard buttons and inputs |
| corner-card | radius-md | Cards, tiles |
| corner-modal | radius-lg | Dialog boxes and modals |
| corner-pill | radius-3xl | Badges, tags, call‑to‑action chips |

## Shadows (Elevation)

### Principles

**Indicate elevation:** Shadows communicate the relative distance between a component and its background. Higher surfaces cast larger, softer shadows, while lower surfaces cast smaller, crisper shadows.

**Consistency:** Use a limited set of shadow levels to establish clear visual hierarchy.

**Subtlety and accessibility:** Shadows should be subtle and not the sole indicator of interactivity. Pair shadows with other cues like color or borders.

### Primitive shadow tokens

| Token | Box‑shadow value | Description |
|-------|------------------|-------------|
| shadow-none | none | Flat surfaces; no elevation |
| shadow-xs | 0 1px 4px 0 rgba(0, 0, 0, 0.1) | Subtle separation for small elements such as input fields |
| shadow-sm | 0 4px 8px 0 rgba(0, 0, 0, 0.1) | Low elevation for cards and buttons |
| shadow-md | 0 8px 16px 0 rgba(0, 0, 0, 0.1) | Medium elevation for modals and floating panels |
| shadow-lg | 0 12px 24px 0 rgba(0, 0, 0, 0.1) | High elevation for dialogs and sheets |
| shadow-xl | 0 16px 32px 0 rgba(0, 0, 0, 0.1) | Maximum elevation, used sparingly for pop‑overs |

### Semantic shadow tokens

| Token | Primitive mapping | Usage |
|-------|-------------------|-------|
| elevation-flat | shadow-none | Base surfaces like pages or flat cards |
| elevation-raised | shadow-sm | Raised buttons, small cards, chips |
| elevation-overlay | shadow-md | Menus, dropdowns, floating action buttons |
| elevation-modal | shadow-lg | Dialogs, sheets, and larger overlays |
| elevation-popover | shadow-xl | Pop‑overs, tooltips requiring strong separation |

## Borders

### Principles

**Define boundaries:** Borders delineate sections, separate content and signal interactivity. Use them sparingly to maintain a clean aesthetic.

**Widths:** A 1 px border is the default; it provides subtle definition with minimal visual weight. A 2 px border is reserved for selected or focus states. Thicker borders (4 px) should be used only for high‑emphasis callouts or special interactions.

**Styles:** Solid borders are standard. Dashed or dotted borders may be used in special contexts (e.g., drag‑and‑drop targets).

**Contrast:** Pair border widths with appropriate colours to ensure clear visibility.

### Primitive border tokens

| Token | Value | Description |
|-------|-------|-------------|
| border-width-0 | 0 px | No border |
| border-width-1 | 1 px | Default border thickness |
| border-width-2 | 2 px | Selected and focus states |
| border-width-4 | 4 px | High emphasis callouts |
| border-style-solid | solid | Standard border style |
| border-style-dashed | dashed | Secondary style for editable or drag‑and‑drop areas |
| border-style-dotted | dotted | Rarely used style for placeholders |

### Semantic border tokens

| Token | Primitive mapping | Usage |
|-------|-------------------|-------|
| border-default | border-width-1, border-style-solid, border-default (colour) | Standard outlines for components |
| border-selected | border-width-2, border-style-solid, color-accent | Indicates selected or active states |
| border-focus | border-width-2, border-style-solid, color-accent | Focus ring for keyboard navigation |
| border-emphasis | border-width-4, border-style-solid, color-accent | High emphasis callouts or alerts |
| border-dashed | border-width-2, border-style-dashed, color-gray-400 | Drag‑and‑drop or editable zones |

## Motion

### Principles

**Purposeful motion:** Only animate to convey functional meaning, such as feedback, spatial relationships, or state changes. Avoid motion purely for decoration.

**Subtle and consistent:** Keep animations subtle and avoid rapid or large movements. Use consistent durations and easing curves to build predictable interactions.

**User control and accessibility:** Provide ways to pause or stop animations longer than 500 ms and respect the user's prefers-reduced-motion setting.

**Duration guidance:** Micro‑interactions: 100–200 ms; hover/pressed/selected states: 150–200 ms; modals: 250 ms; page transitions: 300–500 ms.

### Primitive motion tokens

| Token | Duration (ms) | Easing | Description |
|-------|---------------|--------|-------------|
| motion-fast | 100 ms | ease-in-out | Immediate feedback for button presses or toggles |
| motion-medium | 150 ms | ease-out | Hover, focus and selected state transitions |
| motion-modal | 250 ms | cubic-bezier(0.4, 0.0, 0.2, 1) | Modals or overlays scaling and fading in |
| motion-navigation | 350 ms | cubic-bezier(0.4, 0.0, 0.2, 1) | Page transitions such as slides or fades |
| motion-loading | 300 ms | ease-in-out | Loading indicators and skeleton screens |
| motion-spinner | 1000 ms | linear | Continuous rotation for spinners |

### Semantic motion tokens

| Token | Primitive mapping | Usage |
|-------|-------------------|-------|
| motion-feedback | motion-fast | Button tap feedback, toggle animations |
| motion-hover | motion-medium | Hover effects on interactive elements |
| motion-focus | motion-medium | Focus ring fade or scale animations |
| motion-modal-enter | motion-modal | Opening modals and sheets |
| motion-modal-exit | motion-modal | Closing modals and sheets |
| motion-page-transition | motion-navigation | Transition between pages or views |
| motion-loading-indicator | motion-spinner | Continuous loading indicators |

## Sizing

### Principles

**Touch target sizes:** Interactive elements should be large enough to prevent accidental touches. Aim for a minimum target size of 44×44 px with at least 8 px of spacing between targets.

**Icon sizes:** Standard icons are 24 px but should be placed within larger touch targets (e.g., 48 px square) for comfort.

**Consistent scale:** Use increments of 4 px or 8 px to size icons, avatars, and controls, aligning with the spacing system.

### Primitive sizing tokens

| Token | Value | Description |
|-------|-------|-------------|
| size-4 | 4 px | Extra small details (thin dividers) |
| size-8 | 8 px | Icon padding and small icons |
| size-16 | 16 px | Small icons or spacing within components |
| size-24 | 24 px | Standard icon size |
| size-32 | 32 px | Larger icons or small avatars |
| size-40 | 40 px | Default control height; medium avatars |
| size-44 | 44 px | Minimum tap target size |
| size-48 | 48 px | Preferred touch target for icons and buttons |
| size-56 | 56 px | Large avatars or action buttons |
| size-64 | 64 px | Extra large avatars or hero icons |

### Semantic sizing tokens

| Token | Primitive mapping | Usage |
|-------|-------------------|-------|
| icon-small | size-16 | Icons inside dense lists or labels |
| icon-default | size-24 | Icons in toolbars and standard buttons |
| icon-large | size-32 | Prominent icons or decorative imagery |
| avatar-small | size-32 | User avatars in compact lists |
| avatar-medium | size-40 | Default avatar size |
| avatar-large | size-56 | Profile pictures and hero avatars |
| tap-target-minimum | size-44 | Minimum interactive area for buttons and controls |
| tap-target-default | size-48 | Comfortable interactive area for primary actions |
| control-height-default | size-40 | Standard height for buttons and input fields |

## Conclusion

Ilwon Design System provides a unified design foundation that balances minimalism with a premium feel. By anchoring colour, typography, spacing, layout, shape, shadows, motion and sizing to a consistent 8 px base and carefully mapping primitive values to semantic tokens, designers and engineers can build cohesive and scalable interfaces. To integrate this system into code, export the tokens as design‑token files (e.g., JSON or CSS custom properties) with a consistent prefix such as --ilwon-, so developers can consume --ilwon-space-md or --ilwon-color-accent directly. With generous white space, a neutral palette punctuated by an orange accent, a rational type scale, responsive grid and soft corner radii, the Ilwon Design System establishes a calm, polished and premium user experience.
