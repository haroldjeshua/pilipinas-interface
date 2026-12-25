# Proposed sitemap

Phase 04 · 2026-12-23 · derives from Phase 01–03 evidence.
This is a proposal for approval, not an implemented structure.

## 1. Design premise

The original site's own structure splits into three different jobs that
currently compete in one feed (IA-1): explaining the **institution**, publishing
**current communication**, and keeping **official documents** findable. The
proposed IA gives each job one place, keeps the procurement stream as a
register rather than a front door, and keeps every document attached to its
real source.

## 2. Proposed tree

Legend:
- **M** modelled locally from verified facts
- **L** link-out index (local page, official source)
- **X** external destination
- **R** reserved / labelled empty state
- **•** already implemented in `apps/op-ph` today

```
/                                   Front door                    • M
├─ /institution                     The office (index)             • M
│  ├─ /institution/history          History                        L (op-proper)
│  ├─ /institution/mandate          Mandate and functions          • M (article)
│  ├─ /institution/vision           Vision, mission, core values   L
│  ├─ /institution/organization     Organization                   L
│  ├─ /institution/chart            Organizational chart           L
│  ├─ /institution/officials        Officials directory            L / M table
│  └─ /institution/charter          Citizen's Charter              X (PDF)
├─ /announcements                  Current communication (register) • M
│  └─ /announcements/[slug]         Announcement / article detail   • M (mandate)
├─ /issuances                      Issuance register              • M
│  ├─ /issuances/types/[type]       Type index (AO, EO, Proc, MC, MO, RA) R/L
│  └─ /issuances/[slug]             Document detail                • M (mc-141)
├─ /procurement                    Procurement notices            • M
│  └─ /procurement/[stage]          Stage index (bid docs, awards, changes, disposal) L
├─ /resources                      Services and documents         R
│  ├─ /resources/foi               FOI documents                  L
│  ├─ /resources/forms             Online forms                   L
│  └─ /resources/transparency      Transparency documents         L
├─ /careers                        Vacancies                      R
├─ /contact                        Contact                        R
├─ /search                         Site search                    R
├─ /accessibility                  Accessibility statement        R
└─ /not-found                      Designed 404                   R
```

Today's app has 7 of these routes; the rest are proposed.

## 3. Primary navigation

One horizontal nav, five items maximum:

`The office · Announcements · Issuances · Procurement · Services`

- **The office** opens the institution index; sub-pages are listed there, not in a hover tree.
- **Announcements** is the current-communication register.
- **Issuances** is the document register with a type index.
- **Procurement** is the notice register.
- **Services** groups FOI, forms, transparency and the charter.

Utilities live in the header's secondary row or the footer, not the primary nav:
`Search · Careers · Contact · Accessibility · Privacy`.

## 4. Secondary navigation

| Context | Secondary nav |
|---|---|
| Institution | In-page numbered index (8 destinations) + source links |
| Announcements | Type filter (all / institutional / notices) + archive by year |
| Issuances | Type chips (AO, EO, Proclamation, MC, MO, RA) + year |
| Procurement | Four lifecycle groups (bid documents, awards, changes, disposal) |
| Resources | Three labelled groups (FOI, forms, transparency) |
| Global | Footer: utilities, source note, disclaimer |

## 5. Responsive navigation strategy

| Viewport | Header | Menu | Search |
|---|---|---|---|
| Desktop (≥ 1024) | Wordmark + primary nav + utility links | Horizontal, no hover-only parents | Inline field or header icon |
| Tablet (640–1023) | Wordmark + menu button + search icon | Sheet/drawer, sections and utilities listed flat | Icon opens search |
| Mobile (< 640) | Compact wordmark + menu + search | Full-height sheet: primary sections, then utilities; institution sublinks as a disclosure inside "The office" | Icon opens a dedicated search view |

Rules: no hover-dependent navigation; every parent is a real link or a
labelled disclosure; one open level at a time; Escape closes; focus returns to
the trigger; no carousel.

## 6. Search and discovery strategy

Four layers, each honest about its scope:

1. **Type indexes** (issuances by type, procurement by stage) for browsing.
2. **Register filters** (client-side, `aria-pressed`, live count) for narrowing.
3. **Search** over the records modelled in this study, labelled:
   "Searches the records in this exploration, not the live government archive."
   No fake backend; if a query has no local result, offer the official sources.
4. **Source handoff** on every record: the official URL and, for PDFs, the file link.

Related content (source rail, related issuance, same type/year) is the fifth
path, kept beside the document rather than in a sidebar of promotions.

## 7. Disposition of original structures

| Original structure | Disposition | Reason (evidence) |
|---|---|---|
| Institutional page set (history, mandate, vision, org, chart, directory, charter) | **Preserve** | Complete and real; the office's identity content (IA-1, UX-2) |
| Procurement category listings | **Preserve** as registers | Real, dated notices; useful when not the front door (P2) |
| Gazette as issuance authority | **Preserve** | It is the official source; the OP cannot replace it (IA-2, UX-3) |
| FOI shelf | **Preserve**, restructure | Real documents, PDF dump today (UX-11) |
| Careers and contact | **Preserve** | Real facts, simple pages (UX-11) |
| Homepage as procurement feed | **Improve** → front door + separate register | No orientation, no h1 (IA-1, UX-1) |
| Institutional prose pages | **Improve** heading hierarchy, date/source, measure | Multiple h1, no provenance (UX-5, UX-9) |
| Officials directory | **Improve** grouping, search, anchors | 14k px table (UX-12) |
| Duplicate notice routes (RFQ, NTP, NOA, ITB) | **Consolidate** | Two URLs per topic (IA-4, UX-10) |
| FOI entry points (utility dropdown + sidebar) | **Consolidate** | Same content, two affordances (IA-7) |
| Resources menu | **Consolidate** into three groups | Mixed intents (IA-6) |
| News section | **Reconsider** | Entirely external; not OP's own content (IA-5) |
| Homepage carousel | **Reconsider / drop** | Broadcast imagery, no orientation (UX-1, P13) |
| Three-column widget rails | **Reconsider** | 50% of the grid for marks and promos (UX-5, UX-14) |
| Hover-only dropdown parents | **Improve** | Placeholder hrefs, touch hostile (IA-3, UX-4) |

## 8. Route-count rationale

A full institutional site of this type easily reaches 40+ routes (17
procurement categories alone). The proposal deliberately keeps the top level to
five sections plus utilities and pushes breadth into indexes. This preserves
the original's completeness without reproducing its flat sprawl.

## 9. Open questions for approval

1. Is `Services` the right umbrella, or should FOI stand alone in the primary nav?
2. Should procurement keep its own top-level section, or fold under Services as a register?
3. Should the prototype model the directory as a local table (M) or link out (L)?
4. Does the implementation phase extend `apps/op-ph`, or rebuild the docs-side dossier first?
