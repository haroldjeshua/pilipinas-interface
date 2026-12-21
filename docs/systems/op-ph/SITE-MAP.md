# OP Proper site — consolidated map (crawl 2026-12-20)

Source: live crawl of https://op-proper.gov.ph/ via browser session
(Cloudflare bot wall blocks curl/API clients with 403/challenge; a real
browser passes). Method: homepage DOM inventory (49 same-origin links)
+ nav-menu extraction + targeted fetches of the 8 About-OP pages.
This file is the redesign disposition for `apps/op-ph`: what we model
internally, what we link out to, and what we deliberately drop.

## 1. Current IA (top navigation)

GOV.PH · **About OP** · **Programs and Projects** · **Issuances** ·
**Resources** · **News** · **Procurement** (▸ Bid Documents, ▸ Disposal) ·
Contact Us · Career Opportunities · People's FOI Documents

### About OP (internal pages on op-proper.gov.ph)
| Route | Title | OP app disposition |
|---|---|---|
| `/history/` | OP History (creation 22 Mar 1897, AO 322 s.1997) | Link out (institution index 01) |
| `/mandate-functions/` | Mandate and Functions | **Modelled** → `/announcements/mandate-and-functions` (illustration, labelled) |
| `/vision-mission/` | Vision, Mission & Core Values | Link out (institution 03) |
| `/organizational-profile/` | Organization | Link out (institution 04) |
| `/organizational-chart/` | Organizational Chart | Link out (institution 05) |
| `/transparency-seal-2/op-officials-directory/` | Officials Directory | Link out (institution 06) |
| `/wp-content/uploads/2020/12/2020-OP-Proper-Citizens-Charter.pdf` | Citizens Charter (PDF) | Link out (institution 07) |

### Issuances (ALL external — Official Gazette, mostly http:// links)
Administrative Orders · Executive Orders (+ EO 292, EO 13 spotlights) ·
Proclamations · Memorandum Circulars · Memorandum Orders · Republic Acts ·
"More…" → Gazette executive-issuances section.
**Disposition:** type index modelled on `/issuances`; texts stay on the
Gazette. OP app models exactly one record in full (MC 141 s.2026) with
provenance, summary labelled, PDF linked.

### Resources (internal)
Leave form (CS Form 6) · Online Forms · Request for Documents ·
Transparency Documents (`/transparency-seal-2/` — NB Circular 542 /
Transparency Seal content) · Privacy Policy (`/op-privacy-policy/`).
**Disposition:** link-out shelf; not modelled in v1 (forms are
transactional, out of `SYSTEM.md` scope).

### News (ALL external)
Holidays 2021–2026 (Gazette) · PCO news releases.
**Disposition:** not modelled; announcements page carries instead the
OP Proper notice feed (below) with source links.

### Procurement (the homepage's actual content)
Categories: Invitation to Bid (`/op-proper/`), Bid Bulletin, Notice of
Eligibility, Certification/EOI, RFQ, NOA, NTP, NNP, Award Abstract,
Postponement, Renewal, Results of Bid Evaluation, Erratum request;
Disposal: ITB-Disposal, Bid Bulletin-Disposal.
**Disposition:** consolidated on modelled `/procurement` page (4 lifecycle
groups, links to live category lists). Source duplicates merged:
two RFQ routes (`/request-for-quotation/`, `/request-for-quotation-rfq/`),
two NTP routes (`/notice-to-proceed/`, `/notice-to-proceed-ntp/`).

### FOI shelf (PDFs)
People's FOI Manual + Annexes A–D, Standard FOI Request Form, Exceptions
to RTI, Schedule of Fees, EN/TL one-page FOI procedure images, MC 15 s.2023.
**Disposition:** link-out only (future Resources page candidate).

### Utility / other
Contact Us · Job Vacancies (`/job-vacancies/` — dated PDF postings,
e.g. "as of 9 December 2026") · footer/sidebar: Recent Posts, eGov
Super App promo, OP GAD Corner.
**Disposition:** Careers/Contact not modelled in v1.

## 2. Homepage anatomy (what a visitor actually meets)

1. GOVPH bar + main nav (above) + Philippine Standard Time clock.
2. Wordmark header: OP seal · "Office of the President / Republic of
   the Philippines" · Bagong Pilipinas mark.
3. Hero collage carousel ("ONE NATION. MOVING FORWARD.") — photo wall,
   no institutional orientation.
4. Utility row: Career Opportunities · People's FOI · Privacy Policy.
5. **Body = procurement post feed** (NTP, Bid Bulletin, RBE, Award
   Abstract, RFQ, ITB, NOA, Careers, Postponement, Renewal…) with
   "Older posts" pagination, search box, Recent Posts sidebar.

The institution itself is three clicks deep behind About OP; issuances
leave the domain entirely. This matches the 2026-11-29 study findings
in `SYSTEM.md` — the redesign premise still holds.

## 3. Redesign disposition (this app)

| Source pattern | OP app treatment |
|---|---|
| Hero carousel | Dropped. Front door = short reading line + numbered index (The office / Announcements / Issuances). |
| Procurement post feed (homepage body) | Civilized: `/announcements` carries latest 3 notices w/ PR numbers as of Dec 2026 crawl; full shelf on `/procurement`. |
| About OP menu (7 items) | `/institution` numbered index; mandate modelled internally, rest link out. |
| Issuances menu (off-site) | Type chips on `/issuances` + one fully modelled record (MC 141) with provenance; Gazette remains source of truth. |
| News menu (holidays/PCO) | Dropped from nav; not OP's own content. |
| Resources/FOI forms | Link-out shelf (future page); transactional forms out of scope. |
| Wordmark/seal header | Quiet text wordmark "OP PH" only — no seal, no campaign marks (`INHERITANCE.md` exceptions). |
| PST clock, eGov promo, GAD corner | Dropped (chrome noise, not institutional information). |

## 4. Known source-site issues (for the audit trail)

- Issuance links mix http:// and https:// Gazette URLs.
- Duplicate category routes (RFQ ×2, NTP ×2, NOA ×2 spellings).
- Several menu parents are `href="#"` placeholders (Programs and
  Projects reveals only IMP & UNCAC).
- Homepage content is ~entirely procurement notices; institutional
  orientation requires the About OP menu.
- Bot protection (Cloudflare) blocks non-browser clients entirely —
  any future automated sync would need a real browser session.

*Crawl artifacts: homepage link inventory (49 same-origin links) and
8 About-OP page titles/heads captured 2026-12-20 in the session log.*
