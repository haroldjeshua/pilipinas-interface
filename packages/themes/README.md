# @pilipinas/themes

Pre-release design-token foundation for Filipino builders. It provides CSS
custom properties, light and dark semantic roles, Tailwind v4 bindings, and an
optional React theme provider.

## Current status

The package is not published to npm. Do not use `pnpm add @pilipinas/themes`
until a release exists.

From the repository root, verify the packed artifact with:

```bash
pnpm install
pnpm test:package
```

The verification script builds a tarball, installs it in a clean temporary
project, and checks the public JavaScript, declaration, and CSS entry points.

## Intended usage

### 1. Import the CSS

```css
/* All tokens + dark mode support */
@import "@pilipinas/themes/index.css";
```

Or with Tailwind v4:

```css
@import "@pilipinas/themes/theme.css";
@import "tailwindcss";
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

`PhThemeProvider` is optional. Plain CSS consumers only need a CSS entry point.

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

**Alert** (generic interface urgency): `advisory` → `watch` → `warning` → `danger`

These alert roles are not official PAGASA or government warning levels.

**Trust** (civic verification): `official`, `verified`, `pending`, `unverified`

## Dark Mode

Token overrides are scoped to `[data-ph-theme="dark"]`. The `<PhThemeProvider>`
handles toggling via `next-themes`. Only semantic tokens are overridden;
primitives stay the same across modes.

## Tailwind v4

Import `theme.css` and Tailwind to make the token bindings available as utility
classes:

```css
@import "@pilipinas/themes/theme.css";
@import "tailwindcss";
```

Then use:

```html
<div class="bg-surface-base text-text-primary border-border-default rounded-md"></div>
```

## What this is not

- Not a component library
- Not a color generator or theme marketplace
- Not a shadcn/ui re-skin
- Not a bundle of sector or cultural themes
- Not a published package yet
