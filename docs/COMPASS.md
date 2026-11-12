# COMPASS — Keeping Pilipinas Interface On Course

> **Historical (2026-11).** Phase 0 steering document. Much of its advice
> remains sound, but sequencing is now governed by `.agents/docs/PHASES.md`
> (Phase 02–08 roadmap) and identity by `.agents/docs/PROJECT.md` and
> `.agents/docs/PHILOSOPHY.md`. Kept for reasoning, not for order of work.

A steering document to consult when the project drifts. Written in Phase 0
after the vision was clarified from "civic design system for government
websites" to "design and frontend foundation for Filipino builders."

---

## What Changed From the Original Direction

The earlier framing was narrower: a civic design system paired with agency
redesign concepts. The current framing is broader and more durable:

| Old                                  | New                                                                     |
| ------------------------------------ | ----------------------------------------------------------------------- |
| Agency redesigns as proof-of-concept | Patterns as documented, research-grounded reference code                |
| Civic tech portal framing            | Builder foundation (startups, students, nonprofits, devs, govtech)      |
| Component library eventual goal      | Copy-and-adapt patterns + token foundation                              |
| Success = better government websites | Success = multiplier effect across the whole Filipino digital ecosystem |

The old framing was brittle — it depended on one type of output (redesigns)
and one institution type (government). The new framing opens the ecosystem
to any Filipino builder without losing the civic center of gravity. The
specificity of civic/public/nonprofit use cases remains; it is simply no
longer the _only_ use case the project validates against.

---

## Current State Assessment

### Strengths to Preserve

- **Clear analogy model** — shadcn/ui as the reference (copy-and-adapt,
  owned code, not a dependency) makes the design philosophy concrete and
  falsifiable. If a decision doesn't serve this model, reconsider it.
- **Guardrails are explicit** — 5 concrete guardrails in the project context
  (see below). These are the most actionable protection against drift.
- **Research as the load-bearing wall** — The decision that research notes
  can be published _before_ any code means the project can ship credible
  value without writing a single component. This is the key to momentum.
- **Experiments with no commitment** — The `content/experiments/` layer
  removes pressure to be "the answer" every time. This protects against
  perfection paralysis.
- **Stack alignment** — Next.js 15, TypeScript, Tailwind v4, pnpm,
  Turborepo. Matches existing work. No unfamiliar tooling tax.

### Vulnerabilities

- **Zero code on disk** — The project exists entirely as documents.
  Momentum hasn't started. The gap between well-documented idea and working
  project is where most things die.
- **Solo/constrained capacity** — No dedicated researcher, no community
  feedback loop yet. The risk of building in a vacuum is real, even with
  the broader framing.
- **Ecosystem structure is aspirational** — The `content/` directories
  (research, patterns, experiments) and future packages don't exist.
  Translating structure from `.agents/docs/PROJECT.md` to actual files is the first
  concrete test.
- **Pattern quality is the hardest thing** — Unlike code, which compiles or
  doesn't, a "good pattern" is subjective. The project will live or die on
  the quality of its reasoning — not the cleverness of its code.

---

## Skills Loaded & How They Apply

| Skill                           | Role in This Project                                                                                                                                                                                                               |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **baseline-ui**                 | Establishes Tailwind v4 conventions. Enforces z-index scale, accessible component primitives, animation constraints. The coding style guide for `@pilipinas/themes` and all reference code.                                        |
| **emil-design-eng**             | Compound-detail philosophy maps to the project's craft standard. The animation decision framework (frequency, purpose, easing, duration), origin-aware popovers, interruptible transitions — all inform the patterns layer.        |
| **make-interfaces-feel-better** | Concrete micro-detail rules — concentric border radius, font smoothing, tabular numbers, scale-on-press, image outlines. These get baked into pattern reference code. Not optional polish; baseline expectations for a foundation. |
| **fixing-accessibility**        | Non-negotiable for infrastructure. WCAG is a starting condition. Every pattern must pass keyboard navigation, focus management, screen reader, and form error requirements from day one.                                           |
| **vocabulary**                  | Precision in naming matters when defining a shared language for an ecosystem of builders. Helps distinguish badge vs tag, modal vs sheet vs drawer, tooltip vs popover in docs, specs, and code.                                   |

---

## Guardrails (From Project Context)

1. **"If it requires live data or a backend to be useful → it's an
   application, not a foundation. Reject it or defer it."**
2. **"If a package is being created before its patterns are proven through
   real use → wait. Document first, package second."**
3. **"If something is named after a problem it solves for _citizens_ rather
   than a thing it gives _builders_ → pause and reconsider."**
4. **"If a design decision doesn't have a traceable reason specific to the
   Filipino context → it should not be here over any generic solution."**
5. **"Could someone use this and never know Pilipinas Interface exists?
   If yes → it is working as intended."**

These five guardrails are the project's immune system. Guardrail 5 (the
litmus test) is the most important — it distinguishes infrastructure from
brand.

---

## Biggest Risks to Delivery

### 1. Research Without Output

It is possible to write excellent research notes and never produce a
single pattern or token. Research is the reasoning layer, not the
deliverable. The ecosystem needs both.
**Neutralized by:** Alternate between research and code. Every research
note should produce at least one concrete output (a token decision, a
pattern structure) even if that output evolves later.

### 2. Pattern Bloat

Adding patterns because they seem useful rather than because a real
builder needs them. Patterns without demand become dead weight.
**Neutralized by:** The Tier system (Tier 1 = highest utility across
widest range of builders). No Tier 2 or Tier 3 pattern before at least
3 Tier 1 patterns are published and tested.

### 3. Perfection Over Shipping

Spending weeks refining a single pattern's documentation, reference code,
and reasoning when a "good enough" version published early would generate
more useful feedback.
**Neutralized by:** Experiments layer. Not every idea needs to be a
finished pattern. Ship half-baked thinking to `experiments/` — it can
graduate to `patterns/` when it earns it.

### 4. Building Without Feedback

Any foundation designed without the people who will build on it risks
being wrong in ways you can't see.
**Neutralized by:** The first pattern (address input) should be shown to
at least 2-3 real Filipino builders/developers before being finalized.
Not formal research — just honest reactions.

### 5. Scope Creep Via Future Packages

Looking at the list (`@pilipinas/patterns`, `@pilipinas/icons`,
`@pilipinas/maps`, `@pilipinas/charts`, `@pilipinas/templates`) and
treating them as a roadmap rather than aspirational labels.
**Neutralized by:** Guardrail 2. A package does not exist until the
pattern it packages has been stable and used in the wild.

### 6. Token Architecture Before Content

Building the full three-layer token system in isolation before any
research or patterns validate what it needs to express.
**Neutralized by:** The coming-soon page uses inline tokens first. The
`@pilipinas/themes` package is extracted once token needs are understood,
not designed upfront.

---

## Recommended Phase 0 Sequence

1. **Scaffold the monorepo** — pnpm workspace, Turborepo config, basic
   `turbo.json` with build/lint tasks.
2. **Stand up `apps/site`** — Next.js 15 + TypeScript + Tailwind v4
   skeleton. Deployable immediately.
3. **Create content directory structure** — `content/research/`,
   `content/patterns/`, `content/experiments/` as MDX-ready folders.
4. **Build the coming-soon page** — Visually reflects the values in
   `.agents/docs/PHILOSOPHY.md` (warm minimalism, dark-leaning, motion-considered).
   Uses real design tokens inline or as CSS custom properties.
5. **Publish first research note** — something concrete and useful even
   without code. Device realities for Filipino users, or the address
   form problem. Proves the content pipeline works.
6. **Generate primitive tokens** — Color ramps, type scale, spacing/
   radii/motion scales. As CSS custom properties in `packages/themes`.
7. **Define initial semantic tokens** — Surface, text, border, accent,
   status signals, civic-specific roles.

### What Phase 0 is NOT

- Building components beyond what the coming-soon page needs
- Designing the full token explorer or pattern registry UI
- Writing complex theme switching logic
- Starting on `@pilipinas/patterns` as a package
- Researching Tier 2 or Tier 3 patterns

---

## Anti-Patterns to Avoid Entirely

| Anti-Pattern                                                                     | Why It Kills the Project                                                                                                                                                             |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Building the token system before any research validates what it needs to express | Tokens become abstract, unused, and wrong in ways you won't discover until a pattern fails against them                                                                              |
| Adding patterns without documented reasoning                                     | Without the "why," patterns are just opinions. Builders can't argue with, fork, or improve opinions they don't understand.                                                           |
| Treating future packages as a build roadmap                                      | The `@pilipinas/*` labels are placeholders. Creating any of them before patterns prove the need leads to maintainance debt, not value.                                               |
| Polish-first over substance-first                                                | A beautifully designed pattern registry with shallow reasoning is worse than an ugly page with honest research. Substance compounds; polish is superficial if the reasoning is weak. |
| Using "accessibility" as a checklist                                             | WCAG checkmarks without reasoning calibrated to Filipino conditions (outdoor tropical light, low-end Android, slower connections) misses the point.                                  |
| Making everything an installable package                                         | shadcn succeeded because you _copy_ the code. If everything gets packaged, the project becomes a dependency people defer to instead of a foundation they build from.                 |
| Filipino identity as decoration                                                  | Flag colors, tropical motifs, heritage patterns applied as skin without functional purpose. Identity must show up as traceable decisions — not as surface decoration.                |
| Shipping patterns without showing them to real builders                          | The project exists to serve builders. If no builder has ever given feedback on a pattern, that pattern is unvalidated.                                                               |

---

## The Substance Test

For every decision, ask in order:

1. **Does this solve a specific blank-page problem that a real Filipino
   builder faces?** — Not "this seems useful," but "who exactly needs this
   and what do they make differently because it exists?"
2. **Is the reasoning documented well enough that someone who disagrees
   can make a better version, not just ignore it?** — Without this,
   the output is decoration, not infrastructure.
3. **Could someone use this and never know Pilipinas Interface exists?**
   — The litmus test from the guardrails. If the answer is yes, it is
   working as intended. If the answer is no, the project is becoming
   the story, not the foundation.

---

## Lessons Learned

### Vercel + Turborepo: Trust Auto-Detection

Vercel's auto-detection for Next.js within a Turborepo monorepo works
correctly by pointing **Root Directory** at the app workspace
(`apps/site`) and using `next build` as the build command. Do not
override this to `./` with `turbo run build` — Vercel checks the Root
Directory's `package.json` for framework detection, and the root
`package.json` does not list `next`. The auto-detected approach handles
dependencies just fine for Phase 0–1; package-level build ordering
becomes relevant only when `packages/themes` has a build script.

---

## When to Come Back Here

- Before adding a new package, dependency, or top-level directory
- When the project has been quiet for 2+ weeks without a published
  output (research note, pattern, experiment)
- When you catch yourself saying "a project like this should have X"
- When aesthetic preference and documented reasoning disagree
- When a design decision has no Filipino-context-specific reason
- Any time the substance test feels hard to answer honestly
