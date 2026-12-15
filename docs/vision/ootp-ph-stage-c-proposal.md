# Stage C proposal — OotP PH Systems entry and editorial patterns

> **Historical, superseded 2026-12-13.** The slug `ootp-ph` was renamed to
> `op-ph`; `/systems/ootp-ph`, `.system-theme-ootp-ph` and `ootp-ph-*` files no
> longer exist. Current direction is `docs/backlogs/systems-architecture.md`;
> the active entry is `/systems/op-ph`.

Date: 2026-12-01
Status: Implementation reference, reconciled 2026-12-01
Scope: `/systems/ootp-ph`, its nested Foundations and Study routes, and local editorial pattern compositions. Shared Editorial components, LTO and other Systems are out of scope.

This is the durable reference point for Stage C. Earlier work proceeded on conversational approval; this document replaces that gap. It is grounded in the repository as it stands on 2026-12-01, the Studio brief in `docs/vision/ootp-ph-studio-brief.md`, the scene record in `docs/vision/ootp-ph-scenes.md`, and the master context inventory.

## A. Current project state

**Foundations.** `apps/site/app/globals.css` holds the semantic tokens, type ladder, surface scale, appearance themes and system theme scopes. System deltas stay scoped under `.system-theme-<slug>`; the base tokens are untouched. `.system-theme-ootp-ph` declares a light stage in both appearances. The Stage E review scoped the OotP dark remaps to `[data-scene-stage]` and recorded the exception in `docs/backlogs/lint-pilot.md`.

**Components.** `apps/site/components/ui/` held 36 registry items at the time of this proposal; the current count is 37. The generator is `apps/site/scripts/build-registry.mjs`; artifacts under `apps/site/public/r/` are generated only. `lib/component-contracts.ts`, `lib/component-guidance.ts`, `lib/component-catalog.ts`, `lib/docs-nav.ts` and root `SKILL.md` form the convention chain. `npm run check:drift` compares all five with `registry.json`.

**Systems.** `lib/systems/` holds one profile per entry and `SYSTEM_ORDER` sets reading order. `app/systems/page.tsx` renders the gallery through `components/systems/entry-grid.tsx`. Each entry now uses nested layouts: `(entry)` owns the flagship hero through `components/systems/system-entry-hero.tsx`; `foundations` and `study` own their shells and right rails. Page titles follow `{Page} · {System} · Pilipinas Interface`.

**PhilSys entry.** Reference entry with six scenes, seven nested foundation delta pages, `FoundationLab` interactive specimens and the new `FoundationShowcase` illustrations. Its hero is a card composition in the entry layout.

**PhilHealth entry.** In progress. Five scenes and a hero composition. No foundation deltas yet.

**OotP PH entry.** Active studio exploration at `/systems/ootp-ph`, status `in-progress`. Five scenes, one Study page, seven nested foundation pages, scoped typography, sticky left nav and page-specific right rail. Footer actions now navigate; the announcements register is interactive.

**Editorial capabilities already present.** `Scene` chrome, `SystemTheme`, `Badge`, `Button`, `Input`, `Field`, `Table`, `OnThisPage` (site-only), `.typeset` prose, the type ladder, `IconMark`, the icon context with Keyline slots and the copy-button. Component contracts describe what each component owns.

**Accessibility capabilities.** Native buttons and links, visible focus rings, `aria-labelledby` on `Scene`, `aria-pressed` on filters, `aria-live` on the register, `scope="col"` on the Study table, reduced-motion handling in motion labs, and Lighthouse accessibility 1.00 on the entry and Study page. No keyboard or screen-reader walkthrough has been performed; no WCAG claim is made.

**Navigation and layout conventions.** Left nav names pages; right rail names sections on the current page. The Systems gallery uses `EntryGrid`. Dossiers use `EntrySystemShell`. Docs pages use `ComponentArticle` and read their title, install command, guidance and contract from the shared data modules.

**Relevant research.** `content/research/04-psgc.mdx` and `05-service-flows.mdx` cover Philippine geography and service flows. OP Proper observations and Official Gazette evidence are recorded in `docs/vision/ootp-ph-studio-brief.md`. The field study is one desktop-like render, not a validated user study.

## B. Existing capability assessment

| Capability | Classification | Reasoning |
|---|---|---|
| `Scene` chrome | Reuse as-is | Owns the stage, label, caption, footer strip and rule. Its `href` action slot now covers navigation. |
| `Badge` | Reuse as-is | Status labels in the register and document scenes. Text label plus dot; color is never alone. |
| `Button`, `Input`, `Field` | Reuse as-is | Actions and form rows in scenes and component demos. |
| `Table` | Reuse with composition | The Study observations table uses native `table` markup; a registry Table is not required for a static evidence table. |
| `OnThisPage` | Reuse as-is, site-only | Right rail for system entries and docs. Not a registry item. |
| `.typeset` prose and the type ladder | Reuse with composition | Article body composition is a pattern, not a component. |
| `SystemTheme` and scoped CSS | Reuse as-is | System identity stays in the System layer. |
| Article header structure (title, dek, metadata) | Keep local to OotP | One use in this exploration; a second editorial context is needed to establish a stable shared API. |
| Document metadata (type, number, date, office, source) | Keep local to OotP | Official Gazette supplies a useful vocabulary, but a second real use is needed before registry admission. |
| News/article row with index and status | Keep local to OotP | One register use; reuse by another archive remains a hypothesis. |
| Article body composition | Keep System-specific | It is `.typeset`, measure and scoped type, not a distinct component API. |
| Featured article | Defer | No featured article exists in the five scenes; a "Current" circular link is used instead. |
| Figure/caption, pull quote, related content | Keep System-specific or defer | Related links appear once in the article rail. No second use or validated gap. |
| Archive list, category navigation, pagination | Defer | Pagination already ships. The remaining items are not exercised by the five scenes. |
| Long-document and legal-document tooling | Defer | Priority 2 research, not part of this scope. |

## C. Editorial pattern candidates

The field study confirms these structures as useful in the OotP exploration,
but it does not establish shared registry items. The master context inventory
places document and editorial work in a contextual pattern initiative and
requires a real second use before promotion. Keep these structures in the
OotP scene composition for now. The candidate notes below preserve design
questions; they are not approved component APIs or admission sentences.

### 1. `article-header`

**Potential rationale (not approved for registry admission):** Philippine public-service editorial pages may need a title, dek and source line that stay readable and honest on a phone.

- **Purpose:** Open an editorial article with title, optional dek, optional kicker and a source line.
- **Context:** OotP editorial article scene; broader use for advisories, mandates and research notes.
- **Responsibilities:** Semantic `header`, heading level, title/dek rhythm, metadata slot, source link slot. It does not own routing, analytics or the article body.
- **Content structure:** `eyebrow`, `title`, `dek`, `meta`, `source`.
- **API:** slots as children or named props, with `asChild` for the heading level and `className` on the root only.
- **Variants:** `default`, `compact`.
- **States:** no interactive states; `source` may be external.
- **Responsive:** one column; dek capped at 68ch; title uses `text-wrap: balance`.
- **Accessibility:** one `h1` by default through `asChild`; source link has meaningful text and `rel="noopener noreferrer"` when external; no color-only signal.
- **Dependencies:** core runtime only; type scale and semantic tokens.
- **Classification:** OotP composition candidate.
- **Priority:** Deferred pending a second use.
- **Status:** Confirmed local need; shared scope is unproven.

### 2. `document-meta`

**Potential rationale (not approved for registry admission):** Philippine agencies publish issuances with a number, signed date and issuing office, so summaries should remain clearly connected to source records.

- **Purpose:** Present document identity and provenance as one readable block.
- **Context:** OotP memorandum scene and the entry hero preview.
- **Responsibilities:** Document type, number/series, signed date, issuing office, optional summary label, source/PDF/archive links. It does not verify authenticity or fetch documents.
- **Content structure:** `type`, `number`, `signedDate`, `issuingOffice`, `summaryLabel`, `links`.
- **API:** named props for the record fields; `links` accepts an array of `{ label, href }`; `children` for an optional summary.
- **Variants:** `sheet` (rule and single column), `inline` (compact row).
- **States:** no interactive states; link hover/focus only.
- **Responsive:** definition-list styled rows stack on narrow screens; links wrap.
- **Accessibility:** use `dl/dt/dd`; links keep their labels; external links get safe `rel`; the summary label is text, not color.
- **Dependencies:** core runtime, semantic tokens. No new package.
- **Classification:** OotP composition candidate.
- **Priority:** Deferred pending a second use.
- **Status:** Confirmed local need; the Official Gazette vocabulary is a useful pattern input, not proof of a reusable component contract.

### 3. `editorial-row`

**Potential rationale (not approved for registry admission):** Public bodies may need a scannable announcement or issuance row that carries an index, human date and status label without turning a list into a dashboard table.

- **Purpose:** One row in a news, announcement or issuance register.
- **Context:** OotP announcements scene.
- **Responsibilities:** Index, title, metadata line, optional status badge, optional href for the whole row.
- **Content structure:** `index`, `title`, `meta`, `status`, `href`.
- **API:** named props; `href` makes the row a real link; `status` accepts text and an optional Badge color from the fixed set.
- **Variants:** `default`, `compact`.
- **States:** hover, focus-visible, active when linked; static when not.
- **Responsive:** two columns on wide screens, stacked on narrow screens with the index kept fixed-width.
- **Accessibility:** a linked row has one accessible name from its title; index and meta are text; status is a word with a dot, never color alone.
- **Dependencies:** core runtime, `Badge` registry item.
- **Classification:** OotP composition candidate.
- **Priority:** Deferred pending a second use.
- **Status:** Confirmed local need; reuse across archives remains a hypothesis.

### Confirmed gaps that stay System-specific

- **Article body composition:** `.typeset`, type scale, 68ch measure and the OotP side rail. It is a composition pattern; promoting it would duplicate canonical prose docs.
- **Related content rail:** three real source links in the OotP article scene, one use only.
- **Editorial typography and hierarchy:** implemented as scoped type roles in `globals.css`, not a component API.

## D. Editorial pattern prioritization

No shared editorial component is added in this pass. Keep the three structures
in the OotP scene composition and treat the entry as the first document and
editorial pattern study. The other candidates are composition patterns or
deferred, with the reason recorded in §B and §C.

**Priority 1, deferred:** figure/caption, pull quote, related content, editorial sidebar, table of contents, archive list, category navigation, article sharing, permalink utilities. Only related content is exercised once; none has a validated second use.

**Priority 2, backlog only:** long-document navigation, document viewer, legal-document navigation, document comparison, search within document, print composition, citation/reference tools, publication archive enhancements.

## E. Component promotion rules

A **Shared Component** owns reusable behavior, semantics, structure or accessibility justified outside OP. It ships in `apps/site/components/ui/`, gets a registry item, a docs page, a contract, guidance, a catalog entry, a docs-nav item, a `SKILL.md` line, generated artifacts and a clean smoke-install.

A **System-specific composition** owns product context: art direction, scene layout, source links, local interactions and unique presentation. It stays under `components/systems/` or in scoped CSS until a real second use and the admission sentence support promotion.

No component is promoted just because it looks reusable. No canonical component is duplicated inside the System. The current OotP markup stays local until a second use demonstrates a stable shared contract.

## F. OP Proper product scope

**Premise:** an editorial and institutional information experience that makes presidential office information, public announcements, institutional resources and official communications easier to navigate and understand.

**Audience assumption:** a resident or researcher answering "what does this office do?", "what was announced?" and "where is the original document?".

**Jobs:** understand the institution; discover announcements, news, resources and official documents; read and navigate editorial information.

**Content scope:** six observed core functions, three front-door paths, a short issued-circular anchor, a mandate summary, and formal links to history, directory and charter. All illustrative copy is labelled; Memorandum Circular No. 141 s. 2026 is a real evidence anchor with source and PDF links.

**Priority information:** the institution before administrative notices; provenance before summary; source before interpretation.

**Navigation:** left nav names pages; right rail names sections. Scene anchors live only in the right rail.

**Five scenes:** institutional homepage (front door), news and announcements, editorial article, memorandum/official document, institutional information.

**Included:** five scenes, one Study page, seven foundation delta pages, local register interaction, copyable agent brief, independent disclaimer.

**Excluded:** full agency redesign, live data, integrations, real submissions, official branding or seals, other Systems, LTO.

**Constraints:** no fabricated documents or official statements; no WCAG claim; no new global tokens; one icon set; no third-party brand names in public copy.

**Success criteria:** coherent five-scene narrative; distinct editorial expression; grounded research; honest prototype labels; existing foundations reused; local pattern gaps recorded without premature registry promotion.

## G. Art direction proposal

**Character:** authoritative, composed, editorial and contemporary without becoming rigid. The institution is the subject, not a government template.

**Typography:** Redaction for display and document titles with one italic line per headline; Newsreader for long-form body; Paper Mono for references, dates and metadata; Inter for controls. No Allo, no synthesized weights.

**Color:** canvas `#FAFAF8`, ink `#151515`, graphite `#6B6B6B`, line `#E2E2DE`, one oxide `#8C2F2F` for issued states and active rules. One light stage in both appearances. No flag palette, no government blue, no paper texture.

**Composition and layout:** front door splits statement from three numbered paths; announcements use a ruled register; the article uses a reading column with a side rail; the document is a single sheet with an oxide rule; the institution is a three-column index.

**Density and navigation:** generous gaps between numbered sections, 68ch measure, small mono metadata, low-density controls.

**Surfaces:** one paper stage, hairlines, no nested card-in-card, no shadows for depth.

**Editorial hierarchy:** title, dek, body, metadata and source each have one role. Related links sit in the rail, not in the body.

**Imagery:** none. No stock photography and no seal. Contrast comes from type and rules.

**Interaction and motion:** real links and real filter state; hover and focus only; no decorative motion; shared spring tokens unchanged.

**Accessibility:** visible focus, native semantics, text labels alongside status dots, scoped contrast checked with Lighthouse.

## H. Systems dossier and presentation refinement

The entry already uses a fixed hero at the route level, page-level left nav, page-specific right rail, scoped editorial type, and consistent metadata. This proposal keeps that architecture. Targeted refinements only:

- The entry hero is the flagship composition; the dossier body begins with a short direction statement and a link to the Study.
- Foundations use the same shell and richer showcase as PhilSys, so the two document systems read alike.
- The Study owns research, critique and assumptions; the entry owns scenes and direction.
- The Systems gallery stays as `EntryGrid`; only status vocabulary and per-sector gradient backgrounds are used.
- No wholesale design.how copy. Its lesson is the ecosystem of distinct systems, not a layout to reproduce.

## I. Implementation architecture

**Reuse:** `EntrySystemShell`, `SystemEntryHero`, `EntrySystemNav`, `OnThisPage`, `Scene`, `SystemTheme`, `Badge`, `Root Button/Input/Field`, icon context, type scale, `ComponentArticle`, registry generator and smoke harness.

**Proposed files:** OotP entry and scene compositions, the Study route, and this Stage C doc. No shared UI source, component docs page, or registry item is proposed in this pass.

**System-specific implementation:** `components/systems/ootp-ph-entry.tsx`, `ootp-ph-register.tsx`, `ootp-ph-foundations.ts`, the scoped CSS in `globals.css`, the Study route and the entry route layout.

**Shared component changes:** none. The three editorial candidates remain outside the registry and component catalog until a second use supports promotion.

**Data/content:** component demos use neutral civic examples, never official OP text. OP scenes keep their real source links and labelled illustrative copy.

**Interaction:** the OotP register keeps its own state.

**Responsive:** the OotP scene compositions use fluid one-column layouts with fixed-width index slots where needed.

**Accessibility:** native semantics, named links, status text plus dot, visible focus, no color-only signal.

**Testing:** `check:drift`, `tsc`, `lint`, `vitest`, `next build`, and browser review of the System in both appearances. Registry rebuild and smoke-install apply only if a registry item is later admitted.

**Documentation:** the Study records evidence and limitations; the shared component convention chain stays unchanged.

## J. Risks and tradeoffs

| Risk | Relevance | Mitigation |
|---|---|---|
| Overgeneralization from one System | High | Keep the three structures local until another real use demonstrates the contract. |
| Component duplication | Medium | The existing entry owns its markup; do not add parallel shared versions before promotion. |
| Token proliferation | Medium | No new global tokens; OotP values stay scoped. |
| False official affiliation | High | Disclaimer, labelled summaries, source links, no seal and no invented documents. |
| Accessibility claims | Medium | Native semantics and Lighthouse; explicitly state that no keyboard or AT walkthrough was performed. |
| Responsive behavior | Medium | Fixed-width slots and stacking; browser check at the available viewport. |
| Scope creep into LTO or full agency site | Medium | Five scenes only; LTO untouched. |
| Registry drift | High | Update the whole convention chain, regenerate artifacts and run `check:drift`. |
| Performance and maintenance | Low | No new dependencies or shared client state. |
| Systems index churn | Low | Keep `EntryGrid`; no wholesale redesign. |

## K. Implementation sequence

1. **Write and validate Stage C** (this document) against the current repository.
2. **Keep editorial structures local** in the OotP entry and register; do not create unused shared UI sources.
3. **Refine** through product, design, slop and engineering passes.
4. **Verify** with the full gate and browser checks.
5. **Report** actual work against the expected file inventory.

## L. Expected file changes

**Create:** `docs/vision/ootp-ph-stage-c-proposal.md`; the OotP entry and Study artifacts listed below.

**Update:** `components/systems/ootp-ph-entry.tsx`; `components/systems/ootp-ph-register.tsx`; `components/systems/system-entry-hero.tsx`; `docs/vision/ootp-ph-scenes.md` if the component-gap status changes. Registry files and generated artifacts are out of scope.

**Tests:** no new test file is expected; existing `vitest` and `check:drift` cover the guardrails.

After implementation, this inventory must be reconciled with `git status`.

## M. Review criteria

- **Product coherence:** five scenes tell one narrative; institution before notices; provenance before summary.
- **Art direction:** recognizably OotP, not the default foundation with a new font and accent.
- **Visual craft:** hairlines, one stage, no nested cards, no decorative gradients, no shadow pile.
- **Distinctiveness:** different composition per scene.
- **Content hierarchy:** title, dek, body, metadata and source have separate roles.
- **Interaction:** real links, real filter state, no inert controls.
- **Accessibility:** native semantics, named links, status text plus dot, visible focus, Lighthouse 1.00 on reviewed pages.
- **Responsive:** no horizontal overflow; fixed-width slots align; text wraps at narrow widths.
- **Component reuse:** existing registry items are reused where applicable; editorial markup remains local pending a second use.
- **Foundation alignment:** no new global token; OotP values stay scoped.
- **Maintainability:** convention chain consistent; generated artifacts not hand-edited.
- **Implementation quality:** full gate green; smoke-install applies only if a registry item is later admitted.
- **Honest representation:** illustrative copy labelled; real source links present; no WCAG or official claim.

## Decisions

1. OotP PH remains the standalone active System entry. The earlier Pilipinas-first document scene is retained as the nested-foundations pattern.
2. `article-header`, `document-meta`, and `editorial-row` remain local pattern candidates; a second use is required before shared-component admission.
3. Article body, related rail and editorial typography remain System-specific compositions.
4. Priority 1 and 2 items stay deferred until real second use or scoped research.
5. LTO is not started.
6. The Systems index keeps `EntryGrid`; no wholesale redesign.

## Open questions

1. No mobile, keyboard, screen-reader or performance walkthrough has been performed. It remains a known limitation, not a blocker to this implementation.
2. The Stage B field study reports one desktop-like render, not user validation. The proposal does not claim more evidence than that.
3. A second real use outside OotP is required before promoting editorial structures to shared components.
