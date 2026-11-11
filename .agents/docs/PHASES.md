# Pilipinas Interface — PHASES.md

## How to Use This Document

This document governs what gets built, when, and in what order. It also
contains the guardrail framework — the process for deciding whether a new
idea belongs in Pilipinas Interface at all, and if so, where and when.

Read the guardrail section first. It is more important than the phase
plan. The phase plan tells you what to build next. The guardrails tell
you what NOT to build — which, for a long-term open-source project run
by one person with limited time, is the harder and more important
discipline.

---

## The Guardrail Framework

Before any new idea enters a phase, a backlog, or even a content
directory, it must pass through this filter in order. Stop at the first
"no."

### Gate 1 — Is it for builders or for citizens?

Pilipinas Interface builds foundations for people who make digital things.
It does not build products for end users.

- "A token system designers can adopt" → builders. ✓
- "A font directory other devs can reference" → builders. ✓
- "A disaster alert dashboard citizens can check" → citizens. ✗
  (belongs to a project built _with_ Pilipinas Interface, not in it)
- "An election results display" → citizens. ✗
  (the _pattern_ for displaying election results → builders ✓;
  an actual live election display → citizens ✗)

The distinction is: **the pattern belongs here; the product using the
pattern does not.**

### Gate 2 — Does it need to be "kept running"?

If the idea requires live data, a backend, scheduled updates, or ongoing
operational responsibility to remain useful — it is an application, not
a foundation. Applications belong to the projects built on top of
Pilipinas Interface.

- CSS token package → no upkeep beyond versioned releases. ✓
- MDX research note → no upkeep. ✓
- Filipino font directory (static, links to authors' URLs) → periodic
  curation, but no backend, no live data dependency. Marginal — flag it.
- Public transit information pattern → the _pattern_ needs no upkeep. ✓
  An actual transit feed integration → live data dependency. ✗

### Gate 3 — Does it belong inside Pilipinas Interface, or alongside it?

Some ideas are legitimate foundation-layer work but are scoped enough
to warrant their own project — a companion or spin-off — rather than
living inside this monorepo and competing for attention with core phases.

Ask: does this idea have its own distinct audience path, its own visual
identity, its own release cadence? If yes — name it, park it in the
**companion project backlog** (bottom of this document), and revisit
after Phase 2 is stable. It can eventually live under the Pilipinas
Interface umbrella without being inside this repo.

Example: a Filipino free fonts directory is a legitimate resource for
Filipino builders. But it has its own browsing UI, its own curation
scope, and its own maintenance burden. It belongs in the companion
backlog, not in a package here. The typography insight it produces
belongs in `apps/site/content/research/` now, feeding `@pilipinas/themes`
typography guidance.

### Gate 4 — Is this the right phase for it?

Even ideas that pass Gates 1–3 can be premature. The rule: no new
content layer or package is created before the phase that precedes it
has shipped something real and testable.

- No `@pilipinas/patterns` package before at least one pattern is fully
  documented, has reference code, and has been used in at least one real
  context (internal or external).
- No `apps/site/content/experiments/` items promoted to documented patterns before
  they have a documented problem statement and reasoning — not just code.
- No new research notes that don't connect to a current or next phase
  deliverable (exception: notes that directly feed an imminent token or
  pattern decision).

### The "Fresh Idea" Protocol

When a new idea arrives mid-phase (which will happen constantly):

1. Write it down immediately — one sentence, in the **idea inbox** at
   the bottom of this document.
2. Do not open a new branch, file, or package for it yet.
3. At the start of the next natural break (end of a phase, end of a
   session), run it through Gates 1–4.
4. Route it to: current phase, next phase, companion backlog, or discard.
5. If it passes but you're mid-phase: it waits. The current phase is
   the current phase.

The inbox exists so that ideas don't get lost AND don't interrupt flow.
Both losses are real. The inbox solves both.

---

## Dependency Order

The ecosystem follows a conceptual dependency chain:

```
Research → Tokens → Patterns → Templates
```

Each layer can inform the one before it (patterns may reveal missing
tokens; research may be written alongside token work), but nothing gets
_build_ in a downstream layer before the upstream layer is stable enough
to build on.

Ordering guardrails:

- **Tokens are not finalized** before research notes establish baseline
  constraints (device realities, outdoor contrast, typography needs).
- **Patterns are not created** before the tokens they depend on exist
  and are proven in use on the site.
- **Templates are not created** before at least 2–3 patterns exist and
  have been used together in a real context.
- **Packages are not created** before the patterns they would package
  have stabilized through documented use.

---

## Phase 0 — Foundation

**Status: Complete**
**Exit condition: Monorepo is scaffolded, site is deployed, docs are in repo**

### Deliverables

- [x] `.agents/docs/PROJECT.md` — project scope, ecosystem structure, build order
- [x] `.agents/docs/PHILOSOPHY.md` — design values, guiding principles, guardrails
- [x] `.agents/docs/PHASES.md` — this document
- [x] Monorepo scaffold: pnpm workspaces + Turborepo, directory
      structure as defined in `.agents/docs/PROJECT.md` (apps/site, packages/themes,
      content/research, content/patterns, content/experiments)
- [x] `apps/site` — minimal "coming soon" deployment. Not a generic
      placeholder. Communicates what this is, why it exists, that it
      is being built in public. One page, one session to build, no
      elaborate motion beyond a considered entrance. Uses **provisional
      inline tokens** (commented `/* provisional — formalized in Phase 1 */`)
      so the page has visual cohesion without pretending decisions are
      final.
- [x] README.md at repo root — brief, links to public site documentation,
      no hype

### What Does NOT Go in Phase 0

- No formal token architecture — the `@pilipinas/themes` package goes
  in Phase 1. Inline provisional tokens are allowed on the coming-soon
  page as a temporary scaffold.
- No component or pattern work
- No content beyond the foundational docs above
- No social/community infrastructure (Discord, Twitter presence, etc.)
  — build first, announce when there is something to show

---

## Phase 1 — @pilipinas/themes v0

**Status: Complete**
**Exit condition: Token package is installable, documented, and visually
proven on the site with a minimal live example**

### Deliverables

**Research notes (write before code):**

- `apps/site/content/research/01-filipino-digital-context.mdx` — device realities,
  connectivity, browser/OS distribution for Filipino users. This note
  sets the baseline constraints every token decision is made against.
- `apps/site/content/research/02-color-contrast-outdoor.mdx` — contrast ratios
  for outdoor tropical light conditions; why WCAG minimums are a floor,
  not a target.
- `apps/site/content/research/03-typography-filipino-english.mdx` — type scale,
  line height, and font guidance for bilingual Filipino/English
  interfaces. Seeds the typography section of `@pilipinas/themes`.

**Token architecture (`packages/themes/`):**

- Primitive layer: color ramps (neutral, brand, status), spacing scale,
  type scale, radii, motion duration/easing values
- Semantic layer: surface/background roles, text hierarchy roles,
  border/divider roles, status roles (info/success/warning/error),
  urgency/alert roles calibrated for PH emergency context, trust/
  verification indicator roles
- Theme provider: CSS Custom Property output, light and dark mode,
  `data-ph-theme` attribute override hook for future sector theming
- TypeScript types for token contracts
- Tailwind v4 integration (CSS variable-based, not config-based)

**Site (`apps/site`):**

- Token explorer page: live visual proof of the primitive and semantic
  layers. Not a full Storybook — a single, well-designed page showing
  the color system, type scale, and spacing in use.
- First research note published (the digital context note above)

### What Does NOT Go in Phase 1

- No component patterns yet — tokens first, patterns second
- No `@pilipinas/patterns` package created — premature
- No agency or sector-specific overrides yet — generic semantic layer
  first, sector overrides are a Phase 3+ concern
- No icon system — deferred to companion backlog

---

## Phase 2 — First Pattern: Forms and Service Flows

**Status: Complete**
**Exit condition: One complete, documented pattern with reference code
is live on the site and has been used in at least one real context**

### Why Forms First

Forms and service flows have the highest utility across the widest range
of builders in the Philippines: students, startups, nonprofits, civic
tech, internal tools. A Filipino address input alone (barangay →
municipality/city → province → region) solves a real, unsolved problem
that every builder in this ecosystem has hit. This is the pattern that
makes the multiplier hypothesis testable fastest.

### Deliverables

**Research notes:**

- [x] `apps/site/content/research/04-ph-address-structure.mdx` — Philippine
      administrative divisions, PSGC (Philippine Standard Geographic Code)
      structure, common input failure modes in existing implementations
- [x] `apps/site/content/research/05-service-flow-ux.mdx` — multi-step flow patterns
      for public service contexts; progress indication; error handling for
      users unfamiliar with bureaucratic terminology

**Patterns (`apps/site/content/docs/foundations/patterns/`):**

- [x] `forms/ph-address-input` — address field structure, PSGC-aware
      cascade, validation, accessible label handling
- [x] `forms/government-id-input` — common PH government ID types, format
      validation patterns, field guidance
- [x] `forms/multi-step-service-flow` — step indicator, state management
      pattern, back/forward navigation, completion state
- [x] `forms/bilingual-field-labels` — Filipino/English label pattern,
      helper text conventions, error message tone guidance

Each pattern ships with: problem statement, reasoning, reference code
(copy-and-adapt), token usage callouts, and accessibility notes.

**Site:**

- [x] Pattern showcase section: each pattern rendered with description,
      problem statement, token usage table, and accessibility notes on the
      site at `/patterns`, linking to the research notes behind it
- [x] Live demo components for each pattern (`components/pattern-demos.tsx`)
- [x] Token palette preview component (`components/token-palette-preview.tsx`)

**Docs restructure (post-ECOSYSTEM_VISION alignment):**

- [x] Deleted verbose `introduction/` section (philosophy, vision, prerequisites, roadmap)
- [x] Created action-first `get-started/` section with live token preview
- [x] Created `reference/` section (typography, accessibility, localization)
- [x] Converted top-level philosophy/roadmap to single pages
- [x] Moved patterns under `foundations/patterns/`
- [x] Added redirects from old `/patterns/*` routes to `/docs/foundations/patterns/*`

### What Does NOT Go in Phase 2

- No Tier 2 patterns as full pattern docs (public status/alerts) — they exist as theme
  showcases but not yet as proper standalone patterns with problem statements
- No `@pilipinas/patterns` package — still documenting, not packaging
- No data visualization patterns — deferred to Phase 3+
- No templates — premature until multiple patterns exist to compose from
- No reference application scaffolds — premature

---

## Phase 3 — Pattern Expansion and Community Foundation

**Status: Complete**
**Exit condition: At least three pattern categories are documented with
full problem statements; contribution guidelines exist; experiments
section has published content**

### Scope Context

Per ECOSYSTEM_VISION.md, this phase activates the **Implementations**
pillar (Patterns + Registries + Templates) more fully while expanding
**Shared Knowledge** (Research + Documentation + Experiments).

Six Tier 2 showcases already exist as theme demonstrations under
`foundations/themes/showcase/`: disaster-alert, weather-bulletin,
public-service-status, barangay-directory, election-results,
transportation-schedule. These need to be **promoted to proper pattern
docs** under `foundations/patterns/status/` with full problem statements,
reasoning, research citations, and standalone reference code.

### Deliverables

**Tier 2 patterns — public status and information (promote from showcases):**

- [x] `patterns/status/disaster-alert` — urgency levels, visual hierarchy
      for emergency information, PAGASA/NDRRMC naming conventions reference.
      Promoted from showcase with problem statement and research citation.
- [x] `patterns/status/weather-bulletin` — full weather bulletin with PSWS
      signal table, bulletin metadata, and alert token usage. Promoted from
      showcase with research context.
- [x] `patterns/status/public-service-status` — government service open/
      closed/limited status; holiday and suspension patterns using status
      tokens. Promoted from showcase.
- [x] `patterns/status/public-announcement` — (new) layout pattern for
      official announcements, date/source attribution, notice vs. advisory
      distinction.

**Tier 2 patterns — directory and civic data (promote from showcases):**

- [x] `patterns/data/barangay-directory` — LGU information listing with
      trust verification badges, search/filter patterns. Promoted from showcase.
- [x] `patterns/data/election-results` — election results display with
      proportional bars, party affiliation, leading indicators. Promoted from
      showcase.
- [x] `patterns/data/transportation-schedule` — transit schedule display
      with on-time/delayed/cancelled status. Promoted from showcase.

**Research notes:**

- [x] `apps/site/content/research/06-urgency-signaling-ph.mdx` — how Filipinos receive
      and respond to emergency information; signal vs. noise calibration;
      typhoon/disaster communication patterns
- [x] `apps/site/content/research/07-public-info-ia.mdx` — information architecture
      for public-facing government content; reading patterns; scan vs. read
      contexts

**Community infrastructure:**

- [x] CONTRIBUTING.md — how to submit a pattern, what a pattern requires
      (problem statement, reasoning, reference code, research citation)
- [x] Pattern review criteria: what makes a pattern ready to publish vs.
      still experimental (in both `.agents/docs/PHASES.md` Gates and CONTRIBUTING.md)
- [x] Acknowledgments system for contributors

**Site:**

- [x] Experiments section live: a place for published-but-not-yet-patterns
      work that signals the project is active and evolving
- [x] Seed experiment: Kudlit Compositing (Baybayin CSS exploration)
- [x] Restructure docs navigation to surface the pattern catalogue and its
      categories from the foundations section
- Showcase pages stay as token-level demonstrations; pattern pages
  become the authoritative implementation reference

### What Does NOT Go in Phase 3

- No `@pilipinas/charts` or `@pilipinas/maps` packages — deferred until
  a pattern in one of those categories has proven demand through use
- No templates — still premature (needs more patterns to compose from)
- No reference applications — deferred to Phase 4
- No sector-specific overrides in `@pilipinas/themes` until at least one
  external team has tried to adapt the base theme and hit a real blocker
- No `@pilipinas/icons` package — still in companion backlog

---

## Phase 4 — Reduction and Product Clarity

**Status: In progress**
**Exit condition: The public product has four manually audited documentation
pages; navigation exposes only the current project and package; themes clearly
explain their additive role; the documentation shell is neutral, restrained,
and usable on mobile and desktop; no unfinished idea is presented as a shipped
product.**

The previous registry, template, and open-release scope is paused. Adoption
validation remains useful, but it no longer drives expansion while the public
product is unclear.

### 4.1 Freeze

- Stop new public documentation pages and generated copy.
- Stop new package, registry, template, and CLI work.
- Stop adding navigation destinations.
- Preserve deeper planning, research, experiments, and pattern work internally
  without mirroring it in the public information architecture.

### 4.2 Reduce

- Audit public routes and allow only pages with a current artifact or immediate
  use.
- Reduce the docs interface to Overview, How to use, Themes, and Project.
- Keep Research, Experiments, and Patterns as non-routed source material.
- Remove contribution, roadmap, future-package, token-reference, research,
  experiment, and draft-pattern pages from public navigation and search.

### 4.3 Restyle

- Use `oklch(0.89 0 0)` as the light shell's neutral base reference.
- Keep the shell achromatic; use Philippine blue, red, and yellow only as small
  accents or meaningful semantic colors.
- Keep the sidebar sparse, the right table of contents quiet, and the main
  content dominant.

### 4.4 Clarify

The four public documentation pages answer, in order:

1. What is Pilipinas Interface?
2. How does it fit into an existing frontend stack?
3. What does `@pilipinas/themes` add, and how is it used?
4. What exists in the repository now, how is it verified, and what is deferred?

### 4.5 Make Themes Real

- Show the implemented surface system before the token reference.
- Document only install and import paths verified by the packed-package test.
- State explicitly that the package augments existing CSS, Tailwind, and UI
  layers rather than replacing them.

### 4.6 Make the Project Legible

- Keep package and project status synchronized across the site, root README, and
  package README.
- Do not publish Research, Experiments, or Patterns until the four primary pages
  and the current package contract have completed manual review.
- When secondary work resumes, publish one mature artifact, stop, measure, and
  improve it before adding another.

### Deferred Scope

Registry, templates, starter kits, reference applications, new packages, and
additional pattern navigation remain deferred. Reconsider them only after this
phase exits and actual use identifies a specific distribution need.

---

## Companion Project Backlog

Ideas that passed Gates 1–3 but belong alongside Pilipinas Interface
rather than inside it. These are named and parked — not abandoned, not
prioritized. Revisit after Phase 2 is stable.

### Filipino Free Fonts Directory

A curated, browsable directory of free fonts made by Filipino designers
and type foundries. Links out to authors' own pages/repositories — no
hosting of font files. Free tier only (no grifting, no aggregating paid
fonts). For Filipino builders and designers who need a reference that
isn't Google Fonts. Typography insights from curation feed back into
`apps/site/content/research/03-typography-filipino-english.mdx`.

**Why companion, not core:** Has its own browsing UI, curation scope,
and maintenance pattern separate from the token/pattern work.
**Working name:** `tipong-pinoy` or `filipino-type` — TBD.
**Earliest viable start:** After Phase 1 research notes are written
(the typography research directly informs curation criteria).

---

## Idea Inbox

_Drop new ideas here as they arrive. Do not open files or branches for
them yet. Review at next natural break and route through Gates 1–4._

| Idea                                                                      | Date noted        | Gate result | Routed to                                                                                                               |
| ------------------------------------------------------------------------- | ----------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------- |
| Filipino free fonts directory                                             | Phase 0           | Companion   | Companion backlog ↑                                                                                                     |
| Accessibility toolbar (font size / contrast toggle, seen on PH gov sites) | Foundations build | Pattern     | `patterns/accessibility-toolbar` — proposed addition to Phase 2/3 pattern set, demonstrates token system value directly |
| Filipino Icon Library                                                     | Phase 2           | Companion   | Companion backlog ↑                                                                                                     |

---

## Health Check

This is a solo project. No deadlines, no team accountability — which
means the drift risk is inertia, not bad decisions.

**Weekly signal:** At the end of each work session, add a note to the
idea inbox or the phase changelog — even if it's just "no updates,
still active." The exact content doesn't matter. The trace does.

**Two-week rule:** If two consecutive weeks pass with no update of any
kind (not even an inbox entry), the project is paused by default, not
"still in progress." This is not a failure — it is honest. When you
come back, the pause is captured in the changelog and there is no
ambiguity about where things stand.

**How to restart after a pause:** Read `.agents/docs/PROJECT.md` and
`.agents/docs/PHILOSOPHY.md` (30 min). Read `.agents/docs/PHASES.md` (10 min). Check the idea inbox for anything
that aged well. Decide: resume current phase, or re-scope. Update the
changelog with the restart date.

---

## Phase Changelog

| Date        | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phase 0     | Initial PHASES.md written — project vision locked                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Phase 0     | Added dependency ordering, provisional token allowance for coming-soon page, effort cap, health check mechanism — per COMPASS.md resolutions                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Phase 1     | Token architecture built (primitive + semantic + Tailwind v4 integration), research notes 01–03 written, token explorer live at /tokens                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Phase 2     | Research notes 04–05 written, 4 form patterns documented (address input, government ID, service flow, bilingual labels), pattern showcase live at /patterns                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Phase 2     | Docs restructured: removed theory-heavy introduction/, created action-first get-started/, created reference/, moved patterns under foundations/patterns/, added live demo components and token palette preview                                                                                                                                                                                                                                                                                                                                                                                                        |
| Phase 2 → 3 | Phase 2 declared complete. 6 Tier 2 showcase components exist (barangay-directory, disaster-alert, election-results, weather-bulletin, public-service-status, transportation-schedule) — need promotion to full pattern docs. Phase 3 extended to cover pattern promotion + community infrastructure per ECOSYSTEM_VISION.md                                                                                                                                                                                                                                                                                          |
| Phase 3     | Research notes 06 (urgency signaling) and 07 (public info IA) written. 6 Tier 2 patterns promoted from showcases to full pattern docs (status/disaster-alert, status/weather-bulletin, status/public-service-status, data/barangay-directory, data/election-results, data/transportation-schedule). Experiments section seeded (kudlit-compositing). CONTRIBUTING.md review criteria validated. Public announcement pattern created. Acknowledgments system created (ACKNOWLEDGMENTS.md, contributing page, all-contributors spec). Sidebar restructured — Patterns surfaced as top-level category. Phase 3 complete. |
