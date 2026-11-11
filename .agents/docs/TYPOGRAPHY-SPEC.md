# TYPOGRAPHY-SPEC.md — Typography System

**Status:** Specification (Phase 03). Implementation validates in Phase 04.

## 1. Font Strategy

Three families, all OFL/open, all optional (system fallbacks always defined):

| Role              | Family                                       | Used for                                   | Source                                                                        |
| ----------------- | -------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------- |
| Workhorse         | **Inter** (variable; wght 400/500/600/700)   | body, labels, UI, most headings            | Google Fonts / self-hostable (Phase 04 evaluates self-hosting vs `next/font`) |
| Display/Editorial | **Newsreader** (variable opsz; wght 500/600) | docs prose headings, hero serif, editorial | Google Fonts                                                                  |
| Code              | **IBM Plex Mono** (400/500)                  | code, technical labels                     | Google Fonts                                                                  |

Rationale: Inter is neutral and screen-tuned for bilingual Filipino/English;
Newsreader adds warm editorial character for prose without becoming a brand
costume; Plex Mono keeps code legible and unfashionable in the right way.
Deliberately avoided: fashionable display faces, and any single family doing
all jobs. Adding a fourth family requires a documented decision.

Consumers who cannot ship webfonts get `system-ui, -apple-system, sans-serif`
as a functional (not identical) fallback; the type scale and leading carry
over, the identity does not.

## 2. Scale (★ shipped, reaffirmed)

| Token            | Size     | Line height                  | Usage               |
| ---------------- | -------- | ---------------------------- | ------------------- |
| `--ph-text-xs`   | 0.75rem  | tight 1.25→snug for captions | captions, metadata  |
| `--ph-text-sm`   | 0.875rem | snug                         | labels, dense UI    |
| `--ph-text-base` | 1rem     | normal 1.6                   | body                |
| `--ph-text-lg`   | 1.125rem | normal→relaxed               | lead paragraph      |
| `--ph-text-xl`   | 1.25rem  | snug                         | small heading       |
| `--ph-text-2xl`  | 1.5rem   | snug                         | section heading     |
| `--ph-text-3xl`  | 1.875rem | tight                        | page heading (docs) |
| `--ph-text-4xl`  | 2.25rem  | tight                        | hero display        |

Letter-spacing: `0` body; `-0.025em` Newsreader headings (large sizes only);
`+0.06em` uppercase mono labels. No tracked small text; no justified
Filipino body copy (rag is friendlier to longer compounds).

## 3. Hierarchy Rules

- One display size per viewport (4xl); never stack 4xl over 3xl in one block.
- Headings set in Newsreader (docs) or Inter semibold (product UI).
- Body never below 1rem at default zoom; captions never below 0.75rem.
- Code at 0.875–0.9375em relative to surrounding text; ligatures off.

## 4. Multilingual Considerations (normative)

- Filipino and English mixed in the same UI is the default case, not a
  translation pipeline. `lang` attributes mark language switches at element
  level (e.g. `<span lang="fil">…</span>`).
- Filipino average word length is longer than English; never compress
  leading below 1.5 for multi-line prose; `overflow-wrap: break-word` for
  long compounds; test at 200% zoom.
- Diacritics and Baybayin experiments (see `experiments/kudlit-compositing`)
  render only when the chosen face contains them; do not fake glyphs.
- Font loading: `font-display: swap`; preload only Inter and the used
  Newsreader weights at most; zero layout shift from fallback metric
  mismatch is a Phase 04 performance gate.

## 5. Responsive Typography

Scale is fixed rem-based (respects user zoom). Display sizes clamp:
`--ph-text-4xl` renders at 2.25rem ≥ lg, 1.875rem below lg, 1.5rem below
sm — implemented as responsive utility bindings in `theme.css`, not as fluid
`clamp()` magic with unreadable extremes.

## 6. Implementation Contract

CSS-variable consumers: `--ph-font-family`, `--ph-text-*`, `--ph-leading-*`,
`--ph-font-weight-*`, `--ph-tracking-*` (Phase 04 adds `tracking-tight` and
`tracking-caps`). Tailwind v4: bindings under `--font-sans`, `--text-*`
(Tailwind v4 namespace — see TOKEN-SPEC §5). React: no typography runtime;
styling via variables.

## 7. Verification (Phase 04)

- Rendered specimens (both modes) on the docs site for every style pair.
- Zoom 100→200→400% usability pass on docs pages and Pattern demos.
- Fallback-metric CLS measurable and ≈ 0 in Lighthouse CI (or documented
  manual audit).
- research/03 Evidence Status resolved before publishing bilingual-rhythm
  claims as fact.
