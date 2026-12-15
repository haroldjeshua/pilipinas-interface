# Systems Design Studio — OotP PH studio brief

> **Historical, superseded 2026-12-13.** The slug `ootp-ph` was renamed to
> `op-ph`; no `ootp-ph-*` route, theme or entry files remain. Current direction
> is `docs/backlogs/systems-architecture.md`.

Status: Stage B field study, 2026-11-29. Independent design exploration. Not
commissioned by, affiliated with, endorsed by or an official redesign of the
Office of the President. All prototype data must be labelled; no real
integration or official representation is implied.

## Institution and premise

Institution: Office of the President Proper, observed at
`https://op-proper.gov.ph/` on 2026-11-29 through a browser render (direct
fetch returned 403).

Observed mandate (`/mandate-functions/`): respond to the specific needs and
requirements of the President, with six listed core functions covering
management support, consultative and research work, legislation, special
projects, direct services and technical/administration support.

Product premise: an editorial and institutional information experience that
makes the institution, its public communication and its official issuances
easier to understand and navigate. Audience: a member of the public or a
researcher trying to answer "what does this office do?", "what was announced?",
and "where is the original document?".

## Field-study observations

| # | Observed fact | Evidence | Hypothesis, not fact |
|---|---|---|---|
| 1 | The homepage first screen is dominated by a masthead and a rotating carousel of procurement notices (Bid Bulletin, Award Notice, RFQ, Invitation to Bid). An empty `h1` precedes headings whose text is uppercase procurement categories. Pause, previous and next controls exist. | `op-proper.gov.ph/`, browser DOM and screenshot, 2026-11-29 | Procurement notices may be operationally important, but the first screen does not distinguish institutional identity, current communication and administrative notices. |
| 2 | The off-canvas navigation contains 205 links; 50 have no usable `href` or `#`. "News" holds year-labelled holiday pages plus an external PCO news link. "Issuances" links out to Official Gazette. | DOM audit of `op-proper.gov.ph/`, 2026-11-29 | News and documents are not first-class local content journeys; visitors must cross sites to continue. |
| 3 | The mandate page presents six lettered (a)–(f) paragraphs with no visible publication date, source line or document metadata. The page has three `h1` elements, one empty. | `/mandate-functions/`, DOM audit, 2026-11-29 | Formal institutional copy could benefit from an editorial hierarchy, measure and an explicit source/date treatment. |
| 4 | Official Gazette gives issuances a consistent vocabulary: type, number and series, signed date, issuing office, full title, uploaded date, PDF resource, permalink, category and tag. The memorandum-circulars listing offers a search field and visible "Signed on" lines with excerpts. | `officialgazette.gov.ph/2026/11/23/memorandum-circular-no-141-s-2026/` and `/section/laws/executive-issuances/memorandum-circulars/`, 2026-11-29 | This vocabulary can anchor a document scene without inventing metadata. |
| 5 | Accessibility affordances exist: a "Skip to Main Content" link, "Toggle Accessibility Statement" and an accessibility button. The DOM also contains empty-href links, three images with no `alt`, an empty `h1` and uppercase `h2` labels. | DOM audit of OP Proper, 2026-11-29 | Semantic cleanup and clear reading order could improve accessibility, but no WCAG claim is made; no keyboard or assistive-technology walkthrough was performed. |

Scope of the observation: one desktop-like browser viewport (~1000×700), static
DOM inspection and screenshots. No mobile emulation, measured performance,
keyboard walkthrough, screen-reader test or user validation was conducted.
Direct HTTP fetch was blocked (403); browser rendering was used instead.

## Opportunities

1. **One clear front door.** Separate "about the institution", "current
   communication" and "official issuances" so a visitor can choose a path in
   three seconds, instead of meeting a procurement carousel first.
2. **Document discovery with provenance.** Keep type, number, signed date,
   issuing office, original PDF and source link together; label any summary as
   a summary and link to the original publication.
3. **Editorial reading.** Treat mandates, announcements and articles as
   readable long-form content with a real hierarchy, metadata, measure and
   responsive behaviour, while keeping the institution's formal tone.

## Product definition

Primary jobs: understand the institution; discover announcements, news,
resources and official documents; read and navigate institutional and editorial
information.

Scope: five scenes — institutional homepage, news and announcements, editorial
article, memorandum / official document, institutional information. Out of
scope: the full agency website, live data or integrations, real submissions,
official branding or seals, a Systems index redesign, and any second System.

Success criteria: a coherent five-scene narrative; distinct institutional and
editorial expression; no fabricated documents or official claims; reuse of
existing tokens and registry components; identified component gaps with
confirmed vs existing status; honest prototype labels and disclaimer.

## Existing capabilities and component gaps

Reusable now: semantic tokens and type ladder; Editorial type set
(Allo / Redaction / Paper Mono) on the Typography page; `.typeset` prose;
`Badge`, `Banner`, `Breadcrumb`, `Card`, `Table`, `Pagination`, `Accordion`,
`Tabs`, `EmptyState`, `Skeleton`, `Progress`, `Field`, `Input`, `Button`,
`Dialog`, `Sheet`, `ScrollArea`, `Tooltip` and `CodeBlock`; the `Scene`
primitive; `SystemTheme` scoping; `DocsArticle` and `OnThisPage` as site-only
plumbing; `Pagination` guidance for archives.

Confirmed gaps (no component, registry item, docs page or pattern): article
header, article metadata, featured article, news/article row, document
metadata, document detail composition, document actions, figure/caption as a
component, pull quote, related content, editorial sidebar, archive list,
category navigation, print/permalink/share utilities. `OnThisPage` is a
site-only table of contents and `.typeset` styles figures and blockquotes, but
neither is a reusable registry component.

## Assumptions and unresolved questions

- Resolved: OP Proper is the active standalone exploration at `/systems/ootp-ph`.
  The earlier Pilipinas-first document scene was drafted before this brief; its
  nested foundation pages are retained as the pattern this entry follows, and
  the study is published as one page at `/systems/ootp-ph/study`. No second
  System was developed in parallel.
- Memorandum Circular No. 141 s. 2026 is used only as a linkable evidence
  anchor: `https://www.officialgazette.gov.ph/2026/11/23/memorandum-circular-no-141-s-2026/`
  and its PDF `https://www.officialgazette.gov.ph/downloads/2026/11nov/20261123-MC-141-FRM.pdf`.
  Prototype copy must not present invented text as official.
- Visual direction, system slug, theme scope and whether new editorial
  components become shared registry items remain open for Stage C.
