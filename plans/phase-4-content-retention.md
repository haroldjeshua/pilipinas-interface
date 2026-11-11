---
title: Phase 4 content retention and reduction
type: refactor
status: in_progress
date: 2026-09-18
source_commit: ead503e
related_files:
  - apps/site/source.config.ts
  - apps/site/lib/source.ts
  - apps/site/content/docs/index.mdx
  - apps/site/content/docs/how-to-use.mdx
  - apps/site/content/docs/themes.mdx
  - apps/site/content/docs/project.mdx
  - apps/site/content/docs/foundations/themes/(the-system)/token-architecture.mdx
  - apps/site/content/docs/foundations/patterns/index.mdx
  - apps/site/content/research/03-typography-filipino-english.mdx
  - apps/site/content/research/04-ph-address-structure.mdx
  - .agents/docs/research/PAGASA_TCWS_2026.md
tags:
  - phase-4
  - documentation
  - reduction
  - content-audit
---

# Phase 4 Content Retention and Reduction

## Problem Statement

The repository still contains the larger Phase 1-3 documentation catalogue even
though Phase 4 intentionally compiles and exposes only four documentation pages.
Keeping those files as source material is useful, but leaving their status
implicit creates three risks:

1. stale text can be mistaken for current product guidance;
2. unsupported claims can be copied back into public pages; and
3. duplicated implementation guidance can drift from the package contract.

The work is therefore not to restore the old information architecture. It is to
classify the material, extract the small amount that improves the four current
pages, and make the remaining source clearly internal, research-dependent, or
disposable.

## Current State

- `apps/site/source.config.ts:5-13` compiles only Overview, How to use, Themes,
  and Project.
- `apps/site/lib/source.ts:10-24` independently limits public document lookup and
  search to the same four paths.
- `.agents/docs/PHASES.md:370-434` freezes new public pages and requires one
  audited pattern before navigation expands.
- `.agents/docs/DECISIONS.md:78-97` permits old source to remain but explicitly
  says its existence does not justify publication.
- `apps/site/content/docs/` still holds the old catalogue, including stale links,
  superseded roadmap text, draft patterns, and showcase material.

## Prioritized Retention Matrix

### Priority 1: Merge only verified facts into an existing public page

These sources contain useful explanations, but they must be checked against the
current package before any sentence is reused. They do not earn separate routes.

| Source                                                        | Keep                                                      | Destination                                                | Required check                                                                        |
| ------------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `foundations/themes/(the-system)/token-architecture.mdx:6-50` | The primitive -> semantic -> mode-override model          | Condense into `themes.mdx` only where it removes ambiguity | Compare every token name and selector with `packages/themes/src/`                     |
| `foundations/themes/(the-system)/light-and-dark.mdx:6-58`     | Semantic-only dark-mode remapping and supported selectors | `themes.mdx`                                               | Remove claims about provider utilities or behavior not present in the packed artifact |
| `foundations/themes/(the-system)/installation.mdx:6-40`       | Installation and import examples                          | `themes.mdx`                                               | Keep only imports exercised by `test:package`                                         |
| `foundations/patterns/index.mdx:10-16`                        | Draft, validated, and stable maturity definitions         | Internal source until pattern work resumes                 | Align definitions with the evidence gate before any route returns                     |

Do not merge the token architecture page's alert description at
`token-architecture.mdx:52-62`: it calls the generic alert scale a storm-signal
scale, which conflicts with the corrected separation between product alert
tokens and official PAGASA classifications.

### Priority 2: Preserve as internal working evidence

These files contain useful constraints or review criteria, but are not ready to
be treated as public authority.

| Source                                                                      | Valuable material                                                            | Why it remains internal                                                                  |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `content/research/03-typography-filipino-english.mdx`                       | Test both Filipino and English copy; allow wrapping; avoid tiny helper text  | Several quantitative and market-observation claims lack citations                        |
| `content/research/04-ph-address-structure.mdx`                              | PSGC hierarchy, repeated barangay names, stale-data risk, NCR exception work | Counts, hierarchy descriptions, and update cadence require a current PSA source pass     |
| `.agents/docs/research/PAGASA_TCWS_2026.md`                                 | Current five-level TCWS terminology and wind ranges                          | Correctly private primary-source evidence; public use must retain source dates and scope |
| `content/contributing/patterns.mdx` and `content/contributing/research.mdx` | Evidence and review expectations                                             | Contribution routes are deferred; criteria can inform internal audits                    |
| `foundations/themes/(contributing)/contributing-a-theme.mdx:10-30,105-125`  | Context, contrast, dark-mode, and reuse checks                               | Community-theme intake and package expansion are frozen                                  |

Preservation means retaining the source for deliberate editing, not linking it
from public pages or search.

### Priority 3: Research before any reuse

Treat the following material as hypotheses or examples until sources and actual
behavior are checked.

| Area                             | Files                                                                                                               | Required evidence                                                                                                      |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Bilingual typography             | `research/03-typography-filipino-english.mdx`, `reference/localization.mdx`                                         | Linguistic sources, tested copy samples, and removal of unsupported app comparisons                                    |
| Outdoor/device accessibility     | `reference/accessibility.mdx`, `research/01-filipino-digital-context.mdx`, `research/02-color-contrast-outdoor.mdx` | Current device/connectivity sources plus measured contrast and device tests                                            |
| PH address input                 | `research/04-ph-address-structure.mdx`, `foundations/patterns/ph-address-input.mdx`                                 | Current PSA PSGC data, NCR modeling, data-version policy, and keyboard/screen-reader testing                           |
| Public information and urgency   | `research/06-urgency-signaling-ph.mdx`, `research/07-public-info-ia.mdx`, status pattern docs                       | Named primary authorities, explicit source dates, and separation of generic UI semantics from official warning systems |
| Government IDs and service flows | `government-id-input.mdx`, `multi-step-service-flow.mdx`                                                            | Issuing-agency rules, privacy review, current examples, and real-flow testing                                          |

### Priority 4: Archive or delete after extraction

These files add little durable evidence and should not remain as ambiguous
future product promises.

| Candidate                                                                       | Reason                                                                                  |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `content/docs/roadmap.mdx`                                                      | Describes the superseded Phase 4 registry/open-release plan                             |
| `content/docs/future/potential-packages.mdx`                                    | Empty package-expansion placeholder; package work is deferred                           |
| `content/docs/future/wishlist.mdx`, `rfcs.mdx`, `open-ideas.mdx`                | Public backlog surfaces conflict with the internal planning model                       |
| `content/docs/foundations/themes/showcase/*`                                    | Showcase-first material implies maturity that the underlying patterns have not earned   |
| `content/docs/foundations/themes/(expressions)/*`                               | Theme-family expansion is outside the current phase                                     |
| Superseded demo implementations in `theme-showcase.tsx` and `pattern-demos.tsx` | Static or inaccessible examples should be removed when their retained replacement lands |

Deletion should happen only after checking inbound imports and extracting any
verified sentence that is still needed. Do not replace these files with new
archive routes or an archive navigation section.

## Implementation Phases

### Phase 1: Mark source status

1. Add a small internal inventory under `.agents/docs/` that records each legacy
   source's bucket from this plan.
2. Do not add banners or imports to every hidden MDX file; that creates churn in
   material that may be deleted.
3. Treat the four compiled docs as the only documentation product surface.

### Phase 2: Consolidate package guidance

1. Compare `themes.mdx` with the packed artifact and package exports.
2. Pull in only missing, verified explanations from token architecture,
   installation, and light/dark mode.
3. Remove duplicated snippets once the consolidated page is clearer than the
   sources.
4. Run the package verification before accepting documentation claims.

### Phase 3: Audit research used by the first pattern

1. Keep the bilingual-field-label audit paused until the four primary pages and
   current package contract complete review.
2. Classify each claim in research note 03 as sourced fact, tested observation,
   design hypothesis, or unsupported statement.
3. Retain only what the pattern needs: language markup, wrapping behavior,
   readable helper text, and copy testing in both languages.
4. Defer address, public-information, and urgency research until their pattern is
   selected.

### Phase 4: Remove obsolete product promises

1. Delete or relocate the superseded roadmap and future-package placeholders.
2. Remove stale showcase and demo files only when no imports remain.
3. Keep this cleanup separate from first-pattern implementation so regressions
   are attributable.

## Acceptance Criteria

- Public documentation contains exactly Overview, How to use, Themes, and
  Project until a mature artifact justifies another route.
- Search and generated routes do not expose hidden legacy docs.
- Every package path shown publicly passes packed-artifact verification.
- No public text maps generic alert levels to PAGASA TCWS levels.
- Unsupported numerical, demographic, linguistic, or product-observation claims
  are removed, sourced, or explicitly labeled as hypotheses.
- Obsolete roadmap and future-package text cannot be mistaken for current scope.
- The retained internal inventory gives each legacy source one clear disposition.

## Verification

```bash
pnpm test:package
pnpm lint
pnpm test
pnpm --filter site build
pnpm format:check
```

Inspect the generated route list after the site build and confirm that the old
documentation paths remain absent.

## Risks and Mitigations

- **Risk:** useful nuance is deleted with stale pages. **Mitigation:** extract
  verified facts before deletion and keep commits grouped by source family.
- **Risk:** hidden files silently become a second documentation system.
  **Mitigation:** keep one internal inventory and avoid archive navigation.
- **Risk:** package docs drift while being consolidated. **Mitigation:** cite the
  exact export or test that validates each import path.
- **Risk:** research cleanup expands into a general research project.
  **Mitigation:** audit only evidence needed by the selected pattern.
