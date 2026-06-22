# @pilipinas/themes

Design token foundation for Filipino builders. CSS Custom Properties with
light/dark mode, Tailwind v4 integration, and civic-context tokens (alert
levels, trust indicators) for Philippine digital services.

## Installation

```bash
pnpm add @pilipinas/themes
```

## Quick Start

### 1. Import the CSS

```css
/* All tokens + dark mode support */
@import "@pilipinas/themes/tokens.css";
```

Or with Tailwind v4:

```css
@import "tailwindcss";
@import "@pilipinas/themes/theme.css";
```

### 2. Add the provider

```tsx
import { PhThemeProvider } from "@pilipinas/themes";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <PhThemeProvider>{children}</PhThemeProvider>
      </body>
    </html>
  );
}
```

### 3. Use the tokens

```css
.card {
  background: var(--ph-surface-base);
  color: var(--ph-text-primary);
  border: 1px solid var(--ph-border-default);
}
```

```css
.alert-warning {
  background: var(--ph-alert-warning);
  color: var(--ph-alert-warning-text);
}
```

## Architecture

Three layers, strict order:

| Layer      | File                      | Purpose                                                 |
| ---------- | ------------------------- | ------------------------------------------------------- |
| Primitives | `primitives.css`          | Raw values (colors, spacing, type scale, radii, motion) |
| Semantic   | `semantic.css`            | Role-based mappings referencing primitives              |
| Mode       | `themes/default/dark.css` | Dark mode overrides of semantic tokens only             |

## Token Categories

**Surface** (4-tier): `base` → `subtle` → `muted` → `overlay`

**Text**: `primary`, `secondary`, `tertiary`, `disabled`, `inverse`

**Border**: `subtle`, `default`, `strong`

**Brand**: `default`, `hover`, `muted`, `text`

**Status**: `success`, `warning`, `error`, `info` — each with `-muted` (bg) and `-text` variants

**Alert** (PH urgency scale): `advisory` → `watch` → `warning` → `danger`

**Trust** (civic verification): `official`, `verified`, `pending`, `unverified`

## Dark Mode

Token overrides are scoped to `[data-ph-theme="dark"]`. The `<PhThemeProvider>`
handles toggling via `next-themes`. Only semantic tokens are overridden;
primitives stay the same across modes.

## Tailwind v4

After `@import "tailwindcss"`, import `theme.css` to make all tokens available
as utility classes:

```css
@import "tailwindcss";
@import "@pilipinas/themes/theme.css";
```

Then use:

```html
<div class="bg-surface-base text-text-primary border-border-default rounded-md"></div>
```

## What This Is Not

- Not a component library
- Not a color generator or theme marketplace
- Not a shadcn/ui re-skin
- The theme playground/explorer is separate — this package is the foundation
