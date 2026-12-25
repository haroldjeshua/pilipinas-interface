# OP PH — Design rules

Actionable rules for implementing OP PH pages. Pair with `SYSTEM.md` for
context and constraints. If a rule here conflicts with a foundation token,
the foundation wins and the conflict gets written down, not worked around.

## Color

| Token | Value | Role |
|---|---|---|
| Archive ground | `#EDEDE7` | Scene stage ground for the register |
| Paper | `#FAFAF8` | Document sheet, article ground |
| Tile field | `#E1E1D9` | Archive tile field behind the sheet |
| Ink | `#151515` | Display, titles, body |
| Graphite | `#6B6B6B` | Metadata, secondary lines |
| Line | `#E2E2DE` | Hairlines, borders, outlines |
| Oxide | `#8C2F2F` | Issued states and active rules only |

One light stage in both appearances. No dark palette is invented. Oxide never
decorates. Status is a dot plus a word, never color alone. `--ph-*` national
scales stay reference-only and never enter components. Caption meta uses
`#4E4E47` or darker on the archive ground (contrast floor AA at their sizes).

## Type

| Role | Face | Use |
|---|---|---|
| Display | Redaction 400 | Headlines, document titles. One italic line per headline |
| Reading | Cormorant Garamond 500, 17px/1.6 | Long-form body in article and document scenes |
| Mono | Paper Mono, tabular | Numbers, dates, references, provenance labels |
| Controls | Allo | Buttons, filters, tile captions |

Faces come from the Document set in `fonts.ts`. `font-synthesis` stays off in
`.op-ph-type`. Redaction never carries body text. Cormorant at reading sizes
needs the 17px floor above. Measure holds at 68ch.

## Composition

- Front door: one short reading line, then the numbered index (The office,
  Announcements, Issuances). No carousel, no hero image.
- Register: archive tiles, not cards. Gray field, centered document sheet
  (paper, oxide rule, mono mark, hairline bars), caption below outside any
  box. Caption is title, signed-date meta, source line. Three lines maximum.
- Article: serif display title, dek, body at 68ch, right rail with source and
  related links. Rail collapses below the body on narrow screens.
- Document: type, number, signed date, issuing office, summary labeled as
  summary, PDF and entry links together. Top rule in oxide.
- Buttons stay quiet outlined pills. One filled ink action per scene at most.

## Motion

Amendment 2026-12-23 (owner direction): the interface now targets Apple-HIG-style
motion, so fluid, interruptible spring motion is in scope for **interactive
controls** (buttons, menus, disclosures, sheets). Document and paper surfaces stay
still. The rules below remain the floor.

- Press: `scale(0.97)`, 160ms `cubic-bezier(0.23, 1, 0.32, 1)`, transform only.
- Hover: background-color 150ms ease, gated behind `(hover: hover)`. No lift.
- Enter: opacity 0 + `translateY(8px)`, 300ms ease-out, stagger 50ms.
  Never `scale(0)`.
- Dialogs: from `scale(0.97)`, center origin, under 300ms.
- Reduced motion: opacity and color remain. Movement and press scale drop.
- Keyboard-initiated actions get no animation.

## Interaction contracts

- Filters are real buttons with `aria-pressed`. The grid narrows and an
  `aria-live` region announces the count.
- Tiles are links to the real source. Focus ring uses `--focus-ring` (oxide
  in this scope). Press feedback must never be the only state signal.
- Dialogs keep the shared contract: focus trap, Esc closes, labelled by title.

## Responsive

- Tiles: three columns desktop, one column phone. Caption stays under tile.
- Article rail stacks under body. Front-door index stacks. Nothing shrinks
  below legibility to preserve a desktop arrangement.

## Do not

- Use the presidential seal, wordmark, or campaign marks.
- Invent document numbers, dates, offices, or summaries presented as text.
- Add paper texture, stock imagery, gradients, or a second accent color.
- Turn an official document into a dashboard metric card.
