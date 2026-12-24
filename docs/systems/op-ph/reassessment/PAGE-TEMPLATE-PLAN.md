# Page template plan

Phase 04 · 2026-12-23 · one template per distinct page shape.
Status key: **Built** = exists in `apps/op-ph`; **Proposed** = new;
**Link-out** = index to an official source.

## Template summary

| ID | Template | Route | Status | Priority |
|---|---|---|---|---|
| T1 | Front door | `/` | Built (v0) | P0 |
| T2 | Institution index | `/institution` | Built | P0 |
| T3 | Institutional article | `/institution/[slug]` | Built as `/announcements/mandate-and-functions` | P0 |
| T4 | Announcements register | `/announcements` | Built | P1 |
| T5 | Announcement / article detail | `/announcements/[slug]` | Partially built | P1 |
| T6 | Issuance register | `/issuances` | Built | P0 |
| T7 | Issuance document detail | `/issuances/[slug]` | Built (`mc-141`) | P0 |
| T8 | Procurement register | `/procurement` | Built | P1 |
| T9 | Resources shelf | `/resources` | Proposed | P1 |
| T10 | Directory | `/institution/officials` | Proposed | P2 |
| T11 | Search | `/search` | Proposed | P1 |
| T12 | Utility and error pages | `/careers`, `/contact`, `/accessibility`, 404 | Proposed | P2 |

P0 templates already exist in some form; the plan is to finish them, not restart.

---

## T1 · Front door

- **Purpose:** say what the office is, and give three ways in.
- **Data:** three institution index entries, latest issuance, latest announcement, status note.
- **Sections:** reading line → numbered index (The office / Announcements / Issuances) → current item → secondary services (procurement, FOI, careers, contact) → provenance note.
- **Components:** page header (C3), institutional index (C12), provenance note (C9), badge.
- **States:** default; no-current-item; sample-data labelled.
- **Responsive:** index stacks; utilities wrap; no carousel.
- **Accessibility:** one h1; nav landmark for the index; ordered list.
- **Depends on:** foundations (layout, type), existing app.
- **Done test:** a stranger answers "what is this office" and picks a path.

## T2 · Institution index

- **Purpose:** the full institutional shelf in one page.
- **Data:** `InstitutionPage[]` (8), each with disposition modelled/link-out/pdf.
- **Sections:** page header → short purpose → numbered index with source markers → privacy/charter group.
- **Components:** page header, institutional index, external-link marking.
- **States:** link-out vs modelled vs PDF.
- **Responsive:** 3 columns → 1.
- **Accessibility:** distinguish external and PDF in text.
- **Depends on:** content model, provenance.

## T3 · Institutional article

- **Purpose:** long-form institutional prose with a source and a date.
- **Data:** one `InstitutionPage` with body or a labelled summary.
- **Sections:** header (title, dek) → body at measure → source/updated rail → related institution links.
- **Components:** page header, source rail (P10), provenance note.
- **States:** modelled summary, official link-out, PDF.
- **Responsive:** rail stacks.
- **Accessibility:** one h1, h2/h3 in order, no lettered fake headings.
- **Depends on:** reading type scale (gap F1/F3).

## T4 · Announcements register

- **Purpose:** current communication, newest first.
- **Data:** `Announcement[]`.
- **Sections:** header → type filter → dated list → empty state.
- **Components:** notice entry (C4), filter bar (C6), empty state.
- **States:** all types, filtered, empty, sample.
- **Responsive:** single column.
- **Accessibility:** live count, real dates, no colour-only type.
- **Depends on:** C4/C6.

## T5 · Announcement / article detail

- **Purpose:** read one statement or article with its source.
- **Data:** one `Announcement`, optional related issuance.
- **Sections:** header → body → source rail → related.
- **Components:** page header, source rail, document metadata when related.
- **States:** with/without related issuance, sample.
- **Responsive:** rail under body.
- **Accessibility:** article landmark, heading order, link context.

## T6 · Issuance register

- **Purpose:** browse the document register by type.
- **Data:** `Issuance[]`, type index.
- **Sections:** header → type chips → register (tiles or rows) → filter count → archive note → empty state.
- **Components:** archive tile (C5) or notice entry, filter bar, provenance note.
- **States:** all, type selected, year selected, empty.
- **Responsive:** tiles 3 → 1.
- **Accessibility:** pressed chips, live count, tile caption carries facts.
- **Depends on:** C5/C6.

## T7 · Issuance document detail

- **Purpose:** one document with full provenance.
- **Data:** one `Issuance`.
- **Sections:** oxide rule → metadata block → title → labelled summary → actions (Gazette, PDF, all circulars) → back to register.
- **Components:** document metadata (C7), action row (C8), provenance note (C9).
- **States:** modelled, summary-only, PDF available/missing.
- **Responsive:** single column.
- **Accessibility:** `dl` metadata, descriptive link text, file type.
- **Depends on:** C7/C8/C9.

## T8 · Procurement register

- **Purpose:** map the notice stream by lifecycle stage.
- **Data:** `ProcurementNotice[]` grouped by stage/category.
- **Sections:** header → purpose → four stage groups → category rows (label, source host) → source note.
- **Components:** notice entry, external-link marking.
- **States:** stage expanded/collapsed; link-out only.
- **Responsive:** rows stack meta.
- **Accessibility:** no duplicate category links; external destination named.
- **Depends on:** routes.csv consolidation.

## T9 · Resources shelf

- **Purpose:** FOI, forms, transparency and charter in one honest shelf.
- **Data:** `ResourceDocument[]` grouped.
- **Sections:** header → group headings (FOI, Forms, Transparency, Charter) → item rows (title, format, date, size, source) → FOI portal handoff.
- **Components:** document shelf (C11), provenance note.
- **States:** each group; missing metadata shown as absent, not guessed.
- **Responsive:** rows stack.
- **Accessibility:** format in text; external links announced.
- **Depends on:** C11.

## T10 · Directory

- **Purpose:** officials and offices, dated and searchable.
- **Data:** `Person[]` with `asOf`.
- **Sections:** header → as-of date → office groups → filter → table.
- **Components:** directory table (C10), filter bar.
- **States:** all, filtered, empty search.
- **Responsive:** stacked rows on phone.
- **Accessibility:** table caption/scope, search label, live count.
- **Depends on:** C10; decision M vs L.

## T11 · Search

- **Purpose:** find any modelled record by title, number or office.
- **Data:** all entities (static index).
- **Sections:** header → labelled search field → scope note → grouped results (Institution, Issuances, Announcements, Procurement, Resources) → no-results state with official sources.
- **Components:** input/field, empty state, result rows.
- **States:** initial, typing, results, none, cleared.
- **Responsive:** full-width field; results single column.
- **Accessibility:** labelled field, live result count, clear button with a name.
- **Depends on:** content model; client-side only in v1.

## T12 · Utility and error pages

- **Contact:** address block, trunk line, hours if published, service links.
- **Careers:** vacancy rows with position, posted date, PDF.
- **Accessibility:** statement of what was tested and what was not; contact path.
- **404:** what happened, why, two ways back.
- **Shared:** page header, single column, footer utilities.
- **Priority:** P2.

---

## Coverage against the original site

| Original page type | Template |
|---|---|
| Home / procurement feed | T1 + T8 |
| About OP prose | T2 + T3 |
| Officials directory | T10 |
| Procurement listings | T8 |
| Gazette document | T7 |
| Gazette archive | T6 |
| FOI / resources | T9 |
| Careers / contact | T12 |
| Search | T11 |

## Scope of the first implementation pass

After approval, implement in this order:

1. **T7 document detail** (provenance core) and **T6 register** on the existing `mc-141` + register.
2. **T1 front door** refinement and **T2/T3** institution split (move the mandate article under `/institution`).
3. **T11 search** over the current static records, clearly scoped.
4. **T9 resources shelf** link-out.
5. **T4/T5** announcements, **T8** procurement consolidation.
6. **T10 directory**, **T12** utilities.

Each step: run, inspect in the browser, capture, compare, fix, then expand
(per the project brief).

## Composition constraints

Applied from the quality pass (`DESIGN-QUALITY-PASS.md`), `layout-composition`
and `better-typography`. These are rules for every template above.

- **Widths:** reading templates (T3, T5, T7) cap at 768 px; registers and
  indexes (T4, T6, T8, T9, T10) cap at 1024 px; utility pages (T12) at 768 px.
  No template picks its own width by accident.
- **Measure:** body text stays between 60 and 75 characters. 68 ch is the OP
  default. Headings use `text-wrap: balance`; deks use `pretty`.
- **Micro labels:** 12 px minimum for labels that carry meaning. Uppercase only
  for real codes (PR number, issuance type). Section names are sentence case.
- **Contrast:** graphite may carry text only on paper or archive, never on the
  tile field. Interactive boundaries need 3:1 (candidate `#80807A`); hairlines
  and dividers may stay `#E2E2DE`.
- **One pill role:** filters may be pills. Type indexes are text or tabs.
- **Stacking:** the front-door index row, procurement host line and document
  action row stack below 640 px. No horizontal squeeze.
- **Header:** below 640 px the primary nav collapses to a sheet. No hover-only
  parent is ever the only path.
- **Touch:** 44 px minimum targets on mobile; the 28 px compact control is
  desktop-density only.
- **Table:** the directory gets a caption, scoped headers, a sticky header at
  long lengths, and stacked rows on phone.
- **Inputs:** at least 16 px text on mobile to avoid iOS zoom.
- **Motion:** press and hover only. Reduced motion keeps color and opacity.
