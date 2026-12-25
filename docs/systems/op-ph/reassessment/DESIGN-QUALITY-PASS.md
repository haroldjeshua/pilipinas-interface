# Design quality pass

Phase 04 companion · 2026-12-23

Skills invoked: `design-against-the-average`, `slop-audit`,
`layout-composition`, `better-typography`, `better-colors`, `unslop`.
This pass critiques the current OP PH direction and implementation. It applies
documentation-level fixes now. Code fixes wait for Phase 06, after design
approval.

No em dashes in this document, by the `unslop` rule. Existing documents were not
mass-rewritten, because a cosmetic diff across 17 files would bury the real
findings.

## 1. Color, measured

WCAG contrast ratios computed from the actual OP hex values.

| Pair | Ratio | Verdict |
|---|---|---|
| Ink `#151515` on archive `#EDEDE7` | 15.54 | Pass AAA |
| Ink on paper `#FAFAF8` | 17.47 | Pass AAA |
| Graphite `#6B6B6B` on archive | 4.53 | AA normal text, barely |
| Graphite on paper | 5.10 | Pass AA |
| Caption meta `#4E4E47` on archive | 7.13 | Pass AAA |
| Oxide `#8C2F2F` on archive | 6.97 | Pass AA, large margin |
| Oxide on paper | 7.84 | Pass AAA |
| Paper on ink | 17.47 | Pass AAA |
| White on oxide | 8.19 | Pass AAA |
| Ink on tile field `#E1E1D9` | 13.89 | Pass AAA |
| **Graphite on tile field** | **4.05** | **Fail AA normal text** |
| **Line `#E2E2DE` on paper (control outline)** | **1.24** | **Fail 3:1 non-text** |
| **Input border `#CFCFC4` on paper** | **1.50** | **Fail 3:1 non-text** |
| Line on archive (decorative divider) | 1.11 | Acceptable as decoration |

What this means:

- Text colors are sound. Graphite must never carry text on the tile field, and
  should not drop below 14 px on archive.
- The **resting outline of outlined buttons, filter pills and inputs is too
  faint** to satisfy WCAG 1.4.11 non-text contrast. The focus ring (oxide) is
  fine. The boundary at rest is not.
- Candidate interactive boundary: `#80807A` (3.80 on paper, 3.38 on archive).
  Keep `#E2E2DE` for dividers and decorative hairlines. This is a proposal for
  approval, not applied code.

## 2. Typography

| Before | After (proposed) |
|---|---|
| `text-[11px]` mono labels used 28 times across the app | 12 px minimum for labels that carry meaning; 11 px only for non-essential meta |
| Uppercase + `tracking-[0.14em]` on every section label | Sentence case for section names; uppercase only for real codes (PR no., MC, AO) |
| `text-6xl leading-none` on the front-door h1 | `text-6xl` with leading around 1.05, or a defined display step |
| Reading 17 px Cormorant at 1.6 | Test 18 to 19 px at the same 68 ch measure; Cormorant's x-height is small |
| Headings without wrapping control | `text-wrap: balance` on headings, `pretty` on deks |
| `underline-offset-4` | Font-derived underline metrics (`from-font`) |
| No antialiasing on the root | `antialiased` once on the app root |
| Input size follows the size ladder | Verify at least 16 px on mobile to avoid iOS zoom |

The measure (68 ch) and tabular numerals are already correct.

## 3. Layout composition

| Location | Finding | Fix |
|---|---|---|
| Front-door index row | Number, text and button share `items-baseline`; the button squeezes the text on narrow screens | Stack below 640 px; align the button to the start |
| `OpShell` header | Four nav links plus the wordmark in one row, with no mobile menu | Collapse to a sheet below 640 px |
| Page widths | `max-w-3xl` on front door, institution, announcements, document; `max-w-5xl` on issuances, procurement, mandate | One rule per template: reading 768, register 1024, documented |
| Institution index | `sm:grid-cols-3` removes the row separators without replacing the grouping | Keep a gap or a border per item |
| Procurement rows | 11 px host pushed right on every row | Wrap on narrow widths; 12 px floor |
| Register tiles | 3 columns at 180 px tile height | Fine; keep caption outside the box |
| Article template | 220 px rail at `md` | Keep; stack below 768 px |

## 4. Design against the average

**Preserve**
- The three jobs (institution, communication, documents).
- Provenance rules and honest source handoff.
- The numbered front-door index, because it is the actual reading order.

**Question**
- Is warm paper plus serif plus one muted accent the "tasteful government redesign"
  costume of this moment? If the name were removed, would this read as OP PH or as
  any archive-styled civic project?
- Do the 01/02/03 numbers earn their place outside the front door? On section
  pages they risk becoming eyebrow chrome.
- Are the docs-side dossier and the standalone app both claiming to be "the
  experience"? One should be the study, the other the product.

**Improve**
- Make **provenance the signature**, not the palette. The recognizable element
  should be the document metadata strip (type, number, series, signed date,
  office, source) repeated across register and detail.
- Use one pill role per page.
- One width rule per template.

**Explore**
- A "record line" that appears on every document surface. If it is consistent
  enough, it becomes the OP PH mark without a seal or a wordmark.

## 5. Slop audit

| Location | Tell | Evidence | Fix | Severity |
|---|---|---|---|---|
| `apps/site/app/globals.css` | Duplication that must stay in sync | Two `:root` and two `.dark` token blocks | Deduplicate or generate | High |
| `apps/site` + `apps/op-ph` registers | Duplication that must stay in sync | Two register implementations with different styling stacks | Extract a shared registry item or add a drift test | High |
| App pages and `op-ph-entry.tsx` | Eyebrow chrome | 11 px uppercase mono label above nearly every heading | Section label only where it names a real category; 12 px floor | Medium |
| `apps/op-ph/app/issuances/page.tsx` | Competing pill systems | Type chips and filter buttons are both rounded-full | One pill role; type index as text or tabs | Medium |
| `apps/op-ph/app/procurement/page.tsx` | Type-scale sprawl | 11 px host on every row | 12 px or drop the host | Medium |
| Page shells | Layout inconsistency | `max-w-3xl` vs `max-w-5xl` with no documented rule | One width rule per template | Medium |
| `apps/site/app/globals.css` + app CSS | Duplication | OP type rules exist in both files | Name one source of truth | Medium |
| `op-ph-entry.tsx` scenes | Emphasis inflation | Caption, rule, footer meta, badge and italic headline in one scene | One emphasis per scene | Low |
| `apps/op-ph/app/page.tsx` | Display leading | `text-6xl leading-none` | Leading near 1.05 | Low |
| Front-door status badge | Honest status, not fake telemetry | "In progress" + "Five scenes, no live data" | Keep | Kept |
| Numbered index | Numbering chrome? | Numbers are the index and are referenced in the Study | Keep, do not extend elsewhere | Kept |

## 6. Unslop

Applied to this document: no em dashes, plain words, one idea per sentence.

Not applied globally: the repo's documentation voice uses em dashes throughout.
Rewriting 17 files for punctuation would be a large cosmetic diff with no change
in meaning. If you want that pass, it should be its own commit.

## 7. Applied now vs deferred

**Applied now (documentation only)**
- This pass record.
- Composition constraints appended to `PAGE-TEMPLATE-PLAN.md`.
- Anti-average rules appended to `EXPERIENCE-DIRECTION.md`.
- Contrast finding appended to `FOUNDATION-GAP-ANALYSIS.md`.

**Deferred to Phase 06 (needs approved designs)**
- `--op-line-strong` for interactive boundaries.
- Micro-label size and case.
- Display leading.
- Reading size test.
- Mobile header sheet.
- Width consolidation.
- Register de-duplication.

## 8. Re-audit

Close a finding only when the evidence is gone. The deferred rows stay open in
this table until Phase 06 verifies them in the browser at 1440, 768 and 390 px,
with both keyboard and pointer.
