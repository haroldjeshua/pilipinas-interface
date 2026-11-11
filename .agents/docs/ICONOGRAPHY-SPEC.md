# ICONOGRAPHY-SPEC.md — Icons and Visual Assets

**Status:** Specification (Phase 03). Implementation in Phase 04.

## 1. Icon Family (D-022)

**Lucide** (the set already used in this repo) — single, consistent, MIT
licensed, stroke-based. No mixing with filled/rounded/duotone families
without a documented decision in DECISIONS.md. No emoji as functional icons.

## 2. Conventions (normative)

- Stroke width: 2 (Lucide default) — never mixed weights in one view.
- Corner radius: Lucide's rounded joins; no overrides.
- Sizes: 16 (inline/body), 20 (buttons, nav), 24 (feature/empty state).
  Grid: 24px box, 2px padding, 20px optical glyph.
- Color: `currentColor` only — inherits text tokens; never brand-colored
  icons carrying non-brand meaning.
- Decorative icons: `aria-hidden="true"`. Informative icons: accessible
  name via surrounding label or `aria-label`. Status icons pair with text
  (see ACCESSIBILITY-SPEC §2).

## 3. Usage Rules

- One icon + one label beats icon-only; icon-only requires `aria-label` and
  is reserved for familiar, unambiguous actions (close, search, menu).
- Directionality: arrows mirror in RTL contexts when RTL arrives; do not
  pre-mirror for LTR-only ships.
- Empty states may use a single Lucide glyph — never stock illustration.

## 4. Illustration and Imagery

- None by default. PH-INT's character comes from type, color, and spacing.
- Product illustrations (if ever) must be original PH-context work,
  documented with source files, not generated clip-art; external art needs
  license records in `ACKNOWLEDGMENTS.md`.

## 5. Exclusions

No icon package ships before a real repeated need exists (`@pilipinas/icons`
is deferred by D-002/D-006). Lucide consumed as a dependency is the contract.
