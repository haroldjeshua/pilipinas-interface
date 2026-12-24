# UX findings

Phase 02 · 2026-12-23 · heuristic review of stored evidence.
This is not user research and not a WCAG conformance test; no person was
observed and no assistive technology was run. Findings are judgments anchored
to capture IDs and DOM measurements.

## 1. Method and evidence limits

- 22 captures across 12 pages at 1440/768/390 widths, plus one dropdown state.
- DOM measurements for the homepage and mandate page.
- No search, pagination, form, mobile-menu or post-detail interaction was tested.
- No keyboard, screen-reader, zoom, forced-colors or performance measurement.

## 2. Findings

### UX-1 · First impression does not answer "where am I and what can I do here?" (High)

- **Evidence:** D-HOME-01. Masthead + photo-collage carousel + procurement cards.
  The only `h1` is the image-only logo; no `<main>` landmark.
- **Impact:** a visitor cannot tell whether this is an institutional site, a
  procurement portal, or a news site. The institution requires a menu click.
- **Direction:** name the site's purpose in one line, expose the institution,
  and demote the carousel.

### UX-2 · Institutional content is buried behind a hover menu (High)

- **Evidence:** I-NAV-01; D-ABOUT-01…06 exist only under About OP.
- **Impact:** the office's mandate/history is harder to reach than a bid bulletin.
- **Direction:** institution as a first-class destination.

### UX-3 · Issuances leave the site and mix insecure links (High)

- **Evidence:** every Issuances menu item points to `officialgazette.gov.ph`,
  mostly `http://`; D-GAZETTE-01/02.
- **Impact:** a cross-domain jump and a degraded trust signal for official documents.
- **Direction:** keep discovery local and provenance attached; link out to the authority.

### UX-4 · Placeholder links break expectation and accessibility (High)

- **Evidence:** 24 empty + 25 `#` hrefs on the homepage; menu parents, "Back"
  controls and all accessibility-widget items.
- **Impact:** clicks do nothing; keyboard users land on dead controls.
- **Direction:** real destinations or real buttons; remove dead anchors.

### UX-5 · The reading column is squeezed by decorative rails (Medium-High)

- **Evidence:** 640 px content (610 article, 576 measure) between two 320 px rails
  in a 1280 row; rails hold seals and promos. D-ABOUT-02.
- **Impact:** long institutional prose competes with unrelated visual noise.
- **Direction:** let prose own the width; move institutional marks to a footer or index.

### UX-6 · Tablet keeps the desktop three-column layout (Medium-High)

- **Evidence:** T-HOME-01 at 768 px still shows the seal rail, content and widget rail.
- **Impact:** cramped measure and tiny cards on a common device.
- **Direction:** collapse rails earlier.

### UX-7 · Long listings have no findability aids (Medium-High)

- **Evidence:** Bid Bulletin listing 34,046 px; directory 14,098 px; careers 4,088 px.
  No filters or anchors were observed on those pages.
- **Impact:** finding one notice means scrolling or browser find.
- **Direction:** type/year filters, counts, anchors, or shorter pages.

### UX-8 · Inconsistent typography and color (Medium)

- **Evidence:** Helvetica body, Roboto titles, Roboto Condensed menu; the mandate
  page's in-content `h1` is vivid magenta (D-ABOUT-02); cyan links on listings.
- **Impact:** the site reads as several systems stitched together; the magenta
  heading looks like a CMS default.
- **Direction:** one type hierarchy and one semantic color for links/headings.

### UX-9 · Institutional pages lack dates and provenance (Medium)

- **Evidence:** no date/source line observed on D-ABOUT-01/02/03. The Gazette entry
  by contrast carries a signed date and office (D-GAZETTE-02).
- **Impact:** readers cannot judge currency or authority of the prose.
- **Direction:** show updated date and source on institutional pages.

### UX-10 · Duplicate notice destinations (Medium)

- **Evidence:** RFQ, NTP, NOA and ITB each exist twice (routes.csv).
- **Impact:** two URLs for one topic; unclear which is canonical; uneven updates.
- **Direction:** one canonical route per notice type with redirects.

### UX-11 · Careers and FOI are PDF shelves (Medium)

- **Evidence:** D-CAREERS-01 dated PDF postings; FOI manual/annexes as PDF/JPEG.
- **Impact:** no structured list, deadline or summary; mobile PDF reading.
- **Direction:** structured index rows with the PDF as the artifact.

### UX-12 · Directory has no navigation aids (Low-Medium)

- **Evidence:** D-ABOUT-06, 14,098 px table, dated as of 31 Oct 2026.
- **Impact:** usable only with browser find.
- **Direction:** group by office, add anchors and a filter.

### UX-13 · Mobile is extremely long but at least single-column (Low-Medium)

- **Evidence:** M-HOME-02, 11,534 px at DPR 2; header collapses.
- **Impact:** long scroll to reach anything below the notice feed.
- **Direction:** give the mobile home a short index before the feed.

### UX-14 · Trust marks compete with content (Low-Medium)

- **Evidence:** left rail seals (transparency, Sagisag, anti-corruption, GAD), right rail eGov/FOI/GAD/ISO.
- **Impact:** institutional legitimacy is expressed as logos rather than clear information.
- **Direction:** keep marks, but subordinate them.

### UX-15 · Performance and media weight are unmeasured (Unverified)

- **Evidence:** many images, iframes, a 34k px document, a carousel.
- **Impact:** unknown.
- **Direction:** measure before claiming anything.

## 3. What works and should be preserved

- The full institutional page set exists and is linked from one menu.
- Procurement notices are dated, categorized and carry PR numbers.
- The Gazette document page presents the official vocabulary and the PDF artifact.
- The officials directory is complete and dated.
- The FOI shelf aggregates real documents in one place.
- The shell is consistent across page types.
- An accessibility widget and skip links are present (their effectiveness is unverified).

## 4. Prioritized summary

| Priority | Findings |
|---|---|
| Fix first | UX-1, UX-2, UX-3, UX-4 |
| Next | UX-5, UX-6, UX-7, UX-8, UX-9 |
| Then | UX-10, UX-11, UX-12, UX-13, UX-14 |
| Measure | UX-15 |

## 5. Tensions to resolve in Phase 04

1. **Procurement belongs somewhere, but not first.** The stream is the site's living content; it should be a register, not the front door.
2. **Institution vs document authority.** The OP pages own identity; the Gazette owns issuances. A redesign must decide whether to mirror document metadata locally or continue to link out.
3. **Rails vs reading.** Keep the marks or keep the measure; the current layout keeps both at the expense of the latter.
4. **Breadth vs findability.** Adding more menu entries does not solve the PDF-shelf problem; structure does.
