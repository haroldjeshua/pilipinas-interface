# Pilipinas Interface — PROJECT.md

**Status:** Authoritative project definition (Phase 02 · Strategic Realignment).
Supersedes the pre-realignment version. History preserved in git and in
`.agents/docs/PHASES.md` (Appendix: legacy phase record).

## What This Is

Pilipinas Interface (PH-INT) is a design engineering initiative exploring and
enhancing the state of design in the Philippines.

Its mission is to help Filipino designers, frontend developers, independent
builders, and product teams create better digital products through:

- A well-defined, opinionated, modern design system.
- A reusable and thoughtfully engineered React UI component library.
- Practical, reusable interface patterns.
- High-quality interactive documentation.
- Modern design engineering principles.
- Agent-native development workflows.
- Accessible, responsive, and contextually relevant interfaces.

The project is Philippines-first in audience and context, but globally
expandable in architecture, implementation, and distribution.

## Original Motivation

The initiative originated from an observation in 2023.

While helping a family member browse a Philippine government website, the
project owner noticed poor visual presentation, slow loading experiences,
inadequate optimization, and an overall lack of thoughtful user experience.

The original ambition extended beyond aesthetics into:

- Security and citizen data protection.
- Privacy and legal compliance.
- Accessibility and inclusion.
- Performance and infrastructure.
- Data management, archiving, and open data.
- Maintenance and digital community.

This motivation is preserved as the project's historical foundation. It is
particularly relevant to PH.GOV, the flagship implementation (see below).

The central principle is:

**Philippine digital experiences deserve better. Not just better-looking
interfaces, but better-designed, better-engineered, and more useful digital
products.**

## The Problem This Responds To

Anyone building digital things for Filipino users today starts from zero on
decisions that should already have good answers:

- What color systems communicate trust, urgency, or status in a Filipino
  context — without defaulting to flag colors, generic SaaS palettes, or
  accessibility-blind choices?
- How do you structure an address form when barangay/municipality/province
  hierarchies do not map to any off-the-shelf component's assumptions?
- How do you handle Filipino/English code-switching in UI copy without it
  looking like an afterthought?
- What does a disaster alert pattern look like that is urgent without being
  panicked, clear on a low-end Android, and readable in outdoor light?
- What interaction models exist for public information — service status,
  transportation, barangay directories — that do not just copy foreign
  patterns built for different contexts?

Nobody has answered these questions well _and_ published the answer as a
reusable foundation. That gap is what this project exists to fill.

## What This Is Not

- A redesign of existing government websites. Individual redesign concepts
  are not the deliverable.
- A competitor to BetterGov.ph or any other civic tech initiative. BetterGov
  focuses on delivering working services and data access. Pilipinas Interface
  focuses on the foundations those services (and many others) could be built
  on. Complementary, not competing.
- A traditional government design system (a brand rulebook for a single
  institution). This is a shared vocabulary for an entire ecosystem of
  independent builders.
- A framework to install and defer to. Output should be something people
  fork, own, and adapt — not a dependency they are locked into.
- Anything that requires live data, a backend, or ongoing operational
  responsibility to remain useful. The moment a piece of Pilipinas Interface
  needs to be "kept running" rather than "kept documented," it has drifted
  into application territory.

## Audience

**Primary:** Filipino frontend developers, UI/UX designers, independent
builders, students, startups, nonprofits, and civic technologists — people
making digital products that Filipino users depend on.

**Secondary:** Product teams and agencies building for Philippine contexts;
international builders who need a Philippines-first reference or want to
adapt the foundations; AI agents working on PH-INT-based codebases (as
consumers of the same standards, not as first-class users).

**Global expansion strategy:** The architecture does not assume the
Philippines. Localization, regional variants, and sector overrides are
explicitly anticipated in the theme and pattern layers. The Philippines is
the proving ground — where the opinions come from — not a provincial ceiling.

## Target Audience and Goals Are Not Negotiable

Philippines-first is a constraint on _content and defaults_, not on
_engineering quality_. Everything here should be usable by a builder who has
never been to the Philippines; it should just be unusually well considered
for one who has.

## The Ecosystem: PH-INT and PH.GOV

Pilipinas Interface owns the foundations. PH.GOV demonstrates them.

### PH-INT — Foundation

Owns:

- Design foundations (tokens, themes, typography, layout, motion).
- Design tokens and themes.
- React UI components.
- Reusable interface patterns.
- Design and engineering standards.
- Documentation.
- Distribution (packages, registry, copyable source).
- Agent-native capabilities.

PH-INT must remain independently useful. It does not need any single
application — including PH.GOV — to justify its existence.

### PH.GOV — Application (pilipinas.gov)

An independent, unofficial public-service portal concept that demonstrates
the practical application of PH-INT.

Its goal is to explore a simpler, more accessible, understandable, and
coherent way for Filipinos to discover government information and services.

It is **not** an official government website or an authorized government
transaction platform, and must never be presented as one.

PH.GOV consumes PH-INT foundations. Its implementation may reveal gaps and
generate improvements for PH-INT, but it must not dictate the entire
foundation. PH-INT stays independently useful regardless of PH.GOV's fate.

PH.GOV is a future phase of this roadmap (Phase 07), not the present subject
of this repository. It does not live in this repository yet.

## Product Capabilities

Pilipinas Interface provides, in dependency order:

1. **Foundations** — primitive and semantic tokens, light/dark themes,
   typography, spacing, shape, motion, accessibility defaults. (`@pilipinas/themes`)
2. **Components** — thoughtfully engineered React + TypeScript components for
   Philippine-context interface problems. Copyable first; packaged when stable.
3. **Patterns** — documented, reusable solutions to recurring interface
   problems (forms and service flows, public status communication, data and
   directory displays). Patterns solve problems; they are not visual examples.
4. **Documentation** — high-quality interactive documentation that serves
   designers, developers, product teams, contributors, and AI agents.
5. **Distribution** — hybrid: registry + packages + copyable source, matched
   to the maturity of the artifact.
6. **Agent-native workflows** — machine-readable specifications, copyable
   prompts, portable Agent Skills, and eventually MCP resources — layered on
   top of, never instead of, the human experience.

## Philippines-First Positioning

Filipino identity in this project is not a visual motif applied on top of
otherwise generic design decisions. It is the reason certain decisions are
different from what a global design system would produce.

It shows up as contrast ratios calibrated for outdoor visibility, address
input patterns that treat barangay/municipality/province as first-class
structure, UI copy guidance for Filipino/English code-switching, status and
urgency patterns shaped by how Filipinos actually receive emergency
information, and typography informed by bilingual reading rhythms.

Research is part of the deliverable: every token choice and pattern decision
should be traceable to documented reasoning (`apps/site/content/research/`).

## Distribution Strategy

Hybrid, matched to maturity (see `DECISIONS.md` D-002, D-009, D-010):

- **Copyable source** — first. Patterns and components ship as
  copy-and-adapt reference code before they are packaged.
- **Packages** — when a contract is stable and repeated real use justifies
  versioning (`@pilipinas/themes` is pre-release; publish when Phase 04
  foundations are approved and verified).
- **Registry** — when there is a meaningful set of source-distributed
  artifacts worth installing through shadcn-compatible tooling (Phase 06).

No distribution channel ships speculative or unverified artifacts.

## Technical Preferences

- React + TypeScript, strict mode. No unnecessary `any`.
- Semantic HTML and accessible interaction. Accessibility is a baseline.
- CSS Custom Properties as the token contract; Tailwind v4 as the styling
  integration; framework-agnostic variables underneath.
- Composition over configuration; predictable, documented component APIs.
- pnpm + Turborepo monorepo; Next.js + fumadocs for documentation.
- Evaluate existing dependencies before introducing alternatives.
- Avoid overengineering and premature abstraction.

## Explicit Non-Goals

- Not a component library that recreates Button, Card, or Input for their own
  sake. Where the React ecosystem already solves a problem well, integrate
  with it.
- Not a brand rulebook for one institution.
- Not a maintained product with uptime obligations. No live data, no backends,
  no operational responsibility.
- Not an official government service, and PH.GOV must not appear as one.
- Not an AI-first tool. Agents consume the same standards as human
  contributors; AI does not get a private source of truth.
- Not a vehicle for decorative Filipino branding. Identity must improve the
  interface in specific, traceable ways or it does not belong.
- Not a registry/package/template/starter-kit factory ahead of demonstrated
  need (see `DECISIONS.md` and `PHASES.md` for sequencing gates).

## Long-Term Ambition

Pilipinas Interface succeeds when it becomes a natural, optional extension of
the modern React workflow for building for the Philippines — foundations
people build on, patterns people copy, and knowledge people trust — without
anyone needing to know or care that it exists.

Success is measured by how many projects become meaningfully better because
Pilipinas Interface exists, not by how central it becomes. PH.GOV is the
demonstration; PH-INT is the foundation; the community is the point.

## Where Things Live

| Concern                                          | Location                                              |
| ------------------------------------------------ | ----------------------------------------------------- |
| Project identity, philosophy, roadmap, decisions | `.agents/docs/` (authoritative)                       |
| Public documentation content                     | `apps/site/content/`                                  |
| `@pilipinas/themes` source                       | `packages/themes/`                                    |
| Research and experiment source                   | `apps/site/content/research/`, `content/experiments/` |
| Bounded implementation plans                     | `plans/`                                              |
| Execution log                                    | `.agents/docs/IMPLEMENTATION-LOG.md`                  |
| Legacy root `content/`                           | Pending migration (see D-004); do not add to it       |
