# Phase 01 execution plan

Original website reconnaissance for OP-PH · approved 2026-12-23

Reference site: `https://op-proper.gov.ph/` (and the Official Gazette for the
issuance paths OP links out to). This plan supersedes no prior decision; it extends
the existing evidence in `docs/systems/op-ph/SITE-MAP.md` and the Study page with
stored, re-checkable artifacts.

## 1. Objective

Build a durable, organized evidence archive of the original website as a complete
digital experience: its routes, page types, content hierarchy, navigation, interaction
patterns and visual language. No redesign work happens in this phase.

## 2. Tooling

- `browse` tools driving the real browser (passes the Cloudflare wall documented in
  `SITE-MAP.md`), with `emulate` for viewports and `screenshot` for viewport/full-page
  captures saved into the workspace.
- `browser` (in-app) as fallback if the real browser is unavailable.
- No `curl` / `webfetch` against the OP domain.
- DOM inspection via `eval` (isolated world) for link inventories and computed styles.
- Capture date recorded from the session (2026-12-23).

## 3. Procedure

1. **Open and orient.** Navigate to the homepage. Record title, viewport, landing state.
2. **Enumerate routes.** Collect every same-origin link from:
   - the header and its dropdown menus (closed and open),
   - the homepage body,
   - the footer,
   - `sitemap.xml` / `robots.txt` if reachable.
   Write `routes.csv` with `url, title, section, parent, reachable, notes`.
3. **Classify.** Group routes into: home; about/institution; news; issuances;
   procurement; resources/FOI; contact/careers; utility/transparency; other.
4. **Select representatives.** Tier A (desktop full + above-fold): homepage, each
   About-OP page, one news listing and one item, the issuances landing (Gazette),
   one procurement category list, resources/FOI, contact, careers. Tier B
   (responsive): homepage, one listing, one detail, nav open. Tier C (interactions):
   primary dropdowns, search results, one filtered list.
5. **Capture.** For each, save a screenshot and record metadata. Never overwrite an
   existing file; IDs are stable.
6. **Observe.** Write notes at capture time separating:
   - **Observed** (what is on screen / in the DOM),
   - **Interpretation** (what it likely means),
   - **Recommendation** (held for Phase 02/04, not acted on here),
   - **Unverified** (what could not be checked).
7. **Inventory.** Consolidate:
   - `page-inventory.md` (one row per page: ID, URL, title, category, template guess, status),
   - `website-overview.md` (what the site is, its top-level structure, publishing model),
   - `navigation-analysis.md` (menus, depth, dead links, cross-domain jumps),
   - `content-inventory.md` (content types, metadata, document formats, source attributions).
8. **Limitations.** Anything blocked, timed out, PDF-only or inaccessible is recorded in
   `LIMITATIONS.md`; never filled in from assumption.

## 4. Capture matrix (first pass)

| Group | Desktop 1440×900 | Tablet 768×1024 | Mobile 390×844 |
|---|---|---|---|
| Homepage | fold + full page, nav closed/open | fold + nav open | fold + full + nav open |
| About / institution | all 8 pages, fold + full | one sample | one sample |
| News | listing + one item | — | one sample |
| Issuances (Gazette) | landing + one entry | — | one sample |
| Procurement | one category list | — | — |
| Resources / FOI | landing | — | — |
| Contact / careers | one each | — | — |
| Interactions | dropdowns, search results, filtered list | — | menu |

Target: 20–30 captures. Expand only when a page type is clearly missing.

## 5. Naming and metadata

File: `<viewport>/<ID>-<slug>.<png>` in the maintainer's local research archive (captures left the repo on 2026-12-27; see `research/original-website/LIMITATIONS.md`)
ID scheme: `D` desktop, `T` tablet, `M` mobile, `I` interaction, e.g. `D-HOME-01`.

Every capture records:

```yaml
id: D-HOME-01
page_title: ...
url: https://op-proper.gov.ph/
category: home
viewport: 1440x900
state: default | nav-open | dropdown | search-results | filtered
captured_at: 2026-12-23
file: screenshots/desktop/D-HOME-01-home.png
observations: |
  Observed: ...
  Interpretation: ...
  Unverified: ...
```

The manifest lives in `research/original-website/manifest.csv` (and is mirrored in the
page inventory). Screenshot files are evidence and are never edited.

## 6. Directory layout

```
docs/systems/op-ph/reassessment/
├─ REPOSITORY-AUDIT.md
├─ EXISTING-FOUNDATIONS.md
├─ EXISTING-IMPLEMENTATION.md
├─ TECHNICAL-CONSTRAINTS.md
├─ PHASE-01-PLAN.md
└─ research/original-website/
   ├─ manifest.csv
   ├─ routes.csv
   ├─ page-inventory.md
   ├─ website-overview.md
   ├─ navigation-analysis.md
   ├─ content-inventory.md
   ├─ LIMITATIONS.md
   └─ (screenshots held in the maintainer's local archive, not in the repo)
```

## 7. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Cloudflare challenge blocks the session | Real browser first; if still blocked, hand off to the user and record it |
| Site changes between captures | One session, one date; IDs and URLs recorded |
| Repo bloat from PNGs | WebP/JPEG for full pages where quality allows; PNG for fold captures |
| Interference with the user's browser | Dedicated tab; no form submissions; no downloads without a reason |
| Scope creep into redesign | Notes may recommend, but no redesign is implemented in Phase 01 |
| PDF-only content | Record the link and metadata; do not OCR or invent contents |

## 8. Exit criteria

- Routes enumerated and classified with reachability recorded.
- 20–30 dated captures with complete metadata, saved under the research directory.
- Four inventory documents plus limitations written.
- Every claim in the write-ups traceable to a capture ID, a stored route or the DOM.
- Existing Study/`SITE-MAP.md` claims either confirmed, corrected or marked unverified.
- No redesign work started.
