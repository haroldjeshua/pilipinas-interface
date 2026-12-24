# Existing foundations

Phase 00 · what PH-INT already provides · 2026-12-23

Authoritative source: `apps/site/app/globals.css` (tokens, themes, type),
`apps/site/lib/preferences.ts` (user preferences), `apps/site/lib/springs.ts`
(motion), `apps/site/lib/icon-context.tsx` + `icons-keyline.tsx` (icons).
This document summarizes; it does not replace them.

## 1. Token architecture

| Layer | Tokens | Notes |
|---|---|---|
| Semantic UI roles | `--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring` | Mapped into Tailwind via `@theme inline` |
| Interaction | `--hover`, `--active`, `--selected`, `--tint`, `--tint-hover` | Separate from status color |
| Focus | `--focus-ring` | Follows the active accent; must keep a 3:1 floor |
| Surfaces | `--surface-0` … `--surface-8` | Neutral ramp, light and dark values differ |
| Elevation | `--shadow-1` … `--shadow-8` | Light: layered drop shadows. Dark: inset highlights + rings + drops |
| Status | `--info`, `--success`, `--warning`, `--destructive` | Semantic, not decorative |
| Depth | `--z-sticky` 30, `--z-overlay` 40, `--z-modal` 50, `--z-popover` 60, `--z-tooltip` 70 | Fixed stack |

## 2. Type ladder

`--fs-*` / `--lh-*` pairs, each with a compact variant:

| Role | Default | Compact |
|---|---|---|
| Display | 28 / 34 | 24 / 30 |
| Title | 16 / 22 | 15 / 20 |
| Subtitle | 14 / 20 | 13 / 18 |
| Body | 13 / 20 | 12 / 18 |
| Caption | 12 / 16 | 11 / 14 |
| Micro | 11 / 14 | 10 / 12 |

The ladder is exposed to Tailwind as `text-display`, `text-title`, `text-subtitle`,
`text-body`, `text-caption`, `text-micro`. Text-size preference scales it through
`--text-scale`.

## 3. Type sets and faces

`data-type-set` remaps four family tokens (`--font-sans`, `--font-display`,
`--font-serif`, `--font-mono`):

- **Editorial** (default): Timeless Sans / Timeless Serif / Helix Mono.
- **Interface**: Inter / Inter Display / Newsreader / JetBrains Mono.
- **Geist**: Geist / Geist Serif / Geist Mono.
- **Document**: Allo / Redaction / Cormorant Garamond / Paper Mono.

Fonts are loaded in `apps/site/app/layout.tsx`; OP PH owns its own copies in
`apps/op-ph/assets/fonts/` (all OFL, license files included).

## 4. Space, density, shape

- Tailwind v4 spacing scale; density preference multiplies `--spacing` and compact control sizing.
- `--radius` (0.5rem by default) plus ShapeProvider: `sharp`, `rounded`, `pill`.
- Component shape ownership: consumers pass layout classes; components own visual identity.

## 5. Motion

- Shared springs in `lib/springs.ts`; durations/easings used by components.
- Reduced-motion contracts are per component (movement drops, opacity/color remain).
- Press feedback convention: `scale(0.97)`, ~160ms strong ease-out.

## 6. Color expressions

- **National reference scales** (`--ph-cobalt|sun|crimson|ink|paper|white` plus 50–1000
  ramps): reference-only. They must not enter components.
- **PH-GOV expression** (`@pilipinas/ph-gov-theme`, registry:theme): opt-in
  `:root`/`.dark` blocks with civic status/trust/urgent pairs. Never the default skin.
- **System scopes** (`.system-theme-<slug>`): a System declares only its delta.
  - `.system-theme-op-ph`: `--system-accent #8C2F2F`, ink `#FFFFFF`, surface `#EDEDE7`,
    card `#FFFFFF`, plus stage-scoped remaps.
  - `.system-theme-pilipinas-gov`: dark card-stock skin with a gold accent.

## 7. Preferences

`lib/preferences.ts` persists one object: appearance (light/dark/system),
density (compact/default/spacious), shape (sharp/rounded/pill), accent
(neutral/kahel/cobalt/crimson/sun), text size, direction (default/civic),
type set. `PreferencesProvider` mirrors it onto `<html>` after hydration.
There is no second theme system.

## 8. Icons

One Keyline stroke set behind `icon-context` (2px default). Registry items must never
add a second icon library or inline custom glyphs; they ask for a slot instead.

## 9. Accessibility contract

- Focus visible via `:focus-visible` with `--focus-ring`, 2px offset.
- Dialog/sheet contracts: focus trap, Esc, labelled by title.
- Live regions for filtering counts; `aria-pressed` for toggles.
- Contrast floors documented per System; status is never color alone.
- This is documented behavior, not automated verification: no axe/pa11y anywhere.

## 10. What OP PH already consumes

- The Document type set (Redaction / Cormorant / Paper Mono / Allo) in both apps.
- Semantic roles remapped onto the OP paper palette in both `globals.css` files.
- `Badge`, `Button`, `Field`, `Input` from the registry in the standalone app.
- `Scene` and `SystemTheme` in the site dossier.
- The shared focus-ring, popup, sheet and reduced-motion contracts.

## 11. Foundations assessment for this project

**Sufficient:** semantic roles, type ladder, surface/elevation scales, preferences,
System scoping, registry contracts.

**Gaps recorded elsewhere:** no automation for accessibility; no editorial
document/archive primitives beyond what OP composes locally; duplicated token blocks
inside `globals.css`; OP delta values are study values, not ratified tokens
(`INHERITANCE.md`).

No new foundation token is justified by the evidence gathered so far. Any future
addition must pass the one-sentence rule in `CONTRIBUTING.md`.
