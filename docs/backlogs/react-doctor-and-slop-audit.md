# React Doctor and slop audit, 1 December 2026

## What ran

- `npx react-doctor@latest --verbose --scope full` in `apps/site`: **84 errors, 282 warnings**.
  Share: https://react.doctor/share?p=site&s=0&e=84&w=282&f=93
- `npx react-doctor@latest --verbose --scope changed` after the fixes: **85/100**, no issues in
  15 changed files. Share: https://react.doctor/share?p=site&s=85
- `npx react-doctor@latest design --verbose`: focused UI diagnostics.
- Slop audit: interface and codebase branches, plus design-against-the-average, unslop,
  better-ui and better-typography lenses.

Million.js (github.com/aidenybai/million) is the React optimizing compiler, not an audit
skill. The installed skill is `millionco/react-doctor` from the same author's org, which
is a diagnostics tool. Its findings are advisory here; every fix still goes through
`tsc`, `eslint`, `check:drift`, `vitest` and `next build`.

## Applied fixes

### Structure

| Before | After |
| --- | --- |
| Hero and shell authored in `app/systems/[slug]/page.tsx` for each entry | `app/systems/[slug]/(entry)/layout.tsx` owns `SystemEntryHero` and the shell; the page holds only content |
| Foundations and Study each rebuilt the shell inline | `foundations/layout.tsx` and `study/layout.tsx` own their shells and right rails |
| `"Color"` rendered as `Color · Pilipinas Interface` | `Color · PhilSys · Pilipinas Interface`; same pattern for all nested System pages |

### Foundations

| Before | After |
| --- | --- |
| One interactive lab and a flat token list | Added `FoundationShowcase` with grouped swatches, real component samples, contrast pairs, spacing bars, radius/elevation/motion/icon examples |
| `luminance` and `contrastRatio` private to `foundation-lab.tsx` | `lib/color-contrast.ts` shared by the lab and the new showcase |
| `key={i}` on foundation notes | Stable string keys |
| Brochure lines such as "sacred moments" and "does not beg for attention" | Plain statements that name the rule, via unslop |

### Interface details

| Before | After |
| --- | --- |
| `py-px` title pill, `p-2.5` window body, `px-1.5` search row, 8px status text in `faux-windows.tsx` | `py-0.5`, `p-3`, `px-2`, 9px text with `px-2 py-1.5` |

## Slop audit: interface

| Location | Tell | Evidence | Fix | Status |
| --- | --- | --- | --- | --- |
| `(entry)/layout.tsx` | Duplication that must stay in sync | Three entries each declared their own hero card | One `SystemEntryHero` owned by the route layout | Fixed |
| `foundations/[name]/page.tsx` | Explainer padding | Pages showed a lab and a token list with no usage context | Showcase adds one real example per foundation | Fixed |
| `faux-windows.tsx:30,35,43,141` | Cramped padding | React Doctor `no-cramped-container-padding` | Padding raised, status text to 9px | Fixed |
| `ph-address-input/page.tsx:23` | Full-bleed overflow risk | React Doctor `no-full-viewport-width` | Keep: user asked for a full-width 75vh hero; logged as an intentional exception | Deferred |
| `entry-system-nav.tsx`, `systems-sidebar.tsx` | Caps as texture | React Doctor `no-uppercase-tracked-navigation-label` | Keep: section titles, not prose; site-wide convention | Deferred |

## Slop audit: codebase

| Location | Tell | Evidence | Fix | Status |
| --- | --- | --- | --- | --- |
| `foundation-lab.tsx` | Duplication that must stay in sync | Contrast math defined privately; showcase needed the same rule | Extracted to `lib/color-contrast.ts` | Fixed |
| `app/systems/[slug]/page.tsx` | Shotgun surgery | Hero, shell, TOC and content changed together | Nested layouts split the reasons to change | Fixed |
| `findings across components/ui/*` | Pre-existing warnings | 84 errors and 282 warnings, mostly registry internals and docs anchors | Do not touch in this pass; registry changes need drift and smoke-install gates | Deferred |
| `use-lazy-motion` in system nav/labs | Performance advisory | React Doctor flags direct `motion/react` imports | Deferred; existing spring contracts and motion tests depend on current imports | Deferred |

## Still open

- React Doctor is not installed as a project dependency. This pass used `npx` only; no `doctor` script or dev dependency was added.
- The 84 errors are pre-existing and concentrated in registry components. Fixing them belongs to a registry pass with smoke-install, not a Systems pass.
- No CI enforcement was added. Findings stay advisory, like `@shadcn/lint`.
