# Pilipinas Interface — DESIGN-SYSTEM.md

**Status:** Authoritative design-system overview (Phase 02 · Strategic
Realignment). Defines scope, architecture, and strategy. Token values, theme
details, and component APIs are specified in Phase 03 specs and implemented in
Phase 04. This document does not freeze those decisions early.

## Purpose

This document answers: what is the Pilipinas Interface design system, what
does it include, what does it explicitly exclude, and how do the pieces fit
together.

## System Scope

Pilipinas Interface is an **ecosystem layer** on top of the modern React
stack — TypeScript, React, a framework (Next.js, Vite, TanStack Start,
others), Tailwind CSS, and a component-primitive layer (shadcn/ui, Base UI,
Radix UI, React Aria). It does not replace any of these.

In scope:

- Design tokens (primitive, semantic, scoped component).
- Light and dark themes.
- Typography, color, spacing, shape, elevation, and motion conventions.
- Accessibility and localization standards.
- Contextual React components and interface patterns.
- Documentation, distribution, and (eventually) agent-consumable artifacts.

Out of scope:

- Recreating generic primitives that the React ecosystem maintains well
  (Button, Input, Dialog, ...). PH-INT integrates with them.
- Brand identity for any single institution.
- A maintained end-user application. PH.GOV is a separate, demonstration
  product (see `PROJECT.md`).
- Framework-specific abstractions beyond narrow integration points.

## Foundational Layers

```text
Research → Tokens → Themes → Components → Patterns → Templates (future)
              │         │         │          │          │
              ▼         ▼         ▼          ▼          ▼
        credibility  contract  behavior   building   solutions
```

Nothing is built in a downstream layer before the upstream layer is stable
enough to build on. Layers inform each other upward (patterns may reveal
missing tokens) but never skip dependencies.

## Token Architecture

Three layers, none optional-to-skip but all deliberately small:

1. **Primitive tokens** — raw values: color ramps (OKLCH), spacing scale,
   type scale, radii, motion durations and easings, (later) elevation.
   Primitives carry no meaning on their own.
2. **Semantic tokens** — role-based mappings over primitives: surfaces,
   text hierarchy, borders, brand, status (info/success/warning/error),
   alert/urgency (advisory → watch → warning → danger), trust indicators.
   Semantic tokens carry meaning and are what applications reference.
3. **Component tokens** — scoped per pattern or component, referencing
   semantic tokens. Created only when a component needs a value that is not
   expressible as a semantic role. Avoid speculative component tokens.

Rules:

- Semantic tokens reference primitives; applications reference semantic
  tokens. Raw values never appear in component or application code.
- Themes remap semantic tokens; primitives stay fixed.
- One source of truth per token. The repository currently contains a
  duplicated token definition (monolith vs modular CSS, see audit §6);
  Phase 03 consolidates to exactly one before any publication.
- Token naming is lowercase, hyphenated, role-based: `--ph-<role>-<variant>`.

## Theme Architecture

- Light default; dark via semantic remap; `data-ph-theme` attribute selects
  the theme; both `data-ph-theme="dark"` and legacy `.dark` are accepted
  where a class-based bridge is unavoidable.
- Primitives are theme-constant. Only semantic roles change per mode.
- `@pilipinas/themes` provides `PhThemeProvider` (optional, next-themes
  based) for React consumers who want system-preference-aware light/dark.
  Plain CSS consumers need no provider.
- Sector/cultural theme variants are an extension point, not part of the
  shipped contract until one is fixed, tested, and documented.
- Dark remaps semantic roles; primitives are constant. Dark brand roles are
  normatively specified in `THEME-SPEC.md` (Phase 04 implements the fix; the
  package's dark mode previously inherited light brand values — an
  implementation gap, now closed in the contract).

## Typography and Color Responsibilities

**Typography** (responsibilities; values in Phase 03):

- Display and heading hierarchy; body and supporting text; labels; code.
- A scale that works for Filipino and English — longer average word lengths,
  comfortable bilingual rhythm, honest line-heights, responsive scaling.
- Inter as the workhorse today; any change requires written reasoning and
  migration of the token contract.

**Color** (responsibilities; values in Phase 03):

- Neutral scale, brand scale (Bughaw), and feedback hues (Pula/Ginto/green).
- Semantic roles for surfaces, text, borders, brand, status, alert, trust.
- Contrast requirements: WCAG AA as floor, 7:1 target ambition for primary
  text, calibrated for outdoor/tropical conditions; color is never the sole
  carrier of meaning for status or urgency.
- No decorative or unsourced color.

## Component Hierarchy

```text
React ecosystem primitives (Base UI / Radix / shadcn)  — not rebuilt here
        ↓  PH-INT integrates, does not recreate
Contextual components (this system)                     — e.g. address field
        ↓  composable, token-driven, accessible
Patterns                                                — e.g. multi-step flow
        ↓  documented interaction solutions
Templates (future)                                      — compositions of patterns
```

Component rules:

- Composition and explicit props over configuration objects.
- Predictable variants and sizes; explicit interaction states.
- Semantic HTML first; ARIA only to fill real gaps.
- Keyboard and focus behavior defined per component, not patched later.
- TypeScript interfaces are the API contract — no `any` escape hatches.
- No component ships without documented API, examples, and tests.

## Pattern Hierarchy

A pattern is a documented solution to a recurring interface problem. It is
not a visual arrangement and not a component.

Taxonomy (flexible, extensible):

- **Discovery** — search, filtering, sorting, navigation, browsing.
- **Forms and workflows** — multi-step forms, data entry, validation,
  confirmation, onboarding.
- **Information** — content hierarchy, detail pages, data presentation,
  status communication, empty/error states.
- **Application layouts** — landing, directory, dashboard, editorial,
  service pages.
- **Contextual patterns** — civic services, business registration,
  financial information, education, enterprise tools. Contextual patterns
  consume shared foundations; no separate design systems per industry.

Pattern maturity: `Draft` → `Validated` (real use, findings recorded) →
`Stable` (repeated validation, no material changes). Drafts are never
presented as shipped or published without evidence (see D-006).

## Documentation Requirements

Every public artifact must provide, at minimum:

- Problem statement and intended audience.
- When to use / when not to use.
- Anatomy, states, responsive behavior, accessibility.
- Working implementation (reference code, not sketches).
- Token and dependency usage.
- Verification path (packed-artifact test for packages).
- Maturity status and honest limitations.

Documentation serves humans and machines from one source: no duplicated
agent-private instructions; where machine-readable specs exist (Phase 06),
they are generated from or consistent with the human docs.

## Accessibility Requirements

- WCAG AA minimum; 7:1 target for primary text; never color-only meaning.
- Keyboard operability and visible focus for every interactive element.
- Reduced-motion support for all non-essential animation.
- Responsive text; 200% zoom usability; low-end screen readability.
- Filipino and English content rendered correctly (`lang` attributes,
  bilingual labels, line-height that accommodates compounding).
- Accessibility is enforced in review and (Phase 04) in automated tests.

## Implementation Conventions

- Design tokens as CSS custom properties; Tailwind v4 `@theme` bindings for
  utility access; React consumes `data-ph-theme` + semantic variables.
- No token value literals in component code; no Tailwind classes that
  smuggle raw values around the token layer.
- New dependencies require explicit justification against existing
  alternatives.
- `apps/site` consumes packages; packages never depend on the site.
- Verification: format, lint, type-check (both workspaces), unit tests,
  `test:package` (packed tarball in a clean project), build.

## Distribution Strategy

Hybrid, maturity-gated (D-002, D-009, D-010):

- **Copyable source** — default for patterns and components. Reference code
  with prerequisites and instructions.
- **Registry** — shadcn-compatible distribution for validated, source-based
  artifacts (Phase 06).
- **Packages** — `@pilipinas/themes` now (pre-release), `@pilipinas/patterns`
  or other packages only when stability and use justify versioning.
- A single artifact never ships twice through two channels without an
  explicit reason.

## Agent Compatibility

Progressive adoption (D-012): human documentation → machine-readable specs
and copyable prompts (Phase 06) → portable Agent Skills → MCP resources →
registry tooling. Agents consume the same standards as humans; no separate
truth; no agent-exempt quality bar.

## Specs Produced in Phase 03

- `DESIGN-PRINCIPLES.md` — eight principles with review questions and a
  conflict-resolution order.
- `TOKEN-SPEC.md` — layers, primitive/semantic/component tokens, naming,
  Tailwind v4 binding, verification gates.
- `THEME-SPEC.md` — light/dark model, normative semantic remap, override
  rules, verification.
- `TYPOGRAPHY-SPEC.md` — Inter / Newsreader / IBM Plex Mono, scale,
  bilingual rhythm, responsive behavior.
- `LAYOUT-SPEC.md` — spacing scale application, breakpoints, containers,
  density, mobile behavior.
- `MOTION-SPEC.md` — durations, easings, states, hierarchy, reduced motion.
- `ICONOGRAPHY-SPEC.md` — Lucide, conventions, exclusions.
- `ACCESSIBILITY-SPEC.md` — WCAG 2.2 AA floor, contrast matrix, localization,
  testing gates.

## Design Intelligence Documents (drafts, 2026-11-12)

- `DESIGN-QUALITY.md` — the two-column review bar (functional vs visual).
- `DESIGN-WORKFLOW.md` — the 10-step loop for design work; visual inspection
  required.
- `SKILLS-MATRIX.md` — skill inventory, classifications, and compositions.
- `references/design/INDEX.md` — curated reference library (link-out).

All four are drafts pending owner review; they instruct the work, they do
not replace the specs or the philosophy.

## What This Document Does Not Do

It defines the architecture, not the final values — specs carry values, and
Phase 04 validates them against rendered specimens. Any divergence between
specs and implementation is tracked in `IMPLEMENTATION-LOG.md`, not silently
tolerated.
