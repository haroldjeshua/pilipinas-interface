# Experience direction

Phase 04 · 2026-12-23 · proposal for approval.

## 1. The idea

**The Office as a public record you can read.**

Not a portal, not a dashboard, not a campaign site. A calm reading room where
the institution is explained first, current communication is dated and
attributed, and every official document stays connected to the paper it came
from.

Three jobs, three places:

1. **Understand the office** — institution.
2. **Follow what it says now** — announcements.
3. **Find the document** — issuances and procurement.

This is the same premise the existing OP PH study already holds; Phase 01–03
evidence supports it (IA-1, IA-2, UX-1, UX-2).

## 2. Principles

1. **Institution first.** The front door answers "what is this office" before
   it lists notices.
2. **Provenance travels.** Type, number, series, signed date, issuing office,
   source and PDF stay together. Summaries are labelled summaries.
3. **Quiet chrome.** The page does not perform. One type hierarchy, one accent,
   hairlines instead of shadows, no carousel.
4. **One reading path.** Each page has one primary job and one next step.
5. **Nothing invented.** No document numbers, dates, offices, seals or official
   text generated for realism.
6. **The archive is evidence, not a card wall.** Documents are objects with
   captions, not dashboard metrics.
7. **Familiar controls, formal voice.** Buttons, filters, tables and dialogs
   behave like the rest of PH-INT; only the expression is institutional.

## 3. What makes it distinct from a generic government site

- No procurement carousel, no slogan collage, no seal wall as the first screen.
- The front door is a short reading line and a numbered index, in the manner of
  a printed annual report, not a hero banner.
- Documents are presented as documents: metadata block, top rule, labelled
  summary, PDF and source together.
- The archive register uses tiles with captions outside the box; no card chrome.
- One accent (oxide) that marks issued states and active rules only.
- A strict separation between what is modelled locally and what is linked to
  its authority.

## 4. Voice and content

- Formal but plain English. Short declarative sentences.
- Institutional copy is attributed, never impersonated.
- Filipino: the original site is English-dominant with a Filipino FOI one-pager.
  The prototype stays English; a bilingual strategy is a future decision, not a
  silent omission. Never machine-translate official text.
- Empty states say what is missing and where the real source is.
- No marketing superlatives, no "empowering", no "seamless".

## 5. Visual stance (approved study direction, restated)

- Ground: archive `#EDEDE7`, paper `#FAFAF8`, tile `#E1E1D9`.
- Ink `#151515`, graphite `#6B6B6B`, line `#E2E2DE`, oxide `#8C2F2F` only.
- Faces (four-face direction, 2026-12-23): Redaction for display headings
  (one italic line), Cormorant Garamond for reading (68 ch measure), Inter for
  interface and controls, Paper Mono for codes, numbers and references. This
  supersedes the earlier Allo-controls note; Allo is not available in the Paper
  file.
- Geometry: 0 radius on scenes/dividers, 2 px controls, 999 px filter pills.
- Elevation: none. Motion: press and hover only, reduced-motion honoured.
- One light stage in both appearances; no invented dark palette.

These are study values, not ratified agency tokens (`INHERITANCE.md`).

## 6. Composition rules

- **Front door:** reading line → numbered index (The office, Announcements,
  Issuances) → current item → utilities. No image hero.
- **Section index:** page header → short purpose → grouped list of destinations
  with source markers.
- **Register:** header → filters → tile/row list → count → pagination/empty.
- **Article:** display title → dek → body at measure → source rail.
- **Document:** oxide top rule → metadata → title → labelled summary → actions →
  back to register.
- One filled action per scene at most; everything else outlined or quiet.

## 7. Motion

Almost none. Press `scale(0.97)` 160 ms; hover background 150 ms gated to
`(hover: hover)`; no entrance choreography on document pages; reduced motion
drops movement, keeps color and opacity.

## 8. Non-goals

- Official branding, seal, wordmark or campaign identity.
- Live data, submissions, authentication or a CMS.
- A full-text mirror of the Gazette.
- Reproducing every OP route.
- A dashboard of metrics.
- New global foundation tokens (see `FOUNDATION-GAP-ANALYSIS.md`).

## 9. Success test

A stranger lands on the front door and can answer, in under a minute:

1. What office is this?
2. Where do I read what it currently says?
3. Where do I find one document and its original?

And a reviewer can trace every claim on the page to a source link or a stored
capture.

## 10. Traceability

| Direction | Evidence |
|---|---|
| Institution before notices | IA-1, UX-1, UX-2; D-HOME-01 |
| Separate registers | IA-2, IA-4, UX-7; D-PROC-01 |
| Provenance on documents | IA-10, UX-9; D-GAZETTE-02 |
| Quiet paper stage | Existing approved study direction; INHERITANCE.md |
| PDF shelves become structured lists | UX-11; D-CAREERS-01 |
| No carousel | UX-1, P13; D-HOME-01 |
| One nav, no hover-only parents | IA-3, UX-4; I-NAV-01 |

## 11. Anti-average rules (quality pass, 2026-12-23)

Full record: `DESIGN-QUALITY-PASS.md`.

- **Provenance is the signature, not the palette.** The recognizable OP PH
  element is the document metadata line (type, number, series, signed date,
  office, source), repeated across register and detail. Paper, serif and oxide
  alone would be a costume any civic archive could wear.
- **Numbers only where they index.** 01/02/03 belongs to the front-door reading
  order. Section pages do not get numbered eyebrows.
- **One pill role per page.** Filters are pills; issuance types are not.
- **One width rule per template.** Reading 768 px, register 1024 px.
- **Text floors:** 12 px minimum for meaningful labels, 14 px for graphite on
  archive, no text on the tile field.
- **Control boundaries need 3:1.** Decorative hairlines may stay faint; the
  resting outline of an interactive control may not.
