# Phase 08 — System documentation and release readiness

2026-12-24 · consolidation record for the OP PH reassessment.

## 1. What the dossier now contains

| Document | Role |
|---|---|
| `docs/systems/op-ph/SYSTEM.md` | System identity, jobs, principles, scope, lifecycle. Updated 2026-12-24 with route count and direction amendments. |
| `docs/systems/op-ph/DESIGN.md` | Visual and interaction rules. Motion amendment (Apple-style springs on controls) recorded 2026-12-23. |
| `docs/systems/op-ph/INHERITANCE.md` | Inherited, adapted and exception table. Still accurate for palette and type. |
| `docs/systems/op-ph/SITE-MAP.md` | 2026-12-20 crawl and disposition. Superseded in evidence depth by `reassessment/research/`, kept for history. |
| `docs/systems/op-ph/reassessment/` | The full audit trail: Phases 00 to 08, captures, inventories, gap analysis, quality pass, extraction review. |
| `apps/op-ph/README.md` | Consumer discipline and current implemented status. |

## 2. Implemented state (verified 2026-12-24)

- 13 routes in `apps/op-ph`: front door, institution, announcements, mandate
  article, issuances register, MC 141 document, procurement, resources,
  search, careers, contact, accessibility, 404.
- Four-face type direction: Redaction, Cormorant Garamond, Inter, Paper Mono.
- Apple-style spring motion on interactive controls. Paper surfaces stay still.
- Registry primitives in use: `Button`, `Badge`, `Field`, `Input`,
  `ProvenanceNote`, `DocumentMeta`, plus `core`. Base layer carried manually
  in the app until `@pilipinas/base-css` is published and reinstalled.
- Content is copied facts only. Summaries are labelled. No live data.

## 3. Upstream extraction state

| Item | State |
|---|---|
| `@pilipinas/base-css` | Shipped in this branch. Smoke-verified. |
| `@pilipinas/provenance-note` | Shipped, tested, smoke-verified, installed in OP PH. |
| `@pilipinas/document-meta` | Shipped, tested, smoke-verified, installed in OP PH. |
| Archive filter bar pattern | Documented in `EXTRACTION-REVIEW.md`. Pattern page not yet written upstream. |
| Notice entry | OP-local consolidation pending. |
| Archive tile | System-specific. |

## 4. Public entry state

The docs-side entry (`/systems/op-ph`) still presents the five-scene study.
It is honest about being a study, but it no longer matches the standalone
app, which is now the fuller experience. Updating the entry to the new
direction is a follow-up design pass, recorded here rather than rushed.
The Systems gallery already links to the standalone implementation.

## 5. Open items carried forward

- Publish the branch (PR merge), then reinstall `base-css` into `apps/op-ph`
  from the published registry and delete the manual base layer there.
- Write the archive filter bar pattern page upstream.
- Consolidate the three notice-entry shapes inside OP PH.
- Keyboard, screen reader and text-resize verification. Still open.
- Phase 01 gaps: search behaviour on the original site, post-detail
  templates, mobile menu capture.
- Entry page redesign on the docs site.

## 6. Release readiness checklist

| Gate | State |
|---|---|
| OP app builds and type-checks | Pass |
| Site builds, drift guard passes (44 items) | Pass |
| New registry items smoke-installed fresh | Pass |
| New components tested | Pass (7 tests) |
| No fabricated content | Pass by construction (copied facts, labelled samples) |
| Independence disclaimer visible | Pass (announcement bar, footer, metadata) |
| Accessibility verification | Open item, stated on `/accessibility` |
| Paper exploration synced with code | Open. Paper hit its daily MCP limit; code is now ahead |
