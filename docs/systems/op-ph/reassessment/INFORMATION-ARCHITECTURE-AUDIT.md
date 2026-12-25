# Information architecture audit

Phase 02 · 2026-12-23 · evidence: `routes.csv`, `navigation-analysis.md`,
`website-overview.md`, captures D-HOME-01/02, I-NAV-01, D-ABOUT-01…06,
D-PROC-01, D-CAREERS-01, D-CONTACT-01, D-GAZETTE-01/02.

## 1. The IA as published

```
op-proper.gov.ph
├─ Home (procurement feed, paginated)
├─ About OP
│  ├─ History
│  ├─ Mandate and Functions
│  ├─ Vision, Mission and Core Values
│  ├─ Organization
│  │  ├─ Organizational Profile
│  │  ├─ Organizational Chart
│  │  └─ Officials Directory
│  ├─ Citizen’s Charter (PDF)
│  └─ Privacy Policy
├─ Programs and Projects
│  └─ IMP & UNCAC
├─ Issuances → officialgazette.gov.ph
│  ├─ Administrative Orders
│  ├─ Executive Orders
│  ├─ Proclamations
│  ├─ Memorandum Circulars
│  ├─ Memorandum Orders
│  ├─ Republic Acts
│  └─ More…
├─ Resources
│  ├─ Civil Service Form No. 6
│  ├─ Online Forms
│  ├─ Request for Documents
│  └─ Transparency Documents
├─ News → holidays (Gazette) + PCO releases
├─ Procurement (17 category listings)
├─ Disposal (2 category listings)
├─ Contact Us
├─ Career Opportunities (dated PDF postings)
└─ People’s FOI Documents (utility row; PDF/JPEG shelf)
```

## 2. The IA as experienced

A first-time visitor meets the masthead, a rotating photo collage and a
procurement feed. The institution is **one menu click away but absent from the
body**; issuances are **one menu click plus a cross-domain jump**; news is
**not on the site at all**; the FOI shelf is both a utility-row dropdown and a
sidebar of PDFs.

The content-ownership model is the central IA fact:

| Content | Local | External |
|---|---|---|
| Institution identity, history, mandate, directory | ✔ | |
| Procurement notices | ✔ | |
| Careers, contact, FOI shelf, resources | ✔ | |
| Issuances | | Official Gazette |
| Holidays, news | | Gazette / PCO |
| FOI portal, GAD | | foi.gov.ph / gad.op.gov.ph |

## 3. Content model (interpreted from classes and paths)

WordPress-style `page` vs `post` split:

- **Pages** (`type-page`): institution, contact, resources, privacy, utility.
- **Posts** (`type-post`, `category-*`, `hentry`): procurement notices and
  career opportunities, surfaced in the home feed and category archives.
- **Media**: PDF/JPEG documents in `/wp-content/uploads/`.

This model explains the IA: the homepage is the post stream, and the institution
is a set of pages outside it. That is a publishing choice, not an accident.

## 4. Findings

Severity: **High** blocks a primary job; **Medium** adds real friction;
**Low** polish.

| ID | Finding | Severity | Evidence |
|---|---|---|---|
| IA-1 | The homepage has no page-level heading and no institutional orientation; it opens as a notice feed under a campaign carousel. | High | D-HOME-01, DOM (`h1` = logo, no `<main>`) |
| IA-2 | Issuances, the office's primary documentary output, are hosted off-domain and linked mostly over `http://`. | High | routes.csv; D-GAZETTE-01/02 |
| IA-3 | Menu parents and accessibility controls are placeholders: 49 unusable hrefs (24 empty + 25 `#`). | High | DOM 2026-12-23 |
| IA-4 | Four duplicate route pairs exist for the same notice types (RFQ, NTP, NOA, ITB). | Medium | routes.csv |
| IA-5 | News is not OP content: five holiday years plus a PCO link. | Medium | navigation-analysis |
| IA-6 | Resources mixes a leave form, form portals, document requests and the transparency seal in one menu. | Medium | routes.csv |
| IA-7 | FOI has two entry points (utility dropdown and sidebar shelf) with different affordances (links vs PDFs). | Medium | D-HOME-02, routes.csv |
| IA-8 | No breadcrumb was observed on captured inner pages; hierarchy is only visible in menus. | Medium | D-ABOUT-02 measurement (`breadcrumb: null`) |
| IA-9 | Search exists only in the post sidebar; no site-wide search was observed across institution, procurement and FOI. | Medium | D-HOME-02 |
| IA-10 | Provenance is uneven: the Gazette entry is fully attributed, while institutional prose shows no date or source line. | Medium | D-ABOUT-01/02/03; D-GAZETTE-02 |
| IA-11 | Label quality varies: "Tranparency Documents" (typo), long FOI label, "Disposal" as a top-level item next to Procurement. | Low | routes.csv, navigation-analysis |
| IA-12 | The "Sitemap" link points at a footer anchor (`#gwt-standard-footer`), not a sitemap. | Low | DOM |

## 5. Disposition for the redesign phase

Not a redesign; the direction each finding implies.

**Preserve**
- The institutional page set (history, mandate, vision, organization, chart,
  directory, charter).
- Dated procurement notices with PR numbers.
- Gazette as the authority for issuances, with its document vocabulary.
- FOI shelf content and the Citizen's Charter.

**Improve**
- One page-level heading and an institutional path on the front door (IA-1).
- Dates and source lines on institutional material (IA-10).
- Site-wide search or a clearly scoped search label (IA-9).
- Breadcrumbs or a visible hierarchy (IA-8).
- Labels and spelling (IA-11).

**Consolidate**
- Duplicate notice routes (IA-4).
- FOI entry points (IA-7).
- Resource grouping (IA-6).

**Reconsider**
- Whether "News" belongs in OP's own navigation when it is entirely external (IA-5).
- How much of the procurement stream belongs on the front door versus its own register (IA-1).

## 6. What this changes for OP PH

The existing OP PH premise (institution / announcements / issuances as three jobs)
is supported by this evidence. The new evidence adds: the three-column chrome and
widget rails compete with reading; the institution is not isolated from the notice
feed; and the document detail page's authority comes from its metadata block plus
the PDF, not from HTML prose.

## 7. Unverified

- Search scope and results quality (not tested).
- Pagination depth and 404 behavior.
- Whether a sitemap exists elsewhere.
- Post-detail template for OP procurement notices.
- Any authentication or form flows.
