# Pattern inventory

Phase 03 · 2026-12-23 · evidence from the OP Proper and Official Gazette
captures. Patterns are reusable compositions or interactions, not single
components. Nothing here is implemented.

## Method

A candidate becomes a **pattern** only when the evidence shows a recurring
problem solved by a composition of elements across more than one page. Single
elements are in `COMPONENT-INVENTORY.md`. Classifications use the same legend:
Existing · Extend · New primitive · New component · New pattern ·
System-specific · Needs validation.

Five patterns already ship in PH-INT: `ph-address-input`,
`government-id-input`, `bilingual-field-labels`, `multi-step-service-flow`,
`official-receipt`. None of them was exercised by the OP evidence, which is
itself a gap worth noting for future Systems work.

## Summary

| ID | Pattern | Classification | Priority |
|---|---|---|---|
| P1 | Institutional front door | New pattern | High |
| P2 | Notice register | New pattern | High |
| P3 | Issuance registry | New pattern | High |
| P4 | Document detail with provenance | New pattern | High |
| P5 | Institutional article | New pattern | High |
| P6 | Officials directory | New pattern | Medium |
| P7 | Document shelf (FOI, careers, resources) | New pattern | Medium |
| P8 | Contact and service information | New pattern | Low |
| P9 | Archive search and filtering | New pattern | High |
| P10 | Source rail and related content | New pattern | Medium |
| P11 | Cross-domain document handoff | New pattern | High |
| P12 | Institutional identity treatment | System-specific | Low |
| P13 | Homepage carousel | Do not promote (anti-pattern) | None |

---

## P1 · Institutional front door

- **Classification:** New pattern
- **Original reference:** OP homepage
- **Screenshot:** D-HOME-01/02, M-HOME-01, T-HOME-01
- **Description:** The first screen of an agency site: identity, the jobs it serves, and a short index into them.
- **Purpose:** Orient a visitor in seconds: what this office is, what you can do here, where to start.
- **Anatomy:** masthead → one-line purpose → primary index (institution / announcements / issuances) → current item → secondary services (FOI, careers, contact).
- **Variants:** institution-led (OP PH direction), service-led (FOI-heavy), register-led (procurement stream).
- **Interaction states:** nav open/closed; current-item link.
- **Responsive:** index stacks; no carousel; masthead compresses.
- **Accessibility:** a real page h1; one landmark `main`; skip link with a target; order matches visual order.
- **Foundation dependencies:** layout, type display, space, color roles.
- **Reusability rationale:** every agency System needs a front door; the OP PH direction already exists as a working hypothesis.
- **Implementation priority:** High

## P2 · Notice register

- **Classification:** New pattern
- **Original reference:** Procurement feed and category listings
- **Screenshot:** D-HOME-02, D-PROC-01
- **Description:** A filterable, paginated archive of notices with provenance per row.
- **Purpose:** Keep a high-volume stream findable instead of making it the homepage.
- **Anatomy:** register header → filters → grouped entries (month/type) → pagination → empty state.
- **Variants:** all notices, per category, per year, with search.
- **Interaction states:** filter pressed, hover, focus, empty, loading (if data later).
- **Responsive:** one column; filters wrap.
- **Accessibility:** live result count; canonical links; no duplicate routes.
- **Foundation dependencies:** C4 notice entry, C6 filter bar, `pagination`, `empty-state`.
- **Reusability rationale:** the procurement archive is the single largest content mass on the OP site and recurs in every agency.
- **Implementation priority:** High

## P3 · Issuance registry

- **Classification:** New pattern
- **Original reference:** Issuances menu → Gazette sections
- **Screenshot:** D-GAZETTE-01
- **Description:** A type index (AO, EO, Proclamation, MC, MO, RA) that leads to records, with the official source always attached.
- **Purpose:** Make the office's documentary output navigable without pretending to own the archive.
- **Anatomy:** type chips/list → explanation of each type → register of records → source handoff.
- **Variants:** local mirror with summaries (OP PH v1), link-out index, full text (only if authoritative).
- **Interaction states:** chip active, hover, focus; external link marking.
- **Responsive:** chips wrap; register stacks.
- **Accessibility:** distinguish internal records from external links; no invented metadata.
- **Foundation dependencies:** C7 metadata, C8 actions, C9 provenance.
- **Reusability rationale:** every executive agency publishes issuances; the pattern is general even when the Gazette is the source.
- **Implementation priority:** High

## P4 · Document detail with provenance

- **Classification:** New pattern
- **Original reference:** Gazette MC 141 entry; OP notice posts
- **Screenshot:** D-GAZETTE-02, D-HOME-01
- **Description:** One document page: identity block, labelled summary (if any), source and PDF actions, related material.
- **Purpose:** Let a reader verify what a document is and reach the original.
- **Anatomy:** top rule → type/number/series → signed date → issuing office → title → summary label → actions → related/source rail.
- **Variants:** HTML text, summary-only, PDF-only, external source.
- **Interaction states:** links, focus, print.
- **Responsive:** rail stacks under body.
- **Accessibility:** document language, heading order, PDF link text, `dl` metadata.
- **Foundation dependencies:** C7, C8, C9, type reading scale.
- **Reusability rationale:** the heart of any institutional site.
- **Implementation priority:** High

## P5 · Institutional article

- **Classification:** New pattern
- **Original reference:** History, Mandate, Vision pages
- **Screenshot:** D-ABOUT-01/02/03
- **Description:** Long-form institutional prose with one title, a measure, and visible source/date.
- **Purpose:** Explain the office without losing the reader.
- **Anatomy:** page header → dek → body (68ch max) → source/date → related index.
- **Variants:** mandate, history, vision, privacy, charter summary.
- **Interaction states:** anchors, in-page TOC (optional), print.
- **Responsive:** single column; measure shrinks no lower than ~45ch.
- **Accessibility:** one h1, sensible h2/h3, no lettered fake headings, contrast.
- **Foundation dependencies:** reading type scale (see gap F1/F3), space, color.
- **Reusability rationale:** every agency has mandate/history pages.
- **Implementation priority:** High

## P6 · Officials directory

- **Classification:** New pattern
- **Original reference:** OP Officials Directory
- **Screenshot:** D-ABOUT-06
- **Description:** A dated, grouped, searchable list of people and positions.
- **Purpose:** Answer "who is in charge of what".
- **Anatomy:** title + as-of date → optional office groups → table → search/filter.
- **Variants:** flat, grouped, with contact details.
- **Interaction states:** sticky header, row hover, anchors, empty search.
- **Responsive:** stacked rows on phone.
- **Accessibility:** table caption, scope, search label, result count.
- **Foundation dependencies:** `table`, C6 filter, `input`/`field`.
- **Reusability rationale:** directories are standard institutional content.
- **Implementation priority:** Medium

## P7 · Document shelf (FOI, careers, resources)

- **Classification:** New pattern
- **Original reference:** FOI dropdown and sidebar; Citizen's Charter; job vacancy postings
- **Screenshot:** D-HOME-02, D-CAREERS-01
- **Description:** A grouped list of documents with title, format, date, size and source.
- **Purpose:** Turn a PDF dump into an honest, scannable shelf.
- **Anatomy:** group label → item row (title, format, date, meta) → link.
- **Variants:** FOI shelf, vacancy postings, charter/annexes, transparency documents.
- **Interaction states:** hover/focus/visited; filter (optional).
- **Responsive:** meta under title on phone.
- **Accessibility:** format and size in text, not icon only; link names are document titles.
- **Foundation dependencies:** C11, type caption, icons.
- **Reusability rationale:** every agency publishes PDF shelves.
- **Implementation priority:** Medium

## P8 · Contact and service information

- **Classification:** New pattern
- **Original reference:** Contact Us
- **Screenshot:** D-CONTACT-01
- **Description:** Address, trunk line, office hours, and how to request documents.
- **Purpose:** Reach a human or a process.
- **Anatomy:** heading → address block → contact channels → service links → map (optional).
- **Variants:** contact page, footer block, service page.
- **Interaction states:** tel/mail links.
- **Responsive:** stacks.
- **Accessibility:** real address semantics, labelled links, no unlabeled icons.
- **Foundation dependencies:** type, space, icons.
- **Reusability rationale:** standard, low-complexity.
- **Implementation priority:** Low

## P9 · Archive search and filtering

- **Classification:** New pattern
- **Original reference:** Sidebar search; category archives
- **Screenshot:** D-HOME-02, D-PROC-01
- **Description:** Search field + filters + result count + empty state over a register.
- **Purpose:** Find one notice among thousands.
- **Anatomy:** search input → filter group → result summary → results → empty state.
- **Variants:** client-side filter (static data), server search (real data later), scoped search label.
- **Interaction states:** typing, submitting, no results, clearing, pressed filters.
- **Responsive:** full-width field; filters wrap.
- **Accessibility:** labelled input, live count, clear button with a name, no auto-submit surprises.
- **Foundation dependencies:** `input`, `field`, C6.
- **Reusability rationale:** any archive grows past browsing.
- **Implementation priority:** High (client-side scope only)

## P10 · Source rail and related content

- **Classification:** New pattern
- **Original reference:** Article rail in the OP PH study; sidebar Recent Posts on the original
- **Screenshot:** D-HOME-02, D-ABOUT-04
- **Description:** A narrow column with source, reading time, related links and document actions.
- **Purpose:** Keep provenance and context next to the content.
- **Anatomy:** source block → metadata → related list → actions.
- **Variants:** article rail, document rail, inline footer.
- **Interaction states:** links, sticky (optional).
- **Responsive:** collapses under body on narrow screens.
- **Accessibility:** complementary landmark with a label; heading order.
- **Foundation dependencies:** layout, type caption, border.
- **Reusability rationale:** editorial and document pages both need it.
- **Implementation priority:** Medium

## P11 · Cross-domain document handoff

- **Classification:** New pattern
- **Original reference:** Issuances → Official Gazette; news → PCO; FOI → foi.gov.ph
- **Screenshot:** D-GAZETTE-01/02
- **Description:** How a local page hands a reader to an authoritative external source without losing context.
- **Purpose:** Be honest about where the document lives and preserve what the reader needs.
- **Anatomy:** local summary/metadata → external link with destination and protocol → return path.
- **Variants:** mirror with summary, index-only, deep link.
- **Interaction states:** hover/focus; external-link marking; new-tab choice.
- **Responsive:** same.
- **Accessibility:** announce that a link leaves the site.
- **Foundation dependencies:** C9, C8, icons.
- **Reusability rationale:** agencies rarely host their own document archives.
- **Implementation priority:** High

## P12 · Institutional identity treatment

- **Classification:** System-specific
- **Original reference:** Masthead, seals, marks
- **Screenshot:** D-HOME-01, D-ABOUT-02
- **Description:** The OP seal/wordmark/Bagong Pilipinas composition.
- **Purpose:** Institutional identification.
- **Anatomy:** mark + wordmark + secondary mark.
- **Variants:** masthead, card, footer.
- **Interaction states:** static.
- **Responsive:** compresses.
- **Accessibility:** text alternative for identification; never the only heading.
- **Foundation dependencies:** layout, images.
- **Reusability rationale:** marks are institution-owned; do not generalize or reuse as PH-INT branding.
- **Implementation priority:** Low

## P13 · Homepage carousel

- **Classification:** Do not promote (anti-pattern observed)
- **Original reference:** "ONE NATION. MOVING FORWARD." photo collage
- **Screenshot:** D-HOME-01, T-HOME-01
- **Description:** Auto-rotating campaign collage with pause control.
- **Purpose (as found):** broadcast imagery.
- **Anatomy:** image slides → overlay text → pause → slide counter.
- **Variants:** one slide observed ("1 of 1").
- **Interaction states:** auto-rotate, pause.
- **Responsive:** hidden or below the fold on mobile (not in first fold).
- **Accessibility:** motion and reading order risk; it is not a heading.
- **Foundation dependencies:** motion, images.
- **Reusability rationale:** none. It is content-blind decoration on an institutional front door. Record it so it is not promoted by accident.
- **Implementation priority:** None

---

## Promotion rule

A pattern is promoted to shared PH-INT documentation only when its purpose,
API, behavior and reuse potential are understood. Given one System, the
default is **System-specific** for everything OP-branded and **Needs
validation** for everything else. The exceptions are patterns whose second use
is already visible across the registry (document metadata, provenance,
archive filtering), which can be designed as shared from the start.
