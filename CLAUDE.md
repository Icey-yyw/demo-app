# Atria Ad Platform — Claude Code Rules

## Project Overview
Advertising backend system with AI-powered ad analysis and creative generation.
**Tech stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · App Router

---

## Project Structure

```
src/
  app/
    (auth)/login/       # Login page
    dashboard/          # Main dashboard
    campaigns/          # Campaign management
    materials/          # Creative/material management
    analytics/          # AI ad analysis
  components/
    ui/                 # Base UI components (matching Figma design system)
    layout/             # Layout components (Sidebar, Header, etc.)
  lib/
    utils.ts            # Utility functions
```

---

## Design System Rules (CRITICAL)

### Figma Design System
- **File:** Atria_design-system
- **File Key:** `p6rlmxGsgvNnuthT1WmHrk`
- **Components:** Button, Icon, Checkbox, Form, Input, Select, Switch, Upload, Popover, Segmented, Tabs, Tooltip, Modal

### Figma Page Node IDs
| Component   | Node ID     |
|-------------|-------------|
| Button      | 368:430     |
| Icon        | 323:0       |
| Checkbox    | 388:11036   |
| Form        | 516:42298   |
| Textarea    | 389:12330   |
| Select      | 396:11543   |
| Switch      | 396:12305   |
| Upload      | 396:13801   |
| Popover     | 408:12073   |
| Tabs        | 411:17      |
| Tooltip     | 413:12782   |
| Modal       | 421:14565   |

### Required Figma Implementation Flow
1. Run `get_design_context` for the target node to get structured design data
2. Run `get_screenshot` for visual reference
3. If response is too large, use `get_metadata` first to get the node map, then re-fetch
4. Implement using project conventions (CSS variables + Tailwind), NOT raw Tailwind colors
5. Validate against the Figma screenshot for 1:1 visual parity

---

## Styling Rules (IMPORTANT)

### Token Usage
- **NEVER hardcode colors** — always use CSS variables from `src/app/globals.css`
- **NEVER hardcode spacing** — use CSS variables or Tailwind spacing scale
- **NEVER hardcode font sizes** — use CSS variables

### Primary colors
```css
var(--color-primary)          /* #FF6B2B — orange, main CTA */
var(--color-primary-hover)    /* #FF8044 — hover state */
var(--color-primary-active)   /* #E5561D — pressed state */
var(--color-primary-light)    /* #FFF2EC — light background */
var(--color-danger)           /* #FF4D4F — destructive actions */
var(--color-border)           /* #D9D9D9 — default borders */
var(--color-border-focus)     /* #FF6B2B — focused input border */
var(--color-bg-page)          /* #F5F5F5 — page background */
var(--color-bg-container)     /* #FFFFFF — card/panel background */
var(--color-text-primary)     /* #262626 — main text */
var(--color-text-secondary)   /* #595959 — secondary text */
var(--color-text-tertiary)    /* #8C8C8C — placeholder/hint */
var(--color-text-disabled)    /* #BFBFBF — disabled text */
```

### Component Sizing
```css
/* Heights */
var(--height-sm)    /* 24px — small */
var(--height-base)  /* 32px — default */
var(--height-lg)    /* 40px — large */

/* Border radius */
var(--radius-sm)    /* 4px */
var(--radius-base)  /* 6px — most inputs/buttons */
var(--radius-md)    /* 8px */
var(--radius-full)  /* 9999px — round/pill */
```

---

## Component Conventions

### File Location
- Base UI components → `src/components/ui/ComponentName.tsx`
- Layout components → `src/components/layout/ComponentName.tsx`
- Page components → `src/app/[route]/page.tsx`

### Naming
- Components: PascalCase (`Button.tsx`, `InputField.tsx`)
- Exports: named exports preferred
- Props: suffix with `Props` interface (`ButtonProps`)

### Button Variants (from Figma)
```tsx
type ButtonVariant = 'primary' | 'default' | 'dashed' | 'text' | 'link'
type ButtonSize = 'large' | 'default' | 'small'
type ButtonShape = 'default' | 'round'
// Props: variant, size, shape, danger, ghost, disabled, loading
```

### Input States (from Figma)
- Default: border `var(--color-border)`, bg white
- Hover: border `var(--color-primary-hover)`
- Focused: border `var(--color-border-focus)`, box-shadow with primary color
- Disabled: bg `var(--color-fill-disabled)`, text `var(--color-text-disabled)`
- Error: border `var(--color-danger)`

### Checkbox/Switch Active Color
- Active: `var(--color-primary)` — orange
- Indeterminate: `var(--color-primary)` with square icon

### Modal Buttons
- Confirm button: primary variant (orange)
- Cancel button: default variant (outlined)

---

## Asset Handling
- IMPORTANT: Use localhost sources from Figma MCP server directly when provided
- IMPORTANT: Do NOT install new icon packages — use icons from the Figma payload
- Static assets → `public/assets/`
- Icons as SVG components when not from Figma

---

## Code Quality
- All components must have TypeScript props interface
- Use `cn()` utility from `src/lib/utils.ts` for conditional class merging
- No inline styles — use CSS variables via `style` prop only when Tailwind can't do it
- Accessibility: interactive elements must have `aria-label` or visible text

---

## Running the Project
```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run lint     # Lint
```
