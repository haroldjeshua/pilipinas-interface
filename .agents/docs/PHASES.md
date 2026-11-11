# Pilipinas Interface — PHASES.md

**Status:** Authoritative roadmap (Phase 02 · Strategic Realignment).
Replaces the legacy Phase 0–4 plan. The legacy record is preserved in the
appendix at the end of this document and in git history.

## How to Use This Document

This document governs what gets built, when, and in what order. It also
carries the operating guardrails — the process for deciding whether an idea
belongs here and when.

The guardrails come first. The phase plan tells you what to build next. The
guardrails tell you what NOT to build — which, for a long-term open-source
project run by one person, is the harder and more important discipline.

## Status Overview

| Phase | Name                                              | Status                                                               |
| ----- | ------------------------------------------------- | -------------------------------------------------------------------- |
| 01    | Repository Audit & Strategic Assessment           | Complete (audit accepted as baseline)                                |
| 02    | Strategic Realignment & Project Constitution      | Complete                                                             |
| 03    | Design System Architecture                        | Complete                                                             |
| 04    | Foundations & Component Library Implementation    | In progress - foundation-complete (visual-QA gate deferred by owner) |
| 05    | Interface Patterns & Documentation Experience     | In progress — groundwork (spec + taxonomy; nothing published)        |
| 06    | Agent-Native Workflows & Hybrid Distribution      | Planned                                                              |
| 07    | PH.GOV Product Discovery, Design & Implementation | Planned                                                              |
| 08    | Case Study, Publication & Community               | Planned                                                              |

## Operating Guardrails

Before any new idea enters a phase, a backlog, or even a content directory,
it must pass this filter in order. Stop at the first "no."

### Gate 1 — Is it for builders or for citizens?

Foundations for people who make digital things, not products for end users.

- "A token system designers can adopt" → builders. ✓
- "A disaster alert dashboard citizens can check" → citizens. ✗
- The distinction: **the pattern belongs here; the product using the pattern
  does not.**

### Gate 2 — Does it need to be "kept running"?

If it requires live data, a backend, scheduled updates, or ongoing
operational responsibility, it is an application, not a foundation.
Applications belong to the projects built on top of Pilipinas Interface.

### Gate 3 — Does it belong inside Pilipinas Interface, or alongside it?

If an idea has its own distinct audience path, visual identity, and release
cadence, name it and park it in the companion project backlog. It can join
the ecosystem later without living in this repo now.

### Gate 4 — Is this the right phase?

Even ideas that pass Gates 1–3 can be premature. No new content layer,
package, registry, or route is created before the phase that precedes it has
shipped something real and testable.

### The Fresh Idea Protocol

1. Write it down immediately — one sentence — in the Idea Inbox (bottom of
   this document).
2. Do not open a branch, file, or package for it yet.
3. At the next natural break, run it through Gates 1–4.
4. Route it: current phase, next phase, companion backlog, or discard.
5. If it passes but you are mid-phase: it waits.

## Dependency Chain

```text
Research → Tokens → Themes → Components → Patterns → Templates
Phase 01 → Phase 02 → Phase 03 → Phase 04 → Phase 05 → (06 distribution)
```

Each layer may inform the one before it, but nothing gets _built_ downstream
before the upstream layer is stable enough to build on.

## Phase 01 — Repository Audit & Strategic Assessment

**Status: Complete.** The audit was performed, reviewed by the project
owner, and accepted as the working baseline (2026-11). Key outcomes:
repository inventoried; docs/code drift catalogued; KEEP/REFINE/REPLACE/
INVESTIGATE matrix produced; distribution and agent-native gaps identified;
Phase 4 freeze context captured. Findings live in the project conversation
and are summarized in `.agents/docs/IMPLEMENTATION-LOG.md`. The audit's
recommendations are not self-executing — they are inputs to Phase 02+
decisions.

## Phase 02 — Strategic Realignment & Project Constitution

**Objective:** a coherent, authoritative project identity; repository
aligned to the new vision. No major implementation in this phase.

**Deliverables** (`.agents/docs/`):

- `PROJECT.md` — authoritative project definition
- `PHILOSOPHY.md` — design and engineering philosophy
- `DESIGN-SYSTEM.md` — system scope, architecture, strategy
- `PHASES.md` — this document
- `DECISIONS.md` — decision log, extended format for D-009+
- `IMPLEMENTATION-LOG.md` — execution record
- `README.md` — updated at root

**Completion criteria:**

- Project identity unambiguous; PH-INT and PH.GOV boundaries unmistakable.
- Mission, audience, scope documented; design and engineering principles
  explicit; agent-native principles defined.
- Roadmap reflects the actual development strategy.
- No conflicting foundational documents remain (AGENTS.md included).

## Phase 03 — Design System Architecture

**Objective:** a deliberate, opinionated, scalable design language before
the component library expands.

**Scope:**

- Research and visual direction (Interfere as primary inspiration; Graphical,
  Knowspace, Office Commun as secondary). Extract principles, never identity.
- Design principles with practical, reviewable implications (clarity,
  restraint, precision, consistency, accessibility, adaptability, contextual
  relevance, purposeful interaction).
- Token architecture finalized: primitive / semantic / scoped component;
  one source of truth (resolve the audit's monolith-vs-modular split).
- Color: palettes, semantic roles, light/dark, interactive states,
  feedback colors, contrast requirements (color never sole carrier of meaning).
- Typography: strategy, hierarchy (display/heading/body/support/label/code),
  responsive scaling, line heights, letter spacing, multilingual rhythm.
- Spacing and layout: scale, containers, content widths, grid, breakpoints,
  density, mobile behavior.
- Shape, elevation, borders: radius conventions, border hierarchy, elevation
  strategy, restrained shadow usage.
- Motion and interaction: duration scale, easings, hover/focus, enter/exit,
  motion hierarchy, reduced-motion support.
- Iconography: conventions, sizing, stroke consistency, usage rules.
- Accessibility and localization minimum standards; Filipino/English handling.
- Technical architecture: CSS variables, Tailwind v4 integration, React
  consumption, token naming, TypeScript conventions, build/validation tooling.

**Deliverables:** `DESIGN-PRINCIPLES.md`, `TOKEN-SPEC.md`, `THEME-SPEC.md`,
`TYPOGRAPHY-SPEC.md`, `MOTION-SPEC.md`, `ACCESSIBILITY-SPEC.md`, updated
`DESIGN-SYSTEM.md`.

**Completion criteria:** the design language is coherent; token layers and
naming defined; theme behavior specified; typography and layout documented;
accessibility and motion standards established; architecture implementable in
the existing React environment; foundations able to support multiple industry
contexts.

## Phase 04 — Foundations & Component Library Implementation

**Objective:** approved architecture → working React + TypeScript
implementation. Correctness, consistency, accessibility, maintainability
over component quantity.

**Scope:** implement tokens, themes, typography, spacing, motion, responsive
behavior (one source of truth — no conflicting token trees); establish
component conventions (anatomy, APIs, variants, sizes, states, composition,
styling, TS interfaces, docs, testing); audit and refine existing components;
develop missing foundational components as use cases demand (actions,
typography, forms, feedback, surfaces/overlays, navigation — candidates, not
a mandate); quality requirements for every component (purpose, documented
API, semantic implementation, tokens, states, keyboard, responsive, naming,
examples, tests); testing conventions (behavior, types, accessibility,
interaction, visual validation in-browser).

**Deliverables:** working foundations; functional theme architecture; initial
component library; component documentation; testing conventions; updated
architecture docs.

**Completion criteria:** implemented output matches approved specs; system is
consistent, usable, and ready for the first real patterns.

## Phase 05 — Interface Patterns & Documentation Experience

**Objective:** components → reusable interface solutions; excellent
documentation experience.

**Scope:** pattern taxonomy (discovery; forms and workflows; information;
application layouts; contextual/industry patterns); a small number of
complete initial patterns (candidates: search and discovery; service or
resource directory; multi-step form or guided workflow — also PH.GOV
preparation); consistent pattern specification format (problem, when to use /
not, anatomy, rationale, responsive, accessibility, content, variations,
implementation, related parts); documentation experience (navigation, search,
foundations exploration, component catalog, pattern library, interactive
demonstrations, source inspection — informative, never overloaded);
documentation as a product for designers, developers, product teams,
contributors, and agents. Preserve valuable existing patterns (per audit:
bilingual-field-labels is the strongest; address input and multi-step flow
are documented but unvalidated) — patterns publish only when mature.

**Deliverables:** pattern taxonomy; pattern specification; initial complete
pattern collection; interactive documentation improvements; component-to-
pattern relationships; updated contributor guidance.

**Completion criteria:** a developer or designer can understand a pattern,
recognize when to use it, inspect its implementation, and adapt it to their
own product.

## Phase 06 — Agent-Native Workflows & Hybrid Distribution

**Objective:** PH-INT useful in AI-assisted workflows without compromising
the conventional human experience.

**Scope:** machine-readable specifications (tokens, themes, components,
patterns, installation, accessibility — simplest format serving humans and
machines); copyable implementation prompts; portable Agent Skills (start
small: phint-design-foundations, phint-component-development,
phint-pattern-authoring, phint-ui-review, phint-accessibility); MCP server
only when there is meaningful functionality to expose (read-only resources,
search/metadata tools, prompts — never arbitrary filesystem access); hybrid
distribution (packages for stable APIs; registry for source-based artifacts
developers own; copyable source for snippets/specs; one channel per
artifact); documentation actions that all have real destinations.

**Deliverables:** machine-readable specs; agent integration docs; initial
useful Agent Skills; copyable prompts; registry architecture and initial
implementation where justified; package strategy; MCP proof of concept if
justified.

**Completion criteria:** a compatible agent can understand PH-INT conventions,
retrieve specifications, and implement components or patterns without guessing —
and a conventional developer can use the system without AI integrations.

## Phase 07 — PH.GOV Product Discovery, Design & Implementation

**Objective:** apply PH-INT to pilipinas.gov — an independent, unofficial
public-service portal concept. Never presented as government-authorized.

**Scope:** product discovery (existing Philippine government sites and
official resources; citizen needs; discovery problems; IA, readability,
mobile, accessibility, performance; authoritative sources only — no
fabricated requirements, procedures, agencies, or integrations; verified
facts vs. illustrative content); product definition (brief, audiences,
problems, use cases, boundaries, IA, content strategy, service taxonomy,
search strategy, journeys, success criteria — citizen needs, not government
org charts); UX direction (search-first discovery; human-readable
information; structured service directory by task/topic/need; guided
journeys; trust and provenance with authoritative links; inclusive access);
initial representative services (passport renewal, national identification,
business registration — researched, limited); visual design (independent
product art direction consuming PH-INT, with documented product-specific
extensions); implementation (actual PH-INT components and patterns;
responsive; accessible; content architecture; search and discovery); product
integrity (clear unofficial-concept identity; authoritative links; source
references and review dates; no sensitive data collection; never simulates
official transactions; never implies endorsement); feedback loop (gaps found
in PH.GOV → evaluate as general vs. specific → promote to PH-INT only when
justified → record the decision).

**Deliverables:** product brief; research and content references; IA; UX
specifications; visual design; responsive implementation; working concept
website; PH-INT integration examples; usability and quality review.

**Completion criteria:** a compelling, understandable, accessible
public-service discovery experience built on PH-INT.

## Phase 08 — Case Study, Publication & Community

**Objective:** the complete foundation-to-implementation story, published
and shared.

**Scope:** case study at harv.computer/writing — "Designing Better Digital
Experiences for the Philippines" (original motivation → problem →
initiative → foundation → design engineering → PH.GOV → product process →
agent-native workflows → results → reflection → what's next); honest,
contemporaneous capture of design explorations, decisions, failures,
iterations, and challenges — no retroactive polish; public presentation
(PH-INT overview, design-system introduction, component and pattern
showcases, PH.GOV demonstration, technical docs, contribution guidelines,
open-source readiness review); community evaluation (Filipino frontend
developers, designers, independent builders, civic tech contributors, local
organizations, open-source collaborators) — no premature community platforms
or governance; useful, accessible, maintainable first.

## Deferred and Future Opportunities

Deferred until the phases before them are stable: templates and starter
kits; `@pilipinas/icons`, `@pilipinas/maps`, `@pilipinas/charts`,
`@pilipinas/templates` packages; reference applications; sector-specific
theme variants; industry-specific pattern collections; npm publication of
`@pilipinas/themes` (decision after Phase 04 verification).

Future opportunities: Filipino Free Fonts Directory (companion project
backlog); additional localization (Cebuano, Ilokano, Taglish research);
low-bandwidth performance budget tooling; accessibility toolbar pattern;
regional design-community contribution pathways.

## Health Check and Drift Prevention

Solo project — drift risk is inertia, not bad decisions.

- **Weekly signal:** add a note to the idea inbox at the end of each work
  session, even "no updates, still active."
- **Two-week rule:** two consecutive weeks with no update means the project
  is paused by default — update the log honestly rather than carry a ghost.
- **Restart protocol:** read `PROJECT.md`, `PHILOSOPHY.md`, this document;
  check the idea inbox; resume, re-scope, or pause deliberately.

## Idea Inbox

_One sentence per idea. Review at natural breaks; route through Gates 1–4._

| Idea                                                | Date noted        | Gate result | Routed to          |
| --------------------------------------------------- | ----------------- | ----------- | ------------------ |
| Filipino free fonts directory                       | Phase 0           | Companion   | Companion backlog  |
| Accessibility toolbar (font size / contrast toggle) | Foundations build | Pattern     | Phase 05 candidate |
| Filipino Icon Library                               | Phase 2           | Companion   | Companion backlog  |

## Appendix A — Legacy Phase Record (pre-realignment)

Preserved for history; not binding under the new roadmap. The full legacy
text lives in git history (see `.agents/docs/PHASES.md` prior to this
rewrite, and baseline commit `10df025`).

### What happened

- **Phase 0 — Foundation.** Monorepo scaffold, coming-soon site, foundational
  docs. Complete.
- **Phase 1 — `@pilipinas/themes` v0.** Primitive + semantic tokens, research
  notes 01–03, theme provider, light/dark. Complete. Produced the package's
  real strengths (packed-artifact verification, dual-mode semantic remap) and
  its known defect (duplicated token sources).
- **Phase 2 — First patterns.** Form/service-flow patterns; docs
  restructured; pattern showcases. Complete. Pattern code was written before
  foundations were proven — a sequencing error corrected later.
- **Phase 3 — Pattern expansion.** Tier 2 patterns promoted from showcases;
  research notes 06–07; experiments seeded (Kudlit Compositing); contribution
  guidelines; acknowledgments. Complete on paper — but no pattern reached
  external validation.
- **Phase 4 — Reduction and Product Clarity.** Emergency scope collapse to
  four public pages after the generated docs outpaced the project's tangible
  output. Executed and committed as the pre-realignment baseline
  (`10df025`). The freeze itself was the right correction at the time; D-009
  supersedes it as the permanent posture. The four-page reduction remains a
  valid checkpoint: publication resumes incrementally, one mature artifact at
  a time (Phase 05).

### Legacy decisions retained

D-001 through D-008 remain recorded in `DECISIONS.md`; D-009 supersedes
D-007 and D-008. Legacy phase terminology ("Phase 4: Reduction") is retained
here for traceability only.

### Legacy changelog

| Legacy phase | Change                                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------------------------- |
| Phase 0      | Docs, monorepo scaffold, coming-soon page                                                                            |
| Phase 1      | Token architecture, research 01–03, token explorer                                                                   |
| Phase 2      | Research 04–05, 4 form patterns, docs restructure                                                                    |
| Phase 2 → 3  | Phase 3 extended per ECOSYSTEM_VISION alignment                                                                      |
| Phase 3      | Research 06–07, Tier 2 pattern promotion, acknowledgments                                                            |
| Phase 4      | Reduction to four public pages; package contract hardened (`verify-package.mjs`); pre-realignment baseline committed |

## Appendix B — The Working Philosophy

Discussion first. Architecture second. Implementation last.

Every phase above assumes that order. When the order is violated, the result
is motion, not progress.
