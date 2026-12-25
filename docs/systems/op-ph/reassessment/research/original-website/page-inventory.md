# Page inventory

Original site reconnaissance · 2026-12-23 · desktop 1440×900 unless noted.
One row per page captured. IDs match `manifest.csv`.

| ID | Page | URL | Category | Template | Status | Evidence |
|---|---|---|---|---|---|---|
| D-HOME-01/02 | Home | `https://op-proper.gov.ph/` | Home | Masthead + carousel + procurement feed | 200; nav open captured as I-NAV-01 | Fold PNG, full WebP; tablet/mobile variants |
| D-ABOUT-01 | OP History | `/history/` | Institution | Prose page with shared chrome | 200 | Fold PNG, full WebP |
| D-ABOUT-02 | Mandate and Functions | `/mandate-functions/` | Institution | Prose page, lettered paragraphs | 200 | Fold PNG, full WebP |
| D-ABOUT-03 | Vision & Mission | `/vision-mission/` | Institution | Prose page | 200 | Fold PNG, full WebP |
| D-ABOUT-04 | Organization | `/organizational-profile/` | Institution | Short prose + procurement sidebar | 200 | Fold PNG, full WebP |
| D-ABOUT-05 | Organizational Chart | `/organizational-chart/` | Institution | Chart + shared chrome | 200 | Fold PNG, full WebP |
| D-ABOUT-06 | Officials Directory | `/transparency-seal-2/op-officials-directory/` | Institution | Long officials table | 200; 14,098 px full page | Fold PNG, full WebP |
| D-PROC-01 | Bid Bulletin | `/bid-bulletin-2/` | Procurement | Category listing | 200; 34,046 px tall | Fold PNG only (full-page capture failed) |
| D-CONTACT-01 | Contact Us | `/contact-us/` | Contact | Prose + contact details | 200 | Fold PNG, full WebP |
| D-CAREERS-01 | Job Vacancies | `/job-vacancies/` | Careers | Dated PDF posting list | 200; 4,088 px full page | Fold PNG, full WebP |
| D-GAZETTE-01 | Memorandum Circulars | `officialgazette.gov.ph/section/laws/executive-issuances/memorandum-circulars/` | Issuances | Gazette archive listing | 200 | Fold PNG, full WebP |
| D-GAZETTE-02 | Memorandum Circular No. 141 s. 2026 | `officialgazette.gov.ph/2026/11/23/memorandum-circular-no-141-s-2026/` | Issuances | Gazette document page | 200 | Fold PNG, full WebP |

## Known route groups not captured in this pass

- Procurement post details (the homepage feed's individual notices).
- The other 16 procurement category listings.
- FOI PDF shelf, Citizen's Charter PDF, Privacy Policy, online forms, request-for-documents, transparency seal, IMP & UNCAC.
- Home page 2 (`/page/2/`) and deeper pagination.
- Search results page.
- Mobile menu-open state and tablet navigation state.

`routes.csv` records their URLs and reachability status as linked but unchecked.
They are deferred, not dismissed; the captured set already covers every distinct
page template observed so far (home feed, prose institution, directory, listing,
contact, careers, external document).

## Template assessment (interpretation)

Observed page shapes suggest six templates: home/feed, institutional prose,
directory table, procurement listing, static utility page, and the Gazette
document page (a different design system). This is an interpretation from the
captures, to be verified in Phase 02.
