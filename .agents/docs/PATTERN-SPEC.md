# PATTERN-SPEC.md — Pattern Specification & Maturity

**Status:** DRAFT (2026-11-12, Phase 05) — for owner review.
Authoritative for what a PH-INT pattern is, how it is documented, and when
it may be published. Enforces `DECISIONS.md` D-006, D-015 and the
`patterns.mdx` publication rule (specific PH-context problem + working
reference code + accessibility review + accurate terminology + real-use
evidence).

## What a Pattern Is

A pattern is a documented, reusable solution to a recurring interface
problem. It is not a component, not a visual example, not a template.
Components serve patterns; patterns serve people solving a real problem.

Every pattern declares:

- **Problem** — the specific blank-page problem; who faces it, how often,
  and what the failure mode is when improvised.
- **Audience** — which builders (civic tech, startups, internal tools, …).
- **When to use / when not to use** — including "just use shadcn/ui" cases.
- **Anatomy** — parts, states, slots; what is required, optional, ignored.
- **Design considerations** — layout, hierarchy, density, Filipino/English
  handling, disambiguation of same-name entities (e.g., "Cebu" city vs
  province).
- **Responsive behavior** — 320/360/414/768/1024/1280; what collapses, what
  scrolls, what hides (nothing critical).
- **Accessibility** — keyboard model, accessible names, announcements,
  contrast (see `ACCESSIBILITY-SPEC.md`), reduced-motion path.
- **Content requirements** — tone, bilingual copy with `lang`, maximum
  lengths, error message register.
- **Variations** — supported variants and when each applies.
- **Implementation** — copy-and-adapt reference code; token usage table;
  dependencies (`@pilipinas/themes` version); verification command.
- **Related** — related patterns, components, research notes.
- **Maturity + evidence** — `Draft` (documented, unvalidated) / `Validated`
  (used in ≥1 real context, findings recorded) / `Stable` (repeated
  validation, no material interface changes).

## File & Format Conventions

- Prose in MDX under `apps/site/content/docs/foundations/patterns/` with
  frontmatter: `title`, `status: draft|validated|stable`, `date`,
  `depends-on` (theme version), `research` (linked note).
- Reference code in the pattern file (MDX `export` blocks) or
  `apps/site/components/patterns/` when substantial; both are
  copy-and-adapt quality, both carry the same contract.
- Tests for demo components colocate under `__tests__/`.
- Nothing links to a pattern that does not exist yet — forward references
  are allowed only as "Planned" tables without hrefs.

## Publication Gates (before ANY route/nav/search exposure)

1. Problem statement traceable to a research note or recorded observation.
2. Reference code runs and renders (tests green; browser-checked by
   owner or agent-with-browser).
3. Accessibility review done (labels, keyboard, focus, contrast; NVDA or
   equivalent spot check where possible).
4. Terminology verified against primary sources (e.g., TCWS not PSWS;
   "municipal/city" per PSGC).
5. **Real-use evidence or an owner-approved explicit exception** —
   Drafts may merge internally; they may not appear publicly.

## Initial Candidates (ranked)

| Candidate               | Status today                     | Gap to publishable                                     |
| ----------------------- | -------------------------------- | ------------------------------------------------------ |
| Bilingual field labels  | Code + tests done; unrouted      | Real-use pilot (required)                              |
| PH address field        | Component + tests done; unrouted | PSGC data strategy (injected for now); pilot           |
| Multi-step service flow | Documented; demo exists          | Browser QA; a11y pass; pilot                           |
| Search & discovery      | Not started                      | Build from research 07 + component layer (Phase 05/06) |
| Directory (barangay)    | Showcase only                    | Needs pattern authoring from scratch; low priority     |

## Anti-Patterns (reject on sight)

Patterns that exist only because "a library should have one"; patterns
without a Filipino-context reason; patterns claiming official-government
status; patterns whose code diverges from their docs; patterns that
duplicate a well-maintained ecosystem answer.

## Governance

Patterns graduate in git through PR review (see `CONTRIBUTING.md`);
maturity transitions (`Draft → Validated → Stable`) require recorded
evidence in `.agents/docs/IMPLEMENTATION-LOG.md`. Demotions (a pattern
fails in the field) are recorded the same way — honesty over momentum.
