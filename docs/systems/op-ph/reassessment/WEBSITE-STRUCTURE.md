# Website structure

Phase 02 · structural assessment of `https://op-proper.gov.ph/`
2026-12-23 · evidence: 22 captures (`manifest.csv`) + DOM measurements in a real
browser at desktop 1440×900, tablet 768×1024 and mobile 390×844.

## 1. Shell structure (measured)

The site is built on a 12-column, row-based grid (class names `row`,
`large-6 medium-6 large-push-3 columns` indicate a Foundation-style grid;
that framework identification is an interpretation).

| Element | Measurement (desktop 1440×900) |
|---|---|
| Viewport | 1440×900; usable width 1425 after scrollbar |
| Grid row | 1280 px wide, centered (x = 73–80) |
| Left widget rail | 320 px (`large-3`), x = 73 |
| Main content column | 640 px (`large-6`), x = 393 |
| Article inside main | 610 px (640 − 2 × 15 gutter) |
| Paragraph measure | 576 px |
| Right rail | 320 px by arithmetic (the remaining 3 columns); not individually measured |
| Top utility bar | 58 px tall |
| Masthead | 156 px tall |
| Carousel band | 562 px tall |
| Utility row | 58 px, starts at y = 809 |

Vertical stack: utility bar → masthead → (inner pages: page-title band) →
carousel (home only) → utility row → three-column body → footer embeds.

Body typography: **Helvetica Neue 16 px / 24 px**. Masthead logo (`h1.logo`):
Roboto 43.04 px, 930 px wide. Post titles: Roboto 23.04 px. Inner-page title band:
`h1.entry-title` Roboto 43.04 px, 930 px wide.

## 2. Page templates (interpretation from captures)

| Template | Pages | Shape |
|---|---|---|
| Home / post feed | Home | Masthead + carousel + paginated procurement feed + rails |
| Institutional prose | History, Mandate, Vision | Title band + prose in the 610 px column + rails |
| Institutional short | Organization, Org chart | Very short content + procurement Recent Posts rail |
| Directory table | Officials Directory | 14,098 px table |
| Register / listing | Bid Bulletin, other procurement categories, Gazette circular list | Grouped notices, long lists |
| Static utility | Contact, Careers, Privacy, Resources | Mixed prose + detail lists |
| Document detail | Gazette MC 141 | Title + signed date + centered body + PDF viewer |

## 3. Full-page heights (content density)

| Page | Height |
|---|---|
| Home | 3,256 px |
| Institutional pages | 1,566 px |
| Contact | 1,625 px |
| Gazette entry | 1,987 px |
| Gazette circular list | 3,818 px |
| Careers | 4,088 px |
| Officials Directory | 14,098 px |
| Bid Bulletin listing | 34,046 px |

These are single-document pages; the listing pages are effectively unbounded
scrolls rather than paginated in the capture. (The site does paginate the home
feed at `/page/2/`; the Bid Bulletin listing's pagination was not verified.)

## 4. Responsive structure (observed)

- **Desktop 1440:** three-column shell (rails + 640 px content), full masthead.
- **Tablet 768:** the full masthead and carousel remain, and the three-column
  shell persists (left seal rail, content, right widgets). The content column is
  squeezed; the T-HOME-01 capture shows the result.
- **Mobile 390:** header collapses to `GOVPH` + `Menu`; the masthead compresses;
  the clock remains; content stacks single-column; the first fold begins the
  procurement cards rather than the carousel.

## 5. Where content lives

| Surface | Owner |
|---|---|
| Homepage procurement feed | `op-proper.gov.ph` |
| Institutional pages, directory, resources, FOI shelf, careers, contact | `op-proper.gov.ph` |
| Issuances (all types) | `officialgazette.gov.ph` (external, mostly `http://`) |
| Holidays | `officialgazette.gov.ph` |
| Press releases | `pco.gov.ph` |
| FOI portal | `foi.gov.ph` |
| GAD corner | `gad.op.gov.ph` |
| GOVPH | `gov.ph` |

The institution hosts its own identity pages but not its own issuances or news.

## 6. Structural strengths

1. Every institutional page exists and is reachable from one menu.
2. Procurement notices are consistently grouped by category and dated.
3. The Gazette entry carries a complete official vocabulary (type, number,
   series, signed date, office, PDF, permalink).
4. The layout is a coherent single shell: the same header, rails and widgets
   persist across page types.
5. Real skip links and an accessibility widget exist.

## 7. Structural weaknesses

1. **No page-level heading on the homepage.** The only `h1` is the logo
   (`h1.logo`, 930 px wide), whose text content is empty because it holds images.
2. **No `<main>` landmark** on the homepage measurement (content sits in a
   `div#content`).
3. **The institution is subordinate to procurement** in the body order.
4. **Three-column chrome at tablet width** leaves the content cramped.
5. **Very long unbounded listings** (34k px) with no visible filtering in the
   capture.
6. **Rails consume 50% of the grid** (320 + 320 of 1280) around a 640 px content
   column; on a 1425 viewport the actual reading column is ~43%.

## 8. Evidence index

Home: D-HOME-01/02, T-HOME-01, M-HOME-01/02, I-NAV-01. Institution:
D-ABOUT-01…06. Register: D-PROC-01, D-GAZETTE-01. Document: D-GAZETTE-02.
Utility: D-CONTACT-01, D-CAREERS-01.
