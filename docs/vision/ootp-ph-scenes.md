# OotP PH — five scenes

> **Historical, superseded 2026-12-13.** The slug `ootp-ph` was renamed to
> `op-ph`; no `ootp-ph-*` route, theme or entry files remain. Current direction
> is `docs/backlogs/systems-architecture.md`.

Status: Stage D implementation, 2026-11-29, refined after review. Independent
design exploration; not an official Office of the President redesign. Field
evidence and premise are in `docs/vision/ootp-ph-studio-brief.md`.

## Scenes

| Anchor | Label | Decision it demonstrates |
|---|---|---|
| `front-door` | Front door | Institution, announcements and issuances as three paths instead of a procurement carousel |
| `announcements` | Announcements | A short register where status is a word and a dot, with dates in mono |
| `article` | Editorial article | Redaction title, Newsreader body, visible source and reading time |
| `document` | Official document | Number, signed date, issuing office, original PDF and permalink kept together; summary labelled as not official |
| `institution` | Institution | Formal links to history, directory and charter, no official seal |

Each scene keeps the shared `Scene` anchor, footer strip and optional `rule`
footnote, but the identical nested card was removed. The front door uses a
two-column masthead; announcements use a ruled register; the article uses a
reading column with a side rail; the document uses a single sheet with an oxide
rule; the institution uses a three-column index. The paper stage is the only
surface, so the five scenes do not read as the same landscape card repeated.

## Token and type scope

`.system-theme-ootp-ph` declares canvas `#FAFAF8`, ink `#151515`, graphite
`#6B6B6B`, rule `#E2E2DE` and one oxide marker `#8C2F2F`. These light values
are used in both appearances; no dark palette is invented. Base tokens stay
untouched. There is no paper texture and no stock imagery.

Redaction is used for display and document titles, Newsreader for long-form
body, Paper Mono for references and metadata, and Inter for controls. Allo is
deliberately excluded: the Editorial set assigns it a friendly voice that does
not suit an institutional register.

## Prototype data and guardrails

- Memorandum Circular No. 141 s. 2026 is a real, linkable entry from Official
  Gazette, used as an evidence anchor: entry and PDF links are present in the
  document scene.
- All other copy is illustrative and labelled. No document, date, office or
  official statement is invented.
- No seal, campaign mark, official wordmark, default government blue or flag
  palette appears. The disclaimer is on the page.

## Component gaps observed

Confirmed gaps, kept System-local for this pass: article header, article
metadata, featured article, news row, document metadata, document detail,
document actions, figure/caption, pull quote, related content, editorial
sidebar, archive list, category navigation and print/permalink/share. None was
promoted to a registry item; each needs the one-sentence admission rule and a
real second use before that happens.

## Entry structure

The entry shares the document-scene structure with PhilSys. The left nav names
pages — Introduction, Foundations (seven nested delta pages) and Study (one
page). The right rail is page-specific; on the Introduction it lists the five
scenes, and on the Study it lists the brief's sections. The two rails never
repeat the same list. The field study itself is published at
`/systems/ootp-ph/study`; this note tracks the scenes, not the research.

## Review

The Stage E critique is published on the Study page, not as a score. It closed
the inert footer actions, the contrast leak from the light stage and the painted
filter state, and records what remains open: mobile and keyboard validation and
the Tier 0/1 component feedback loop.

## Not in scope

No full agency redesign, no live search or integrations, no real submissions,
no Systems index redesign, no second System.
