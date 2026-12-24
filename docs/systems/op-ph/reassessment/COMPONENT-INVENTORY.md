# Component inventory

Phase 03 · 2026-12-23 · evidence: Phase 01 captures + Phase 02 assessment.
Nothing here is implemented; this list is for review and prioritization.

## Method

Candidates come only from elements actually observed on the original site or in
the Gazette document pages. Each is checked against what Pilipinas Interface
already ships (41 registry items: `core`, 39 `registry:ui`, `ph-gov-theme`, plus
5 live patterns) before being classified.

Classification legend:

- **Existing** — PH-INT already supports the need.
- **Extend** — an existing component needs a capability, not a clone.
- **New primitive** — a missing foundational building block.
- **New component** — a reusable interface component.
- **New pattern** — a reusable composition or interaction.
- **System-specific** — belongs only to OP-PH; do not promote.
- **Needs validation** — evidence is insufficient for a promotion decision.

## Summary

| ID | Candidate | Classification | Priority |
|---|---|---|---|
| C1 | Institutional masthead | Needs validation (pattern) | Medium |
| C2 | Primary navigation with drilldown | New pattern | High |
| C3 | Page header (title band) | New component | High |
| C4 | Notice entry (archive row) | New component | High |
| C5 | Archive tile (artifact + caption) | New component | High |
| C6 | Archive filter bar | New pattern | High |
| C7 | Document metadata block | New component | High |
| C8 | Document action row | New pattern | Medium |
| C9 | Provenance note | New pattern | High |
| C10 | Directory table | Extend (`table`) | Medium |
| C11 | Document shelf | New pattern | Medium |
| C12 | Institutional index | New pattern | Medium |
| C13 | Institutional marks rail | System-specific | Low |
| C14 | Skip-link / accessibility set | Needs validation | Low |

Existing needs that need no new item: pagination (`pagination`), breadcrumbs
(`breadcrumb`, unused by the original site), search field (`input` + `field`),
status labels (`badge`), inline notices (`alert`, `banner`), disclosure
(`accordion`), modal (`dialog`, `sheet`), choice controls (`segmented-control`,
`radio-group`, `select`, `combobox`), loading and empty states (`skeleton`,
`empty-state`), document upload (`file-upload`), date choice (`date-picker`).

---

## C1 · Institutional masthead

- **Classification:** Needs validation (pattern)
- **Original reference:** Every OP page
- **Screenshot:** D-HOME-01, D-ABOUT-02
- **Description:** Top identity band: seal, wordmark, campaign mark, live clock.
- **Purpose:** Establish institutional identity and current time.
- **Anatomy:** utility bar → identity row (mark, wordmark, secondary mark, clock) → optional page-title band.
- **Variants:** home (with carousel below) vs inner page (with title band); mobile (compact, menu only).
- **Interaction states:** static; clock updates; menu opens.
- **Responsive:** masthead compresses on mobile; clock persists.
- **Accessibility:** identity is image-based; the logo `h1` has no text. Any rebuild must provide a real page heading and accessible names.
- **Foundation dependencies:** layout, type, focus.
- **Reusability rationale:** an agency masthead could recur across Systems, but the seal/wordmark slot is institution-owned. Promote only after a second System needs it.
- **Implementation priority:** Medium

## C2 · Primary navigation with drilldown

- **Classification:** New pattern
- **Original reference:** Primary menu, About OP hover menu
- **Screenshot:** I-NAV-01, D-HOME-01
- **Description:** Horizontal top-level menu; hover/click opens nested panels; mobile collapses to a menu button.
- **Purpose:** Reach every section and sub-page.
- **Anatomy:** menu list → menu item → submenu panel → (nested) submenu; mobile drawer.
- **Variants:** flat item, dropdown, nested submenu, external-link item, disabled/placeholder item.
- **Interaction states:** default, hover, focus, open, active section, mobile open.
- **Responsive:** desktop horizontal; mobile off-canvas.
- **Accessibility:** `aria-expanded` is present on the original; keyboard order, Escape, focus return and touch targets must be specified.
- **Foundation dependencies:** shape, focus ring, z-index scale, icons.
- **Reusability rationale:** every institutional site needs primary navigation; PH-INT has no shipped nav registry item. High reuse expected.
- **Implementation priority:** High

## C3 · Page header (title band)

- **Classification:** New component
- **Original reference:** `h1.entry-title` band on every inner page
- **Screenshot:** D-ABOUT-02, D-PROC-01
- **Description:** One page-level heading with optional eyebrow, description and metadata.
- **Purpose:** Name the page and establish hierarchy before content.
- **Anatomy:** optional eyebrow → h1 → optional dek → optional metadata row.
- **Variants:** plain, with metadata, with actions, compact.
- **Interaction states:** static; anchors.
- **Responsive:** title scales down; metadata wraps.
- **Accessibility:** exactly one h1 per page; contrast.
- **Foundation dependencies:** type ladder (display/title), space, color.
- **Reusability rationale:** the original site's weakest structural element is heading hierarchy (logo h1, multiple h1). A shared Page Header would let every System get it right once.
- **Implementation priority:** High

## C4 · Notice entry (archive row)

- **Classification:** New component
- **Original reference:** Homepage `.post-box`; Bid Bulletin lines
- **Screenshot:** D-HOME-01/02, D-PROC-01
- **Description:** A compact record for one notice: type/category, title, excerpt, PR number, date, source link.
- **Purpose:** Scan and open a notice without losing provenance.
- **Anatomy:** type label → title link → excerpt (optional) → meta row (PR no., date, source) → action.
- **Variants:** full, compact (listing line), with status, external source.
- **Interaction states:** default, hover, focus, visited.
- **Responsive:** meta wraps under title; excerpt truncates.
- **Accessibility:** link name must be the title, not "continue reading"; dates readable; no color-only category.
- **Foundation dependencies:** type ladder, color roles, focus.
- **Reusability rationale:** procurement/notice streams recur in every agency System; this is the highest-value new component.
- **Implementation priority:** High

## C5 · Archive tile (artifact + caption)

- **Classification:** New component
- **Original reference:** OP PH study register (modelled on OP document culture)
- **Screenshot:** D-ABOUT-06, D-GAZETTE-02 (document artifact evidence)
- **Description:** A document artifact (sheet) over a quiet field, with a plain caption underneath: title, signed-date meta, source.
- **Purpose:** Make a document feel like an object while keeping facts in text.
- **Anatomy:** tile field → decorative sheet (aria-hidden) → caption (title, meta, source).
- **Variants:** standard, external source, with status mark.
- **Interaction states:** hover field, press, focus, visited.
- **Responsive:** 3 columns → 1 column.
- **Accessibility:** the sheet is decorative; the caption carries all facts; the whole tile is one link with an accessible name.
- **Foundation dependencies:** surface scale, radius, motion (press), focus.
- **Reusability rationale:** an issuance register is a general government need; the tile is distinct from Card by contract (evidence object, caption outside the box).
- **Implementation priority:** High

## C6 · Archive filter bar

- **Classification:** New pattern
- **Original reference:** OP register filters (implemented study) and category archives
- **Screenshot:** D-PROC-01; study register
- **Description:** A group of toggle buttons narrowing a list, with an announced result count.
- **Purpose:** Make a long archive scannable without a full search engine.
- **Anatomy:** group label → filter buttons (`aria-pressed`) → result count (`aria-live`) → empty result state.
- **Variants:** single-select (All + categories), multi-select, with counts.
- **Interaction states:** default, pressed, hover, focus, empty result.
- **Responsive:** wraps; horizontally scrollable if needed.
- **Accessibility:** real buttons, pressed state, live count, no color-only selection.
- **Foundation dependencies:** button, focus, color roles.
- **Reusability rationale:** every archive needs it; existing `Button` and `SegmentedControl` cover pieces but not the contract.
- **Implementation priority:** High

## C7 · Document metadata block

- **Classification:** New component
- **Original reference:** Gazette entry (type, number/series, signed date, office), OP posting metadata
- **Screenshot:** D-GAZETTE-02, D-HOME-01
- **Description:** A definition-list style block that keeps document identity together: type, number, series, signed date, issuing office, source, PDF.
- **Purpose:** Provenance that survives copying and summarization.
- **Anatomy:** optional top rule → type/number → signed date → office → source/PDF links.
- **Variants:** inline (one line), stacked, with-status.
- **Interaction states:** link hover/focus.
- **Responsive:** stacks labels above values.
- **Accessibility:** use `dl` semantics or a labelled list; tabular numerals for numbers and dates.
- **Foundation dependencies:** type (mono role), space, border.
- **Reusability rationale:** any government document page needs this; it is the core of the OP-PH provenance principle.
- **Implementation priority:** High

## C8 · Document action row

- **Classification:** New pattern
- **Original reference:** Gazette PDF/permalink; OP "continue reading"; FOI PDF links
- **Screenshot:** D-GAZETTE-02, D-HOME-01
- **Description:** A small set of actions for one document: open source, view PDF, all circulars, back to register.
- **Purpose:** Offer the artifact and its context without competing calls to action.
- **Anatomy:** primary action (source) → secondary (PDF, list) → tertiary (back).
- **Variants:** inline row, stacked rail, with download/print.
- **Interaction states:** hover/focus/pressed.
- **Responsive:** wraps; never truncates labels.
- **Accessibility:** external links announced; file type and size when known.
- **Foundation dependencies:** button, focus, icons.
- **Reusability rationale:** recurs on every document detail page.
- **Implementation priority:** Medium

## C9 · Provenance note

- **Classification:** New pattern
- **Original reference:** OP PH summary labels; Gazette source lines
- **Screenshot:** D-GAZETTE-02, D-HOME-02
- **Description:** A one-line caption that states what a record is and is not: "Summary, not official text. Source: Official Gazette."
- **Purpose:** Prevent a summary from being read as an official copy.
- **Anatomy:** label (summary/illustration/sample) → source link → optional date.
- **Variants:** summary, illustration, sample, translated, unverified.
- **Interaction states:** link focus.
- **Responsive:** wraps to two lines.
- **Accessibility:** text, never color alone; keep beside the content it qualifies.
- **Foundation dependencies:** type (caption), color (muted), space.
- **Reusability rationale:** the project's strongest integrity rule; every System needs it.
- **Implementation priority:** High

## C10 · Directory table

- **Classification:** Extend (`table`)
- **Original reference:** Officials Directory
- **Screenshot:** D-ABOUT-06
- **Description:** A long, dated name/position table.
- **Purpose:** Answer "who holds this office".
- **Anatomy:** caption with as-of date → header row → grouped rows.
- **Variants:** flat, grouped by office, with search.
- **Interaction states:** row hover, sticky header, anchor targets.
- **Responsive:** stacked cards on phone (needs decision).
- **Accessibility:** real table markup, caption, scope, no layout tables.
- **Foundation dependencies:** table component, type, space.
- **Reusability rationale:** existing `table` covers the ledger; the gap is sticky headers, grouping and a searchable long list.
- **Implementation priority:** Medium

## C11 · Document shelf

- **Classification:** New pattern
- **Original reference:** FOI shelf; Citizen's Charter; career postings
- **Screenshot:** D-HOME-02, D-CAREERS-01
- **Description:** A grouped list of documents with title, format, size (when known), date and source.
- **Purpose:** Make a PDF shelf scannable and honest.
- **Anatomy:** group heading → item (title, format icon, size, date) → external link.
- **Variants:** one group, many groups, with filter.
- **Interaction states:** hover/focus/visited.
- **Responsive:** rows stack meta under title.
- **Accessibility:** file type in text; no icon-only meaning.
- **Foundation dependencies:** type, icons, space.
- **Reusability rationale:** agencies publish document shelves constantly.
- **Implementation priority:** Medium

## C12 · Institutional index

- **Classification:** New pattern
- **Original reference:** About OP menu + OP PH institution index
- **Screenshot:** D-HOME-01, I-NAV-01, D-ABOUT-04
- **Description:** A numbered list of institutional destinations with short descriptions and source links.
- **Purpose:** Explain the institution in one place instead of a menu tree.
- **Anatomy:** section label → numbered rows (number, title, description, action/source).
- **Variants:** compact (footer), full page, with external markers.
- **Interaction states:** link hover/focus.
- **Responsive:** 3 columns → 1 column.
- **Accessibility:** ordered list semantics; numbers are not decorative if they convey order.
- **Foundation dependencies:** type, space, border.
- **Reusability rationale:** any agency needs an "about" index; the pattern is generic even if content is not.
- **Implementation priority:** Medium

## C13 · Institutional marks rail

- **Classification:** System-specific
- **Original reference:** Left/right widget rails (transparency seal, Sagisag, GAD, eGov, ISO)
- **Screenshot:** D-ABOUT-02, D-PROC-01
- **Description:** Decorative/identitarian marks stacked beside content.
- **Purpose:** Display institutional affiliations and programs.
- **Anatomy:** stacked image widgets.
- **Variants:** left/right; desktop only.
- **Interaction states:** some link out.
- **Responsive:** stacks below content on mobile.
- **Accessibility:** each image needs an accessible name if meaningful, none if decorative; current marks are links with image content.
- **Foundation dependencies:** layout, images.
- **Reusability rationale:** marks are institution-owned; a generic rail would invite logo soup. Keep OP-specific.
- **Implementation priority:** Low

## C14 · Skip-link / accessibility set

- **Classification:** Needs validation
- **Original reference:** "Skip to Main Content", accessibility widget
- **Screenshot:** D-HOME-01
- **Description:** Skip links and a floating accessibility control.
- **Purpose:** Keyboard and readability access.
- **Anatomy:** first-focus skip link → main target; optional widget.
- **Variants:** skip to content, skip to footer, high contrast.
- **Interaction states:** focus-visible only.
- **Responsive:** same.
- **Accessibility:** the widget's own accessibility is unknown; a skip link is only useful if the target exists (the original has no `<main>`).
- **Foundation dependencies:** accessibility foundations.
- **Reusability rationale:** the skip-link contract is generic, but it belongs to layout templates, not a standalone component. Validate inside the page shell first.
- **Implementation priority:** Low
