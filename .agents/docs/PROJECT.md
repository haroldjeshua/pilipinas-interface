# Pilipinas Interface — PROJECT.md

## What This Is

Pilipinas Interface is an open-source design and frontend foundation for
Filipino builders — developers, designers, civic technologists, students,
startups, nonprofits, and independent makers.

It is not a product, a portal, a redesign showcase, or a civic tech
application. It is infrastructure: a shared vocabulary, a set of reusable
primitives and patterns, and a body of documented thinking that others can
build on, fork, remix, and eventually outgrow.

The closest analogy is what shadcn/ui became for frontend development — not
a component library to install and defer to, but a foundation that removed
the blank-page problem, established good defaults grounded in real reasoning,
and created a multiplier effect across an entire ecosystem of builders. That
is the shape Pilipinas Interface is trying to take, scoped specifically to
the Filipino digital context.

## The Core Hypothesis

> Improving the foundations of design and frontend development in the
> Philippines creates a multiplier effect across civic tech, startups,
> education, nonprofits, public services, and independent builders.

Success is not measured by how many products Pilipinas Interface builds
directly. Success is measured by how many projects become meaningfully
better because Pilipinas Interface exists — and whether those projects
eventually produce things that were never anticipated here.

## The Problem This Responds To

Anyone building digital things for Filipino users today starts from zero on
decisions that should already have good answers:

- What color systems communicate trust, urgency, or status in a Filipino
  context — without defaulting to flag colors, generic SaaS palettes, or
  accessibility-blind choices?
- How do you structure an address form when barangay/municipality/province
  hierarchies don't map to any off-the-shelf component's assumptions?
- How do you handle Filipino/English code-switching in UI copy without it
  looking like an afterthought?
- What does a disaster alert pattern look like that is urgent without being
  panicked, clear on a low-end Android, and readable in outdoor light?
- What interaction models exist for public information — election results,
  service status, transportation, barangay directories — that don't just
  copy foreign patterns built for different contexts?

Nobody has answered these questions well _and_ published the answer as a
reusable foundation. That gap is what this project exists to fill.

## What This Is Not

- A redesign of existing government websites ("I made DepEd.gov.ph look
  better"). Individual redesign concepts are not the deliverable.
- A competitor to BetterGov.ph or any other civic tech initiative.
  BetterGov focuses on delivering working services and data access.
  Pilipinas Interface focuses on the foundations those services (and many
  others) could be built on. Complementary, not competing.
- A traditional government design system (a brand rulebook for a single
  institution). This is a shared vocabulary for an entire ecosystem of
  independent builders.
- A framework to install and defer to. Output should be something people
  fork, own, and adapt — not a dependency they're locked into.
- Anything that requires live data, a backend, or ongoing operational
  responsibility to remain useful. The moment a piece of Pilipinas
  Interface needs to be "kept running" rather than "kept documented," it
  has drifted into application territory.

## Ecosystem Structure

The ecosystem is organized as a monorepo. Not all packages exist yet —
this is the intended long-term shape, not a build order. Packages get
created when a body of documented patterns is stable enough that
_installing_ it is more useful than copy-pasting it.

```
pilipinas-interface/
├── apps/
│   └── site/              → public-facing site: docs, research,
│                             pattern showcase, experiments, registry
├── packages/
│   └── themes/            → @pilipinas/themes (first real package)
│   └── [future packages as patterns mature and usage warrants]
├── content/
│   ├── research/          → legacy Phase 1-2 source; no new content
│   │                        context, reasoning, and evidence behind
│   │                        every design decision in the ecosystem
│   ├── patterns/          → legacy placeholder; no new content
│   └── experiments/       → legacy placeholder; no new content
└── apps/site/content/     → authoritative public research, patterns,
                             experiments, docs, and contribution guidance
```

**Current packages:**

`@pilipinas/themes` — the token foundation. Three-layer architecture:

- Primitive tokens: raw values (color ramps, spacing, type scale,
  radii, motion durations)
- Semantic tokens: role-based mappings shaped by Philippine-specific
  contexts (status/alert urgency levels, trust/verification indicators,
  outdoor-readable contrast, semantic roles for public information)
- Component tokens: scoped per pattern, referencing semantic tokens

**Planned future packages** (labels only until patterns mature):
`@pilipinas/patterns`, `@pilipinas/icons`, `@pilipinas/maps`,
`@pilipinas/charts`, `@pilipinas/templates`

## Content Layers

**Research** (`apps/site/content/research/`) — the credibility and reasoning layer.
Every token choice, every pattern decision, every accessibility default
should be traceable to a research note. Topics include: device and
connectivity realities for Filipino users, multilingual typography for
Filipino/English, color/contrast for outdoor and low-end screen
conditions, content design for code-switching, PH address/geographic
data structures, urgency and trust signaling in a local context.
Research notes can be published _before_ any code exists.

**Patterns** (`apps/site/content/docs/foundations/patterns/`) — interaction models and information
architecture for Filipino digital contexts. Not a component library.
Patterns are documented with: the problem being solved, the reasoning,
reference code (copy-and-adapt, shadcn-style), and what tokens from
`@pilipinas/themes` are in use. Priority order:

- Tier 1 (start here): Forms and service flows — address inputs,
  government ID validation, multi-step flows, Filipino/English field
  labels. Highest utility across the broadest range of builders.
- Tier 2: Public status patterns — disaster/emergency alerts, service
  availability, public announcement layouts.
- Tier 3: Data and directory patterns — election results, barangay
  directories, transportation information, public procurement display.

**Experiments** (`apps/site/content/experiments/`) — the lab. Motion studies,
typographic explorations, half-formed ideas, things that might inform a
future pattern but make no commitment to being one. Published without
the pressure of being "the answer."

## Monorepo Stack

- **Package manager**: pnpm workspaces
- **Build orchestration**: Turborepo
- **Site**: Next.js 16, TypeScript, Tailwind v4
- **Tokens**: CSS Custom Properties (three-layer architecture)
- **Docs/content**: MDX

## Build Order (Phase Overview — see `.agents/docs/PHASES.md` for detail)

- **Phase 0 — Foundation**: docs, monorepo scaffold,
  `apps/site` as minimal "coming soon" — reflects the visual values
  in `.agents/docs/PHILOSOPHY.md`, not a generic placeholder
- **Phase 1 — `@pilipinas/themes` v0**: primitive + semantic token
  layers, first research notes, theme provider, visual proof
- **Phase 2 — Pattern library begins**: first Tier 1 pattern (forms/
  service flows), fully documented with reference code on the site
- **Phase 3 — Ecosystem growth**: additional patterns, experiments
  become patterns, community feedback shapes priorities
- **Phase 4 — Registry + open-source release**: public pattern
  registry, contribution guidelines, docs site complete

## Governance Principle

Nothing gets added to the ecosystem because "a project like this should
have X." Every addition must answer: what specific blank-page problem
does this solve for a builder in the Philippines, and why does it need to
live here rather than in the project that needed it?

## Relationship to Other PH Civic Tech Work

Pilipinas Interface is not in competition with BetterGov.ph, OpenBayan,
or any other initiative in the Philippine civic tech space. Those projects
build working services and data infrastructure — the "plumbing" of civic
tech. Pilipinas Interface builds the foundations those services (and
countless other projects) could run on. The aim is coexistence and,
eventually, contribution: once this project has something concrete to
point at, it becomes a much easier conversation to have with existing
communities.
