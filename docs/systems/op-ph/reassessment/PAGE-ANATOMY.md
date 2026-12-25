# Page anatomy

Phase 02 · 2026-12-23 · evidence IDs match `research/original-website/manifest.csv`.
"Observed" = in the capture or DOM; "Interpretation" = my reading.

## 1. Shared shell (all OP Proper pages)

| Region | Contents (observed) |
|---|---|
| Top utility bar (58 px) | `GOVPH` link, primary menu (About OP, Programs and Projects, Issuances, Resources, News, Procurement, Disposal), Contact Us, accessibility button |
| Masthead (156 px) | OP seal, "Office of the President / Republic of the Philippines" wordmark, Bagong Pilipinas mark, live PST clock |
| Page-title band (inner pages) | `h1.entry-title` at 43.04 px, full-width band |
| Utility row (58 px) | Career Opportunities · People's FOI Documents (dropdown) · Privacy Policy |
| Left rail (320 px) | Transparency Seal, Sagisag ng Pangulo, anti-corruption day, GAD marks as stacked widgets |
| Center column (640 px) | Article / listing / table |
| Right rail (320 px, inferred) | Search field, eGov Super App promo, FOI mark, OP GAD Corner, ISO mark |
| Footer | GOVPH iframe embed, back-to-top control |

The shell is identical on institutional and listing pages; only the center
column changes. On the homepage the carousel replaces the title band.

## 2. Page-by-page anatomy

### Home (`D-HOME-01/02`, `I-NAV-01`, `T-HOME-01`, `M-HOME-01/02`)

- **Header/nav:** as above; About OP opens a hover menu with 6 items and an
  Organization submenu (`I-NAV-01`).
- **Main content:** photo-collage carousel with pause control ("ONE NATION.
  MOVING FORWARD."), then `#content` = a stack of `.post-box` blocks
  (610 px): category heading, title, excerpt, "continue reading".
- **Supporting content:** Recent Posts, search, eGov, FOI, GAD, transparency,
  ISO.
- **Pagination:** `← Older posts` → `/page/2/`.
- **Footer:** GOVPH embed.

### Institutional prose (`D-ABOUT-01/02/03`)

- Title band (`h1.entry-title`), then article (610 px) inside the three-column shell.
- Prose is plain paragraphs; the mandate page uses lettered paragraphs (a)–(f).
- On `D-ABOUT-02` the in-content heading "OP PROPER MANDATE AND CORE FUNCTIONS"
  is an `h1` at 43.04 px rendered in **vivid magenta** (observed visually).
- No publication date, source line or breadcrumb was observed.
- Vision page: "VISION STATEMENT" prose.
- History page: "CREATION OF THE OFFICE OF THE PRESIDENT" prose.

### Institutional short (`D-ABOUT-04/05`)

- Very short center content; the procurement **Recent Posts** sidebar is still
  present, so the institution shares the page with notices.
- Org chart page presents chart content within the same shell.

### Directory (`D-ABOUT-06`)

- One long `h1` with heavy internal whitespace: "Office of the President –
  Proper Directory as of October 31, 2026".
- A 14,098 px officials table (No. / Name / Position).
- Same header and widget rails.

### Register / listing (`D-PROC-01`, `D-GAZETTE-01`)

- OP Bid Bulletin: month headings ("DECEMBER 2026", "NOVEMBER 2026") followed by
  notice lines with PR numbers; links are cyan. Page height 34,046 px.
- Gazette circular list: Gazette masthead, section title, definition of a
  memorandum circular, list of entries with pagination. The Gazette is a
  different design system from OP Proper.

### Document detail (`D-GAZETTE-02`)

- Gazette header, centered title "Memorandum Circular No. 141 s. 2026",
  "Signed on November 23, 2026" with a linked date, centered issuing office
  block, then the circular title in caps and a centered paragraph of HTML text.
- The actual circular is presented in an **embedded PDF viewer** (toolbar:
  page 1/2, zoom, download, print).
- Generous whitespace; one reading column.

### Static utility (`D-CONTACT-01`, `D-CAREERS-01`)

- Contact: address block (Malacañang Complex, J.P. Laurel Street, San Miguel,
  1005 Manila), trunk line 8249-83-10, other contact details.
- Careers: vacancy announcements as dated PDF links ("as of 9 December 2026").
- Both keep the full shell and rails.

## 3. Template assessment

Six questions per observed element group, as the brief requires.

### A. Home / feed

1. **What exists?** Masthead, carousel, procurement post feed, rails, pagination.
2. **Purpose?** Publish current notices and route to other sections.
3. **What works?** Notices are dated and grouped; pagination exists; the shell is consistent.
4. **Friction?** No page h1; institution absent from the body; carousel is broadcast imagery, not orientation; rails compete with the feed.
5. **Could improve?** Give the page a named purpose and an institutional path; separate notice types; reduce decorative rails.
6. **Preserve?** Dated notice entries, source links, simple pagination.

### B. Institutional prose

1. **What exists?** Title band, prose column, rails.
2. **Purpose?** Explain the office's history, mandate and direction.
3. **What works?** The original text is present and reachable; measure is readable.
4. **Friction?** No date or provenance; multiple `h1`; magenta heading breaks the palette; institution shares the page with procurement widgets.
5. **Could improve?** One heading hierarchy, a source/date line, and a focused reading column.
6. **Preserve?** The official prose itself, unedited and attributed.

### C. Register / listing

1. **What exists?** Month-grouped notices, or a Gazette archive list with pagination.
2. **Purpose?** Make the notice stream navigable.
3. **What works?** Grouping by month; consistent link labels; PR numbers.
4. **Friction?** 34k px of links without filters in the capture; duplicate category routes; cyan link wall.
5. **Could improve?** Filters by notice type/year, shorter rows, pagination or counts.
6. **Preserve?** Chronological grouping and PR-number provenance.

### D. Document detail (Gazette)

1. **What exists?** Title, signed date, office, HTML title text, embedded PDF.
2. **Purpose?** Publish an authoritative issuance.
3. **What works?** Complete official vocabulary; the PDF is the artifact; permalink.
4. **Friction?** The readable text is inside a PDF viewer; no HTML full text; the surrounding Gazette chrome is heavy.
5. **Could improve?** Provide HTML text alongside the PDF; keep the metadata block.
6. **Preserve?** Type/number/series/date/office/PDF together.

### E. Directory

1. **What exists?** 14k px officials table.
2. **Purpose?** Show who holds key positions.
3. **What works?** Complete and dated ("as of 31 October 2026").
4. **Friction?** No search, no grouping, no anchors; huge scroll.
5. **Could improve?** Sections by office, a filter, and stable anchors.
6. **Preserve?** The dated completeness.

### F. Static utility (contact, careers)

1. **What exists?** Contact details; dated PDF vacancy posts.
2. **Purpose?** Reach the office; find work.
3. **What works?** Real address and trunk line; current posting dates.
4. **Friction?** Careers are PDF-only; contact has no form or hours in the capture; shell noise.
5. **Could improve?** Structured contact block; a vacancy table with type, deadline and file.
6. **Preserve?** Plain facts and the official PDFs.

## 4. Per-page summary table

| Page | h1 observed | Rails | Notable |
|---|---|---|---|
| Home | 1 (`h1.logo`, image-only) | Left + right | Carousel, feed |
| History | 2 (logo + title) | Yes | Prose |
| Mandate | 3 (logo + title + content) | Yes | Magenta in-content h1 |
| Vision | 2 | Yes | Prose |
| Organization | 2 | Yes | Procurement Recent Posts |
| Org chart | 2 | Yes | Chart |
| Directory | 1 (long) | Yes | 14k px table |
| Bid Bulletin | 2 | Yes | 34k px listing |
| Contact | 2 | Yes | Address/trunkline |
| Careers | 2 | Yes | Dated PDFs |
| Gazette list | 3 (site title, section, pagination) | Gazette chrome | Separate system |
| Gazette entry | 2 (site title, document) | Gazette chrome | PDF viewer |
