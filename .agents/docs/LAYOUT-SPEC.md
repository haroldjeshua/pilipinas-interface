# LAYOUT-SPEC.md — Spacing and Layout

**Status:** Specification (Phase 03). Implementation validates in Phase 04/05.

## 1. Spacing Scale (★)

`--ph-space-*`: 0 / 1(0.25rem) / 2(0.5) / 3(0.75) / 4(1) / 5(1.25) / 6(1.5) /
8(2) / 10(2.5) / 12(3) / 16(4) / 20(5) / 24(6rem). Use 4px increments; skip
odd half-steps. In-component rhythm: 2(0.5rem) micro / 4(1rem) field rhythm /
6–8(1.5–2rem) section rhythm / 16+(4rem+) page rhythm.

## 2. Breakpoints (D-021)

Adopt Tailwind v4 defaults — no custom breakpoint regime:

| Name | Width   | Intent                                                      |
| ---- | ------- | ----------------------------------------------------------- |
| sm   | ≥640px  | large phones / landscape; single → two column where natural |
| md   | ≥768px  | tablets; docs sidebar appears                               |
| lg   | ≥1024px | laptops; full docs IA, two-column patterns                  |
| xl   | ≥1280px | desktops; content max-width binds                           |

Design content mobile-first; enhance, never shrink. Low-end Android class
devices are the baseline; test at 320/360/414px.

## 3. Containers and Widths

- Prose/reading: max 70ch (`--fd-layout-width: 1480px` shell documented
  separately for the site chrome — not a component contract).
- Docs content: ideal 66–72ch; sidebar 240–280px; TOC ≤200px.
- Forms: max 560px single column; multi-step flows identical to forms.
- Data tables: full container width with horizontal scroll under `md`;
  never reflow into unreadable stacked cards without a documented pattern.

## 4. Grid

No bespoke grid. 12-column conceptual grid on `lg+`, 4-column on `md`,
single column on `sm`- and below, expressed through flex/grid utilities and
the spacing scale. Components do not hardcode column counts.

## 5. Density

- Default density is `comfortable` (44px touch targets, 12–16px field
  padding). `compact` (36–40px, 8–12px) only for data-dense internal tools,
  and never below 40px touch targets.

## 6. Mobile Behavior (normative)

- Sidebar → overlay with focus trap; TOC collapses to a disclosure; code
  blocks scroll horizontally; tables scroll in place; no horizontal page
  scroll ever.
- Fixed bottom bars reserved for primary mobile actions only; safe-area
  insets respected.

## 7. Alignment

Baseline-align text-adjacent controls; optical, not mathematical, alignment
for icon+label pairs (icons visually centered against cap height). Do not
center-align long prose.
