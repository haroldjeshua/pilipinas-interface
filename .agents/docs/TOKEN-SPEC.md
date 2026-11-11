# TOKEN-SPEC.md — Token Architecture

**Status:** Specification (Phase 03). Implementation in Phase 04. Values marked
★ exist in `packages/themes` today (pre-release) and are reaffirmed here;
values marked ◆ are new and land in Phase 04.

## 1. Layers

```text
Primitive tokens  --ph-<family>-<step>        raw values, no meaning
Semantic tokens   --ph-<role>-<variant>       meaning, themes remap these
Component tokens  --ph-<component>-<part>     scoped, rare, reference semantic
```

Rules:

1. Applications and components reference semantic tokens. Only the theme CSS
   may reference primitives (to define semantic tokens).
2. Component tokens are created only for values not expressible as semantic
   roles. Currently: none. Anticipate `--ph-address-*` later; do not
   speculate.
3. Exactly one source of truth per token. **Decision D-017:** the shipped
   monolith set (`tokens/primitives.css`, `tokens/semantic.css`,
   `themes/default/dark.css`) is retained as the single source. The
   divergent dead modular layer (`tokens/primitive/*.css`,
   `tokens/semantic/*.css`) is deprecated and will be deleted in Phase 04
   (its better ideas are absorbed below). Nothing imports the modular set.

## 2. Primitive Tokens ★

### 2.1 Neutrals (`--ph-neutral-*`) ★

12 steps, hue 90 (achromatic warm): `0, 50, 100, 200, 300, 400, 500, 600,
700, 800, 900, 950`. Light surfaces lean on `0/50/100/200`; dark surfaces
remap to `950/900/800/700`.

### 2.2 Brand — Bughaw (`--ph-blue-*`) ★

10 steps (`50–900`), anchored at `--ph-blue-500: oklch(0.376 0.183 263)`
(PH flag reference). Interactive accents use `600/700`; `50/100` are
muted accent backgrounds.

### 2.3 Feedback

- **Pula / error (`--ph-red-*`)** ★ — steps `50,100,300,500,600,700,900`.
- **Ginto / warning (`--ph-gold-*`)** ★ — steps `50,100,300,500,600,700`.
- **Success (`--ph-green-*`)** ★ — steps `50,100,300,500,700,900`.
  Phase 04 adds `600` only if a real usage needs it; do not fill the gap
  speculatively.
- **Info (`--ph-blue-*`)** — info reuses the brand ramp.

### 2.4 Legacy base colors (deprecated)

`--ph-success`, `--ph-warning`, `--ph-error`, `--ph-info`, `--ph-yellow-500`
remain as aliases until Phase 04 removal. New code must not use them.

### 2.5 Spacing (`--ph-space-*`) ★

4px base; steps `0,1,2,3,4,5,6,8,10,12,16,20,24` (values in rem, 4–96px).

### 2.6 Type (`--ph-text-*`, `--ph-leading-*`, `--ph-font-weight-*`) ★

Sizes: `xs .75 / sm .875 / base 1 / lg 1.125 / xl 1.25 / 2xl 1.5 / 3xl
1.875 / 4xl 2.25rem` — 1.25 major-third scale.
Leading: `tight 1.25 / snug 1.375 / normal 1.6 / relaxed 1.75` ★. The
"calibrated for Filipino/English bilingual reading" annotation is retained
as intent; Phase 04 pairs these with a verified reading study (research
03's Evidence Status caveats apply) before any claim is published as fact.
Weights: `regular 400 / medium 500 / semibold 600 / bold 700` ★.
Family: `--ph-font-family: "Inter", system-ui, -apple-system, sans-serif` ★.

Legacy aliases `--ph-font-size-*` / `--ph-line-height-*` deprecated; removed
in Phase 04.

### 2.7 Radii (`--ph-radius-*`) ★

`none 0 / sm 4px / md 8px / lg 12px / xl 16px / full 9999px` ★.

### 2.8 Motion (`--ph-duration-*`, `--ph-easing-*`) ★ + ◆ merged

Durations ★: `fast 150ms / base 200ms / slow 300ms`.
Easings ★: `default cubic-bezier(0.4,0,0.2,1) / enter cubic-bezier(0,0,0.2,1) /
exit cubic-bezier(0.4,0,1,1)` ★.
Adopted from the deprecated modular set (◆, applies in Phase 04):
`ease-out cubic-bezier(0.23,1,0.32,1)` and `ease-in-out cubic-bezier(0.77,0,0.175,1)`
as `--ph-easing-out` / `--ph-easing-in-out`, plus `instant 0ms` and
`slower 500ms` for completeness. Existing `default/enter/exit` are retained.

### 2.9 Elevation (`--ph-shadow-*`) ◆

New, restrained (Interfere-inspired subtlety):

- `--ph-shadow-sm: 0 1px 2px oklch(0 0 0 / 0.06), 0 1px 1px oklch(0 0 0 / 0.04)`
- `--ph-shadow-md: 0 2px 4px oklch(0 0 0 / 0.08), 0 1px 2px oklch(0 0 0 / 0.05)`
- `--ph-shadow-lg: 0 8px 16px oklch(0 0 0 / 0.10), 0 2px 4px oklch(0 0 0 / 0.06)`

Shadows separate, never decorate. Most separation is tonal (surfaces), not
shadowed.

### 2.10 Focus ring (`--ph-focus-*`) ◆

- `--ph-focus-ring: var(--ph-blue-600)` (dark: `var(--ph-blue-300)`)
- `--ph-focus-ring-width: 2px`; offset 2px; never removed, always visible.

## 3. Semantic Tokens ★ + ◆

### 3.1 Surface (4-tier) ★

`base / subtle / muted / overlay`. Light: `--ph-neutral-0/50/100/200`.
Dark: `--ph-neutral-950/900/800/700`. Legacy surface aliases
(`page/card/modal/elevated/page-alt/tooltip`) deprecated → Phase 04 removal.

### 3.2 Text ★

`primary (neutral-900) / secondary (600) / tertiary (400) / disabled (300) /
inverse (0)`. Dark: `primary 50 / secondary 400 / tertiary 500 / disabled
700 / inverse 900`.

### 3.3 Border ★

`subtle (100) / default (200) / strong (400)`; dark: `subtle 800 / default
700 / strong 500`. Legacy `hover/focus/disabled` aliases deprecated.

### 3.4 Brand ◆ (dark-mode remap — fixes audit defect)

- Light: `default blue-600 / hover blue-700 / muted blue-50 / text blue-700`.
- Dark: `default blue-300 / hover blue-200 / muted blue-900 / text blue-200`.
  (Currently the package never remaps brand in dark mode; that was an
  implementation gap, not a design intent.)

### 3.5 Status ★

`success|warning|error|info` × `base / muted / text` (12 tokens) ★.
Dark resolves against the same primitives with `color-mix(... / 20%)` muted
overlays; base hues lightened for ≥4.5:1 on dark surfaces.

### 3.6 Alert (interface urgency — not official PAGASA/government signals) ★

`advisory / watch / warning / danger` × (`base / text`) = 8 tokens ★.
Light: `advisory gold-300/gold-700 / watch gold-500/gold-700 / warning
red-500/red-700 / danger red-700/neutral-0`. Dark: advisory `gold-300`/
`gold-100`; text ≥ 4.5:1 verified in Phase 04. Always paired with visible
label text — never color-only.

### 3.7 Trust (civic verification) ★

`official blue-700 / verified green-700 / pending gold-600 / unverified
neutral-400` ★. Dark: `official blue-300 / verified green-300 / pending
gold-300 / unverified neutral-500`. Always paired with a visible badge or
label.

### 3.8 Legacy urgency aliases

`--ph-urgent-low|medium|high|critical[-bg]` deprecated → alert roles; removed
in Phase 04.

## 4. Naming Conventions

- Lowercase, hyphenated, `--ph-` prefix; primitives end in steps, semantics in
  role-variants (`--ph-surface-muted`, `--ph-alert-watch-text`).
- No abbreviations; no numeric scales on semantic tokens; no `--color-*`
  inside the package (that namespace belongs to Tailwind bindings, generated).
- TypeScript contract in `packages/themes/src/types.ts` mirrors CSS 1:1; tests
  assert reference integrity (existing `tokens.test.ts` pattern is retained and
  extended to dark-mode brand remap).

## 5. Tailwind v4 Binding (`theme.css`) ★ ◆

Phase 04 regenerates `theme.css`: expose every semantic role as `--color-*`
(brand, neutral-0/950, border-subtle/strong, alert, trust, focus-ring
included — currently missing), use Tailwind v4's `--text-*` font-size
namespace (not `--font-size-*`), expose `--font-sans`, and keep
`--spacing-*`, `--radius-*` (already correct). `theme.css` imports
`index.css` and `@theme` bindings only — no values, just references.

## 6. Verification (Phase 04 gates)

- `tokens.test.ts` extended: every semantic token resolves; every dark remap
  resolves; brand roles remap in both modes; no dangling legacy references
  after removal.
- Contrast matrix test for text/border/status/alert/trust pairs in both
  modes.
- `pnpm test:package` (packed tarball in clean temp project) must pass with
  the regenerated `theme.css`.

## 7. Explicitly Out of Scope (Phase 03)

Elevation values final calibration, sector themes, icon tokens, per-component
token contracts. Component tokens land only with the first component that
needs one (Phase 04/05).
