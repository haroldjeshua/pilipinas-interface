# Pilipinas Interface Decisions

This log records significant decisions that future contributors should not
need to reconstruct. New entries supersede old ones explicitly; history is not
rewritten.

D-009 and later use the extended format: context, problem, options
considered, decision, rationale, consequences, status. Earlier entries retain
their original lighter format; their substance is preserved, not edited.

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

---

## D-009: Phase 02–08 Roadmap Supersedes the Indefinite Phase 4 Freeze

**Date:** 2026-11-11
**Status:** Accepted
**Context:** The Phase 01 audit accepted an uncommitted "Reduction" working
tree as its baseline. That work correctly reduced an outpaced generated docs
surface to four public pages, but it was scoped as an emergency correction, not
as a permanent posture. The 2026-11 realignment brief defines a new roadmap
(Phases 02–08) that culminates in foundations, a component library, patterns,
distribution, PH.GOV, and publication.
**Problem:** D-007 and D-008 describe the reduction as the destination. Left in
place, they contradict PHASES.md, DESIGN-SYSTEM.md, and this entry — exactly
the "no conflicting foundational documents" failure Phase 02 exists to prevent.
**Options considered:** (a) keep D-008 as governing and treat the brief as
incompatible; (b) treat the brief as governing, supersede D-007/D-008
explicitly, keep the freeze artifacts as a valid checkpoint; (c) delete the
freeze rather than supersede it.
**Decision:** (b). Phase 4's reduction is recorded as completed pre-realignment
work and committed as baseline `10df025`. Public artifacts resume publication
incrementally, one mature artifact at a time, under Phase 05 gates. D-005's
adoption-validation gate is retained as a future evidence requirement, not as a
current-phase constraint. The D-007/D-008 naming discrepancy (Patterns Overview
vs Project) is historical and resolved by this entry's adoption of Project as
the four pages' frame.
**Rationale:** (a) guarantees drift; (c) destroys valid, recent, correct work
and its audit value. Preservation beats rewriting.
**Consequences:** PHASES.md and DESIGN-SYSTEM.md are authoritative;
ARCHITECTURE_POSITIONING.md and legacy Phase 4 text carry deprecation notices
or move to the legacy appendix. The four-page site may remain as-is until
Phase 05 re-publication gates are satisfied.

---

## D-010: Hybrid Distribution Confirmed, Maturity-Gated

**Date:** 2026-11-11
**Status:** Accepted
**Context:** The realignment brief confirms hybrid distribution
(packages + registry + copyable source). The repository's pre-existing
decisions (D-002, D-003) defer packaging until repeated real use justifies it.
**Problem:** "Hybrid" could be read as "ship everything through every channel
now," which would spend effort on registry metadata and npm releases ahead of
any validated artifact.
**Options considered:** (a) implement registry + packages immediately;
(b) hybrid as the destination with per-artifact channel selection and maturity
gates; (c) packages only.
**Decision:** (b). Channel selection per artifact: copyable source by default;
package when a contract is stable and verified (`@pilipinas/themes` is
pre-release, tarball-verified by `scripts/verify-package.mjs` but unpublished
— publication decision after Phase 04); registry when there is a meaningful
set of validated source artifacts (Phase 06). An artifact never ships through
two channels without an explicit reason.
**Rationale:** Matches D-002's economics; satisfies the brief's distribution
goal; keeps premature abstraction and duplicate-maintenance costs at zero.
**Consequences:** No registry exists yet; no package is published to npm.
`verify-package.mjs` and the exports contract remain the release gate for
`@pilipinas/themes`.

---

## D-011: PH.GOV Boundary and Placement

**Date:** 2026-11-11
**Status:** Accepted
**Context:** The brief designates PH.GOV (pilipinas.gov) as flagship
implementation and unofficial public-service concept. No PH.GOV material exists
in the repository. The audit found the concept undocumented internally.
**Problem:** Without an explicit boundary, PH.GOV needs could silently dictate
PH-INT's foundations, or the concept could be mistaken for an authorized
government service.
**Options considered:** (a) build PH.GOV inside this repo now; (b) defer all
PH.GOV work to Phase 07 with PH-INT kept independently useful; (c) create a
separate repo immediately.
**Decision:** (b) now; (c) may be revisited at Phase 07. PH.GOV is a future
roadmap phase, consumes PH-INT, may feed improvements back into PH-INT, but
must not dictate the foundation. PH.GOV must never present itself as
government-authorized, must link authoritative sources, distinguish verified
from illustrative content, and never simulate official transactions.
**Rationale:** PH-INT is the asset the community benefits from; PH.GOV is proof.
(c) prematurely creates a second source of truth and splits attention.
**Consequences:** PH.GOV appears in PROJECT.md and PHASES.md as a bounded
future phase (07). No PH.GOV code, content, branding, or routes are added
before Phase 07.

---

## D-012: Agent-Native Progressive Adoption Order

**Date:** 2026-11-11
**Status:** Accepted
**Context:** The brief defines the progression: human documentation →
machine-readable specifications and copyable prompts → portable Agent Skills
→ MCP resources/tools/prompts → registry and development-tool integrations.
The audit found zero agent-native artifacts in the repo today (AGENTS.md only).
**Problem:** Building Skills or MCP first would hard-code unproven conventions
and create duplicate instructions that drift from the docs.
**Options considered:** (a) MCP/Skills now; (b) llms.txt-style specs + copyable
prompts as Phase 06 stage 1, Skills next, MCP and registry tooling after real
workflows justify them; (c) defer all agent work indefinitely.
**Decision:** (b). No phase before 06 implements agent artifacts beyond
AGENTS.md hygiene. When Phase 06 starts: simplest spec format serving both
humans and machines; skills only from observed workflows; MCP read-only and
justified by real capability, never filesystem access.
**Rationale:** Matches the brief exactly; preserves the human-first ceiling
("agent-native, not agent-first"); prevents premature abstraction.
**Consequences:** Phases 03–05 ship human documentation only, written
machine-usable (frontmatter, explicit status, no implied maturity). Spec
design begins in Phase 06 from existing docs, not from scratch.

---

## D-013: `.agents/docs/` Is the Authoritative Documentation Layer

**Date:** 2026-11-11
**Status:** Accepted
**Context:** Phase 01 found split sources of truth (root `content/` vs site
content; root PROJECT/PHASES/PHILOSOPHY vs `.agents/docs/`; D-004 already
addressed content). The realignment brief lists `PROJECT.md`, `PHILOSOPHY.md`,
etc. without paths.
**Problem:** Recreating root-level copies would reintroduce drift the project
already eliminated once.
**Options considered:** (a) restore root `PROJECT.md`/`PHILOSOPHY.md`/
`PHASES.md`; (b) keep `.agents/docs/` authoritative; root holds README,
CONTRIBUTING, LICENSE only; (c) duplicate both layers.
**Decision:** (b). `.agents/docs/` holds PROJECT, PHILOSOPHY, PHASES,
DESIGN-SYSTEM, DECISIONS, IMPLEMENTATION-LOG, ARCHITECTURE, and supporting
research/review material. Root README links inward rather than copies.
`.agents/docs/` is tracked in git (un-ignored via `.gitignore` negation); the
rest of the root remains conventional open-source.
**Rationale:** Single source of truth; consistent with D-004's reasoning and
the brief's no-duplicated-truth requirement.
**Consequences:** Tools and agents reading root-only docs get pointers via
AGENTS.md and README. DECISIONS.md and IMPLEMENTATION-LOG.md are the durable
record; chat-delivered audit reports are not the record.

---

## D-014: Interfere as Organization, Not Identity

**Date:** 2026-11-11
**Status:** Accepted
**Context:** The brief names Interfere (design.interfere.com) the primary
inspiration for design-system quality, organization, component demonstrations,
and documentation. The audit studied its IA (Foundations → Typography →
Primitives, role-based tokens, dual-mode toggle, live specimens with code).
**Problem:** Copying Interfere's visual language would abandon the independent
identity Decision the project already made; ignoring its rigor would waste the
reference.
**Options considered:** (a) reproduce its look and taxonomy wholesale;
(b) adopt its organizational patterns (three-tier docs IA, role-based token
documentation, specimen rhythm, global light/dark toggle) applied to PH-INT's
own language; (c) disregard it.
**Decision:** (b). Organization and rigor are portable; identity is not. Same
principle for graphicalui.com (manifest pattern, distribution) and aiforui.dev
(skills lifecycle), knowspace.si / skullet.lochie.me (mostly inapplicable
until manually reviewed), officecommun.com (evidence-led pattern pages),
baothiento.com (originals + rejected-branch openness in reviews).
**Rationale:** Independent design language was a confirmed decision; the
reference's value is method, not motif.
**Consequences:** Phase 03 visual direction and Phase 05 documentation IA may
steal Interfere's skeleton; no Interfere asset, palette, or component
rendering may ship in PH-INT.

---

## D-015: Public Publication Resumes Incrementally Under Phase 05 Gates

**Date:** 2026-11-11
**Status:** Accepted
**Context:** The Phase 4 reduction left exactly four public pages. D-009 makes
publication incremental rather than frozen. The repository holds unvalidated
Draft patterns, research notes, and showcase components whose internal links
have rotted (~87 dead references per the audit).
**Problem:** Re-enabling legacy routes naively would publish rotted links,
unsupported claims, and immature maturity states to the public site.
**Options considered:** (a) restore all legacy routes at once; (b) re-enable
one mature artifact at a time with verification and link-check gates;
(c) keep four pages forever.
**Decision:** (b). Order: foundations documentation (Phase 03–04, verified
against packed artifacts) → one mature pattern via a real-use pilot (Phase 05)
→ remaining artifacts in maturity order, each with working links and honest
status. Nothing unrouted justifies a route by existing; content graduates by
being ready.
**Rationale:** Honors the freeze's valid insight without embalming it; matches
PHASES 05's maturity model and DECISIONS D-006.
**Consequences:** Internal re-publication work (link scrub, status audits)
happens before any nav/search exposure. `patterns.mdx` and similar orphans
publish only when their gates pass.

---

## D-016: Legacy Content Disposition and Root `content/` Decommission

**Date:** 2026-11-11
**Status:** Accepted (execution pending, see consequences)
**Context:** The audit found root `content/` holding stale duplicates of
research notes 01–05 (01–03 differ from the site copies) and `plans/
phase-4-content-retention.md` prescribing P1–P4 dispositions for ~64 hidden
MDX files.
**Problem:** Two writable legacy trees erode trust (D-004) and invite accidental
publication of unsupported material.
**Options considered:** (a) leave both indefinitely; (b) execute the retention
plan — extract verified material into public pages/internal docs, archive or
delete the rest with git history preserving everything; (c) immediate deletion
without review.
**Decision:** (b), as a reviewed change during Phase 02/03 (not silently in
an unrelated commit). Root `content/` notes 01–03 resolve to the site copies;
research 01–07 stay in `apps/site/content/research/`; showcases/expressions
are candidates for archival; nothing public re-enters without its Phase 05
gate.
**Rationale:** Preserves the audit trail and rollback; enforces single source
of truth.
**Consequences:** Deletion of tracked files requires explicit human approval at
execution time (see approval boundaries). Until then, root `content/` remains
read-only legacy; no new material may be added.

---

## D-017: Single Token Source — Monolith Set Retained, Modular Set Deprecated

**Date:** 2026-11-11
**Status:** Accepted
**Context:** The audit found two parallel, divergent token trees in
`packages/themes/src`: the imported/tested monolith (`primitives.css`,
`semantic.css`, `themes/default/dark.css`) and a dead "modular" split
(`tokens/primitive/*`, `tokens/semantic/*`) with different names, values, and
no test coverage, both shipped in `dist/`.
**Problem:** Two sources of truth make every token change a coin flip.
**Options considered:** (a) keep modular, port tests; (b) keep monolith,
absorb the modular set's better easing/duration values, delete modular in
Phase 04; (c) merge both into a third reorganized tree.
**Decision:** (b). Phase 04 deletes the modular files from build and repo;
ease-out/in-out curves and `instant`/`slower` durations are re-homed into the
monolith (TOKEN-SPEC §2.8). No other modular values are adopted.
**Rationale:** The monolith is what tests, types, the build, and consumers
already use; (a) doubles migration cost for unproven gains; (c) churns names
in the public contract for zero functional benefit.
**Consequences:** `dist/` shrinks; `tsup.config.ts` copy list and exports map
are unaffected at the contract level; TOKEN-SPEC.md is authoritative for the
merged values.

---

## D-018: Dark-Mode Brand Roles Are Part of the Semantic Contract

**Date:** 2026-11-11
**Status:** Accepted
**Context:** The package's dark theme remapped surfaces/text/border/status/
alert/trust but not brand roles (`--ph-brand-default/hover/text`); dark UIs
inherited light blue-600/700 on dark surfaces regardless of intent.
**Problem:** Undefined behavior masquerading as a constant; contrast and
hierarchy in dark mode were accidental.
**Options considered:** (a) document brand as light-only constant; (b) define
dark brand remap in the contract; (c) remove brand roles entirely.
**Decision:** (b): dark = blue-300/200/900/200 (THEME-SPEC.md §3). Verified by
Phase 04 contrast tests (≥4.5:1 brand text on brand-muted dark).
**Rationale:** The remap is already required by the package's own claim of
feature parity in light/dark; (a) legitimizes the gap; (c) destroys a role the
docs teach.
**Consequences:** Phase 04 adds the remap to `themes/default/dark.css` and the
test suite; THEME-SPEC.md remains the normative reference.

---

## D-019: Typography — Inter / Newsreader / IBM Plex Mono

**Date:** 2026-11-11
**Status:** Accepted
**Context:** TYPOGRAPHY-SPEC needs a strategy that supports dense bilingual
(Filipino/English) UI and an editorial-adjacent docs voice without fashion.
**Problem:** The site shipped three Google-Fonts-linked families via `<link>`
(IBM Plex Mono, Inter, Newsreader) with no documented rationale or fallback
contract; the package claims `"Inter", system-ui` only.
**Options considered:** (a) Inter-only; (b) Inter (workhorse) + Newsreader
(display/editorial) + IBM Plex Mono (code), all with system fallbacks;
(c) introduce a Filipino-foundry display face now.
**Decision:** (b). No new families without a DECISIONS.md entry; webfont
delivery (`next/font` vs self-hosted) decided in Phase 04 performance review;
fallback-metric CLS ≈ 0 is the gate. (c) is deferred to the Filipino Free
Fonts Directory companion project and research 03's resolution.
**Rationale:** Matches existing implementation; each family has a job; all are
open/OFL; fallbacks specified.
**Consequences:** Phase 04 audits loading/preload strategy; docs specimens
demonstrate every style pair in both modes.

---

## D-020: Motion — Unified Duration/Easing Contract

**Date:** 2026-11-11
**Status:** Accepted
**Context:** Two divergent motion token sets existed (monolith: `default/enter/
exit`; modular dead set: `ease-out/ease-in-out`, `instant`, `slower`). Phase 03
had to pick one contract.
**Problem:** Drift between spec and CSS; reduced-motion behavior unspecified.
**Options considered:** (a) keep monolith as-is; (b) merge: durations
`instant/fast(150)/base(200)/slow(300)/slower(500)`; easings `default/enter/
exit/out/in-out`; (c) adopt a spring system now.
**Decision:** (b). Reduced motion mandatory via MOTION-SPEC §6; animations use
`transform`/`opacity` only; feedback ≤200ms.
**Rationale:** (b) is the minimal complete set; (c) violates "no premature
abstraction" and the restrained-interaction principle; springs belong to
demonstratable patterns (Phase 05), not foundations.
**Consequences:** TOKEN-SPEC §2.8 is authoritative; Phase 04 implements
`prefers-reduced-motion` handling at the variable level.

---

## D-021: Breakpoints Are Tailwind's Defaults; No Custom Regime

**Date:** 2026-11-11
**Status:** Accepted
**Context:** LAYOUT-SPEC requires documented breakpoints; the repo had none.
**Problem:** Inventing PH-INT-specific breakpoints would fragment utility
classnames and confuse Tailwind consumers.
**Options considered:** (a) custom 360/480/768/1024/1280; (b) adopt Tailwind
v4 defaults (sm 640 / md 768 / lg 1024 / xl 1280); (c) viewportless
container-query-only design.
**Decision:** (b), mobile-first, content tested at 320/360/414px. Container
queries may be used inside components in Phase 04 but do not replace the
breakpoint contract.
**Rationale:** Familiarity beats novelty; Tailwind defaults are battle-tested
on the device classes research 01 targets.
**Consequences:** Docs and patterns must render at all four breakpoints;
container queries are additive, not substitutive.

---

## D-022: Icons — Lucide Only

**Date:** 2026-11-11
**Status:** Accepted
**Context:** ICONOGRAPHY-SPEC requires a convention; the repo already uses
lucide-react and ships `iconLibrary: lucide` in shadcn config.
**Problem:** Mixed icon families would leak visual inconsistency for zero
benefit; an icon package is premature.
**Options considered:** (a) build `@pilipinas/icons`; (b) Lucide as a
dependency under PH-INT conventions (stroke 2, sizes 16/20/24,
`currentColor`); (c) no icon convention.
**Decision:** (b). `@pilipinas/icons` stays deferred until repeated real need
exists (D-002/D-006 gates).
**Rationale:** Lucide is MIT, consistent, and already present; inventing an
icon set before components demand it is speculative.
**Consequences:** Icon usage follows ICONOGRAPHY-SPEC.md; no second family
without a DECISIONS.md entry.
