# Navigation analysis

2026-12-23 · desktop 1440×900 · mobile 390×844.

## Layers observed

1. **Top utility bar** — `GOVPH` (links to `http://www.gov.ph`), the primary menu,
   `Contact Us`, and an accessibility button.
2. **Masthead** — OP seal, wordmark, Bagong Pilipinas mark, Philippine Standard
   Time clock (updates live).
3. **Utility row** (under the masthead) — Career Opportunities · People's FOI
   Documents (dropdown) · Privacy Policy.
4. **Primary menu** — About OP · Programs and Projects · Issuances · Resources ·
   News · Procurement · Disposal.
5. **Right/side rails and footer** — Recent Posts, search, eGov Super App, GAD
   corner, ISO mark, transparency marks, GOVPH footer iframe.

## Primary menu structure (desktop)

| Item | Children observed | Destination |
|---|---|---|
| About OP | History · Mandate and Functions · Vision, Mission, Core Values · Organization (submenu) · Citizen's Charter · Privacy Policy | Local |
| Organization (sub) | Organization · Organizational Chart · Officials Directory | Local |
| Programs and Projects | IMP & UNCAC | Local |
| Issuances | Administrative Orders · Executive Orders · Proclamations · Memorandum Circulars · Memorandum Orders · Republic Acts · More… | All Official Gazette (external, mostly `http://`) |
| Resources | Civil Service Form 6 · Online Forms · Request for Documents · Transparency Documents | Local |
| News | 2021–2026 Holidays · PCO news releases | Official Gazette + PCO (external) |
| Procurement | Erratum · Invitation to Bid · Bid Documents (sub) · NOA · NTP · NNP · Award Abstract · Postponement · Renewal · Bid results | Local category listings |
| Disposal | Invitation to Bid – Disposal · Bid Bulletin – Disposal | Local |
| Contact Us | — | Local |
| Accessibility | Accessibility Statement · High Contrast · Skip to Content · Skip to Footer | `#` placeholders |

## Observed link integrity

Homepage, 2026-12-23:

- 205 anchors: 142 same-origin, 63 external.
- 24 anchors with no `href`, 25 with `href="#"`.
- Menu parents and "Back" controls are the main offenders: About OP (top item),
  Organization, Programs and Projects, Issuances, Resources, News, Procurement,
  Disposal, FOI, and every accessibility item resolve to `""` or `#`.
- The prior study's "205 links, 50 without a usable href" is confirmed
  (49 today).

## Cross-domain jumps

| From | To | Protocol |
|---|---|---|
| Issuances menu | `officialgazette.gov.ph` | mostly `http://` |
| News → holidays | `officialgazette.gov.ph` | `https://` |
| News → press | `pco.gov.ph` | `https://` |
| GOVPH | `gov.ph` | `http://` |
| FOI sidebar | `foi.gov.ph` | external |
| GAD corner | `gad.op.gov.ph` | external |

The Issuances jump is the most consequential: the institution's own documents
are not hosted or indexed on its domain.

## Duplicate destinations

- `/request-for-quotation/` vs `/request-for-quotation-rfq/`
- `/notice-to-proceed/` vs `/notice-to-proceed-ntp/`
- `/notice-of-awards/` vs `/notice-of-awards-noa/`
- `/op-proper/` vs `/invitation-to-bid/`

## Responsive behavior

- Mobile header collapses to `GOVPH` + `Menu`; masthead compresses; the clock
  remains; the procurement feed starts in the first fold (the carousel is not in
  the first fold on mobile).
- Tablet keeps the full desktop masthead and carousel; the layout is largely
  desktop-like at 768 px.
- The mobile homepage is extremely long (11,534 px at DPR 2).

## Accessibility observations (not a conformance claim)

Present: skip links, an accessibility widget, `aria-expanded` on menu buttons,
landmark structure, keyboard-reachable links.
Problematic: one empty `h1` on the homepage; two or three `h1` on About pages
(one empty); images without `alt`; placeholder `href`s; uppercase procurement
headings as the page's dominant text. No screen-reader, keyboard or text-resize
testing was performed.
