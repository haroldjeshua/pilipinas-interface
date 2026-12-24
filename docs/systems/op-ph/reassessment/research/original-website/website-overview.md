# Website overview

OP Proper · `https://op-proper.gov.ph/` · observed 2026-12-23 in a real browser
(Brave), desktop 1440×900, tablet 768×1024, mobile 390×844 at DPR 2.

## Identity

The site presents itself as the Office of the President of the Republic of the
Philippines. The masthead carries the OP seal, the "Office of the President /
Republic of the Philippines" wordmark, the Bagong Pilipinas mark and a
Philippine Standard Time clock. A broadcast-style photo-collage carousel
("ONE NATION. MOVING FORWARD.") occupies the first visual band on desktop.

## Platform (observed, not confirmed)

`/wp-content/uploads/...` asset paths and `/page/2/` pagination indicate a
WordPress site. The `meta[name=generator]` is absent, so this is an inference,
not a confirmed CMS fact.

## What the site actually publishes

- **Procurement notices dominate the local content.** The homepage body is a
  paginated feed of NTP, Bid Bulletin, bid results, award abstracts, RFQ, ITB,
  NOA, careers, postponement and renewal posts, with a search box and Recent
  Posts sidebar. Post listings carry PR numbers and dates.
- **Institutional pages exist but sit behind the About OP menu:** history,
  mandate, vision/mission, organization, org chart, officials directory,
  Citizen's Charter, privacy policy.
- **Issuances leave the domain.** Every issuance type links to the Official
  Gazette, mostly over `http://` despite the Gazette serving `https://`.
- **News is not local.** The News menu is year-labelled holiday links plus the
  Presidential Communications Office news release site.
- **Resources are a mixed shelf:** a leave form, online forms, a document
  request page, the transparency seal, and a large FOI PDF shelf.
- **Procurement and Disposal menus** expand into 17 + 2 category pages.
- **Careers and Contact** are real local pages; career postings are dated PDFs.

## Structure (top level)

```
op-proper.gov.ph
├─ Home (procurement feed, paginated)
├─ About OP
│  ├─ History
│  ├─ Mandate and Functions
│  ├─ Vision, Mission and Core Values
│  ├─ Organization
│  ├─ Organizational Chart
│  ├─ Officials Directory
│  ├─ Citizen’s Charter (PDF)
│  └─ Privacy Policy
├─ Programs and Projects → IMP & UNCAC
├─ Issuances → Official Gazette (external)
├─ Resources → leave form, online forms, request documents, transparency
├─ News → Gazette holidays + PCO (external)
├─ Procurement → 17 category listings
├─ Disposal → 2 category listings
├─ Contact Us
└─ Career Opportunities → dated PDF postings
```

## Measured facts (2026-12-23)

Homepage DOM:

- 205 anchors total: 142 same-origin, 63 external.
- 24 anchors with no `href`; 25 with `href="#"` → 49 unusable targets.
  (The 2026-11-29 study recorded "205 links, 50 without a usable href";
  today's count is consistent with that within one link.)
- Exactly one `h1`, and it is empty.
- 9 images: 1 without an `alt` attribute, 1 with an empty `alt`.
- 1 iframe at the time of the count (the footer GOVPH embed); an earlier DOM
  read the same session saw 2, so the count varies with lazy loading.
- Full homepage height: 3,256 px desktop; 11,534 px at DPR 2 on mobile.

Menu-level duplicates (observed in `routes.csv`):

- RFQ: `/request-for-quotation/` (menu) vs `/request-for-quotation-rfq/` (post).
- NTP: `/notice-to-proceed/` (menu) vs `/notice-to-proceed-ntp/` (post).
- NOA: `/notice-of-awards/` (menu) vs `/notice-of-awards-noa/` (post).
- Invitation to Bid: `/op-proper/` (menu) vs `/invitation-to-bid/` (post).

## Confirmations against prior research

- 2026-11-29 claim "homepage first screen is dominated by a procurement carousel":
  **confirmed on desktop**; on mobile the carousel is not in the first fold and the
  procurement cards start immediately.
- "205 links, ~50 unusable": **confirmed** (205 / 49 today).
- "empty h1 precedes uppercase procurement categories": **confirmed** (one empty h1).
- "News is holidays + external press link; Issuances go to the Gazette": **confirmed**.
- "Mandate page has three h1, one empty": **confirmed today** (three h1).

## Corrections and additions

- The About OP institutional pages carry the same procurement "Recent Posts"
  sidebar as the homepage; the institution is not isolated from the notice feed.
- The officials directory is a 14k-pixel page; long tables are a real template,
  not an edge case.
- Very tall procurement listing pages (34k px) exceed the capture tool's full-page
  encoder limit, which is itself a scale fact about the site.
- Duplicate route pairs are four, not only the two noted in `SITE-MAP.md`.
