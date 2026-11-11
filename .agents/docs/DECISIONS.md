# Pilipinas Interface Decisions

This log records significant decisions that future contributors should not
need to reconstruct. New entries supersede old ones explicitly; history is not
rewritten.

## D-001: Ecosystem Layer, Not Framework or Primitive Library

**Status:** Accepted

Pilipinas Interface extends React, Tailwind CSS, and existing component layers
with Philippine-context foundations and implementations. It does not replace
those tools or recreate generic primitives.

**Reason:** Existing projects already solve primitive UI well. The unmet need
is contextual reasoning and implementation for Philippine digital experiences.

## D-002: Copy-and-Adapt Before Packaging

**Status:** Accepted

Patterns ship first as documented reference code. A package is created only
after repeated real use demonstrates that installation and versioning provide
more value than ownership and adaptation.

**Tradeoff:** Adoption is less automatic, but builders retain control and the
project avoids premature compatibility obligations.

## D-003: Themes Own the Initial Token Contract

**Status:** Accepted

Primitive, semantic, typography, spacing, and motion tokens remain within
`@pilipinas/themes`. `@pilipinas/tokens` and `@pilipinas/typography` are not
current packages.

**Reason:** Splitting an already small foundation would add installation and
versioning complexity without demonstrated adopter demand.

## D-004: Live Content Belongs Under the Site Workspace

**Status:** Accepted

`apps/site/content/` is the authoritative source for public documentation,
research, experiments, and contribution guidance. Root `content/` is legacy
material pending a deliberate migration.

**Reason:** The live MDX pipeline already consumes the site-local content. Two
writable content trees create ambiguity and drift.

## D-005: Phase 4 Starts With Adoption Validation

**Status:** Accepted

Phase 4 begins with a deployed companion pilot that genuinely adopts
`@pilipinas/themes` or a bounded, versioned token subset. Registry, template,
CLI, and package expansion decisions follow measured pilot findings.

**Tradeoff:** Broader Phase 4 output is delayed in exchange for evidence about
what adopters actually need.

## D-006: Phase Completion and Pattern Maturity Are Different

**Status:** Accepted

A repository phase is complete when its planned artifacts and infrastructure
exist. Individual patterns can remain `Draft` until they receive real-use or
external review evidence.

Pattern statuses are:

- `Draft`: documented and usable for evaluation; not externally validated
- `Validated`: tested in at least one real context with findings recorded
- `Stable`: validated repeatedly with no known material interface changes

This prevents phase sequencing from implying unsupported maturity claims.

## D-007: Phase 4 Resets to Reduction and Product Clarity

**Status:** Accepted

Phase 4 pauses adoption-led expansion and reduces the public product to four
documentation pages: Overview, How to use, Themes, and Patterns Overview.
Research and Experiments remain supporting top-level work. Deeper foundations,
roadmaps, draft patterns, contribution guidance, and future-package material do
not appear in public navigation or search.

The public interface grows only when a mature artifact gives a new route a
clear job. Existing source material may remain available for internal editing,
but its existence does not justify publication.

**Supersedes:** D-005's sequencing for the current phase. Adoption validation
remains a future evidence gate; it no longer authorizes broader Phase 4 scope
before the reset exit conditions are met.

**Reason:** The generated documentation structure outpaced the project's
tangible output and made each page harder to understand and audit.

## D-008: Core Documentation and Package Before Secondary Work

**Status:** Accepted

The four public documentation pages are Overview, How to use, Themes, and
Project. Research, Experiments, and Patterns remain in the repository as
non-routed source material while the project clarifies its current package,
builder value, repository structure, verification, and maturity.

The root README, package README, site navigation, and public documentation must
describe the same available artifact. A source file or completed draft does not
justify a route.

**Supersedes:** D-007's choice to keep Patterns Overview in the four-page set and
to expose Research and Experiments as supporting top-level work.

**Reason:** Secondary work was competing with the only implemented public
artifact and made the project appear broader and more mature than it is.
