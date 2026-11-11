# THEME-SPEC.md — Theme Architecture

**Status:** Specification (Phase 03). Implementation in Phase 04.

## 1. Model

One source of truth. Light is the default (`:root`). Dark is a semantic
remap under `[data-ph-theme="dark"], .dark`. Primitives never change per
mode; only semantic roles do (surface, text, border, brand, status, alert,
trust, focus ring).

```text
packages/themes/src/tokens/*.css     ← single source (D-017)
  → themes/default/light.css         ← re-export shim (light IS root)
  → themes/default/dark.css          ← semantic remap only

@pilipinas/themes/index.css          ← plain CSS consumers
@pilipinas/themes/tokens.css         ← tokens without Tailwind bindings
@pilipinas/themes/theme.css          ← Tailwind v4 @theme bindings
```

## 2. Theme Selection

- Attribute: `data-ph-theme="light|dark|system"` on `<html>` (React consumers
  via `PhThemeProvider`, wrapping next-themes, `attribute="data-ph-theme"`,
  `enableSystem`).
- `.dark` class remains supported (fumadocs/next-themes compatibility) — the
  two are written together by the site's bridge today; Phase 04 evaluates
  whether the site can consume `data-ph-theme` directly and deletes the
  MutationObserver if so.
- JS-free consumers work: pure CSS `:root`/`[data-ph-theme]` + optional
  `color-scheme` declaration per block. No flash-of-wrong-theme for CSS-only
  consumers; React consumers get next-themes' pre-hydration script.

## 3. Dark Semantic Remap (normative)

| Role                                             | Light                | Dark                                      |
| ------------------------------------------------ | -------------------- | ----------------------------------------- |
| Surface base/subtle/muted/overlay                | neutral-0/50/100/200 | neutral-950/900/800/700                   |
| Text primary/secondary/tertiary/disabled/inverse | 900/600/400/300/0    | 50/400/500/700/900                        |
| Border subtle/default/strong                     | 100/200/400          | 800/700/500                               |
| Brand default/hover/muted/text                   | 600/700/50/700       | **300/200/900/200**                       |
| Status (12 tokens)                               | per TOKEN-SPEC       | primitives, `color-mix` muted overlays    |
| Alert (8)                                        | per TOKEN-SPEC       | per TOKEN-SPEC; contrast ≥ 4.5:1 verified |
| Trust (4)                                        | 700/700/600/400      | 300/300/300/500                           |
| Focus ring                                       | blue-600             | blue-300                                  |

Anything not listed is inherited (primitives, radii, spacing, type).
Sector/cultural variants are extension points only — none ship until one is
fixed, tested, and documented (current `agriculture` is broken: references
nonexistent `--ph-green-600`; Phase 04 fixes or deletes it).

## 4. Authoring and Overriding

- Consumers override semantic roles on `[data-ph-theme="…"]` (or `:root`)
  after importing tokens — specificity stays predictable because overrides
  target variables, not rules.
- Overriding primitives is allowed but discouraged; primitives are the
  shared scale others can read.
- A consumer who needs a third mode defines it as a new `data-ph-theme` value
  remapping semantic roles — never by editing the package.

## 5. Contrast and Color-Scheme Declaration

Packages ship `color-scheme: light` in `:root` and `color-scheme: dark` in
the dark selector block. `color-scheme` on `<html>` for form controls,
scrollbars, and UA rendering — accessibility, not decoration.

## 6. Verification

Extend `tokens.test.ts` (Phase 04): every dark remap resolves to a defined
primitive; brand roles differ meaningfully between modes but keep contrast
ratios in both; `themes/default/light.css` exports the root contract
unchanged; no token defined only in dark; `verify-package.mjs` includes the
regenerated `theme.css` in its clean-consumer assertions.

## 7. Migration Notes (from current state)

- Dark `.dark` and `[data-ph-theme="dark"]` stay dual-selector during
  transition; docs recommend `data-ph-theme`.
- The site's `ThemeSync` MutationObserver is a compatibility bridge with a
  removal criterion (site consumes `data-ph-theme` natively). Track in
  IMPLEMENTATION-LOG when removed.
- Sector themes stay out of the published contract until Phase 04+.
