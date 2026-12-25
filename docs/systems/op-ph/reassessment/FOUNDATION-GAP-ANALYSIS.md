# Foundation gap analysis

Phase 03 · 2026-12-23 · OP PH needs vs the shared Foundations
(`apps/site/app/globals.css`, `lib/preferences.ts`, `lib/springs.ts`,
`lib/icon-context.tsx`, and the documented contracts).

## Verdict legend

- **Covered** — the foundation supports the need; no change.
- **Extend** — a foundation capability is too narrow.
- **New token/utility** — a repeated value has no home.
- **Needs rule** — the pieces exist but their interaction is undefined.
- **Validation gap** — not a token problem; the behavior is unverified.
- **System-specific** — belongs to OP PH, never the global foundation.

## Coverage table

| Area | What exists | What OP PH needs | Verdict |
|---|---|---|---|
| Color roles | Semantic roles, surface 0–8, interaction tokens, status colors | A warm paper delta and one oxide accent | **Covered** (System scope does it) |
| National scales | `--ph-*` reference ramps | Not used by OP | **Covered** (stays reference-only) |
| Type ladder | Display 28/34 down to micro 11/14 | Editorial hero 44–60 px, article 30, document 22 | **Extend** |
| Long-form reading | Body 13/20 default; no reading role | Cormorant 17/1.6 at 68ch | **New token/utility** (measure) + System type |
| Type sets | Editorial / Interface / Geist / Document | Document set for OP identity | **Needs rule** (preference can override identity) |
| Space | Tailwind v4 scale × density | 4 px base, wide section gaps | **Covered** |
| Layout measure | No measure token | 68ch repeated in spec, site CSS, app CSS | **New token/utility** |
| Radius / shape | `--radius` + ShapeProvider (sharp/rounded/pill) | 999 px pills, 2 px controls, 0 scenes | **Needs rule** (System geometry vs user shape) |
| Elevation | Shadow 1–8, dark inset model | None (flat paper) | **Covered** (zero is a valid choice) |
| Motion | Shared springs, reduced-motion contracts | Almost none; press only | **Covered** |
| Iconography | Keyline behind `icon-context`, 2 px | Status icon + word | **Covered** |
| Accessibility | Focus ring, contrast floors, dialog/sheet contracts | Real landmarks, one h1, skip targets | **Validation gap** + template rule |
| Appearance | Light/dark/system preference | One light stage in both appearances | **Covered** (documented exception) |
| Density | Compact/default/spacious | Compact institutional controls | **Covered** |

## Findings

### F1 · The display ladder tops out below editorial needs (Extend)

`--fs-display` is 28 px / 34 px. The OP PH scenes already need 44 px (hero),
30 px (article) and 22 px (document) in `apps/site/app/globals.css`, and the
standalone app sets its front-door title at `text-6xl` (60 px) in
`apps/op-ph/app/page.tsx`. Those values are local literals, not the ladder.

*Why extend:* a government reading experience needs headline sizes above 28 px,
and today every System invents them.

*Direction:* extend the display steps (or declare an editorial scale) so Systems
stop hard-coding sizes. Do not change existing steps.

### F2 · No reading-measure token or utility (New token/utility)

`68ch` appears in `DESIGN.md`, the site's `.op-ph-type [data-op-article-body]`,
and the app's `.op-ph-type [data-op-reading]`. The same measure is re-declared
three times.

*Why add:* measure is a layout decision shared by every editorial System; a
utility (`max-w-measure`) or token removes a repeated magic number.

### F3 · Long-form reading has no foundation role (New token/utility, scoped)

The foundation body role is 13/20 (UI density). OP reading is 17/1.6 Cormorant.
That is a legitimate System expression, but the *role* ("long-form reading")
does not exist in the ladder, so each System redefines it.

*Direction:* decide whether "reading" is a foundation role or explicitly a
System-owned extension. Do not silently add a 17 px body to the global ladder.

### F4 · Type-set preference can override a System's identity (Needs rule)

OP's identity depends on the Document set (Redaction / Cormorant / Paper Mono /
Allo), but `data-type-set` is a user preference that remaps the same family
tokens globally. A visitor can switch OP to Geist and dissolve the System's
voice.

*Direction:* state the rule: does a System pin its type set inside its scope, or
does the user preference always win? Either answer is defensible; today it is
undefined.

### F5 · Shape preference can override declared System geometry (Needs rule)

OP declares 999 px pills, 2 px controls and 0 scenes. The global ShapeProvider
offers sharp/rounded/pill. Hard-coded OP radii bypass the preference, while
components that use shape context will follow it, producing a mixed result.

*Direction:* define precedence (System scope pins geometry, or preference wins
inside docs but not inside a System stage) and document it in `INHERITANCE.md`.

### F6 · Accessibility contracts exist, verification does not (Validation gap)

The foundations teach focus, landmarks, contrast and dialog behavior. The
original site has an empty logo `h1`, multiple `h1`s, no `<main>` on the
homepage, and placeholder links. PH-INT itself has no axe/pa11y pass. This is
not fixed by a token.

*Direction:* keep the contracts; add automated checks when the project's
validation phase reaches them (already recorded in `known-limitations.md`).

### F7 · No print/document presentation layer (Gap)

OP is a document culture; the Gazette page is essentially a PDF viewer. There
are no print tokens, no `@media print` contract and no document-sheet component
in the foundations. The Study lists print composition as backlog.

*Direction:* treat print as a future foundation question, not an OP-only hack.
No implementation now.

### F8 · OP palette duplication (System hygiene, not a foundation gap)

The seven OP hex values are repeated in `lib/systems/op-ph.ts`, `DESIGN.md`,
`.system-theme-op-ph` in `apps/site/app/globals.css`, and `apps/op-ph/app/globals.css`.
The foundation supports the delta; the duplication is a maintenance risk in the
System itself. One source (the profile) with derived CSS would be the direction.

### F9 · Interactive boundary contrast (System palette gap)

Measured WCAG ratios from the actual OP values:

- Line `#E2E2DE` on paper `#FAFAF8`: **1.24:1**.
- Input border `#CFCFC4` on paper: **1.50:1**.
- Focus ring oxide on paper: 7.84:1 (fine).

WCAG 1.4.11 asks for 3:1 on the visual information needed to identify a control.
The resting outlines of outlined buttons, filter pills and inputs are well below
that. Decorative hairlines are not the same job as control boundaries.

*Direction:* introduce a System-level `--op-line-strong` (candidate `#80807A`,
3.80:1 on paper, 3.38:1 on archive) for interactive outlines, keeping
`#E2E2DE` for dividers. This is a System token, not a global foundation change.
Proposed for approval; not implemented.

### F10 · The base layer is not shipped by the registry (Foundation distribution gap) — FIXED 2026-12-24

Implemented as `@pilipinas/base-css` (`registry:lib`, CSS-only, no files).
Smoke-verified in a fresh project: the `@layer base` block merges into the
consumer stylesheet alongside component keyframes, and the project
type-checks and builds. Documented on the Installation page and in SKILL.md.
The OP app keeps its manual copy until it reinstalls from the registry.

The docs site's `::selection` and global `:focus-visible` rules live in
`apps/site/app/globals.css`, not in any registry item. A consumer who installs
components correctly still gets the browser's default blue selection, as the OP
app did. The Installation page promises "keyframes and token additions", not the
base layer, so this is a product gap rather than a mistake in the OP install.

*Direction:* carry the two base rules in the consumer for now (done in
`apps/op-ph/app/globals.css`), and propose a small `base-css` registry item for
the durable fix. That item needs the one-sentence admission rule like any other.

## What must not be added to the global foundations

- Oxide `#8C2F2F` as a global accent or status color.
- The OP seal, wordmark or campaign marks.
- A dark OP palette.
- A second icon set or custom glyphs.
- An OP-specific card/elevation style.
- Any `--op-*` token in the global `:root` (keep them inside the System scope).

## Proposed extensions, in priority order

1. **Editorial display steps** (F1) — the only change with repeated evidence in
   two apps.
2. **Reading measure utility/token** (F2) — small, safe, removes triplication.
3. **Precedence rules for type set and shape** (F4, F5) — documentation first,
   no token change.
4. **Reading role decision** (F3) and **print layer** (F7) — defer; record as
   open questions.

Each would need the one-sentence justification in `CONTRIBUTING.md` before
implementation. Nothing here is implemented in this phase.

## Evidence index

D-HOME-01, D-ABOUT-02, D-ABOUT-06, D-PROC-01, D-GAZETTE-02; measured shell
(320/640/320, 610 article, 576 measure, Helvetica 16/24); `apps/site/app/globals.css`
type and System scopes; `apps/op-ph/app/globals.css`; `lib/preferences.ts`.
