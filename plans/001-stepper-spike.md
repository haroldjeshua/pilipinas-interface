# Plan 001: Decide the Stepper interface and admission case

> **Executor instructions**: Follow this plan step by step. Run every verification
> command and confirm the expected result before moving to the next step. This is
> a **design spike**: the deliverable is one written document. Do not implement a
> component, registry item, docs page or dependency. If anything in "STOP
> conditions" occurs, stop and report — do not improvise. When done, update the
> status row for this plan in `plans/README.md`.
>
> **Drift check (run first)**: `git diff --stat 0d2cc64..HEAD -- docs/backlogs/stepper-spike.md`
> Expected: no output (the file does not exist yet). If it has changed, compare
> the "Current state" excerpts against the live sources and stop on a mismatch.

## Status

- **Priority**: P1
- **Effort**: M (spike, not a build)
- **Risk**: MED
- **Depends on**: none
- **Category**: direction
- **Planned at**: commit `0d2cc64`, 2026-12-10
- **Issue**: none

## Why this matters

The master inventory names "Stepper / multi-step form" as a component the
catalog still lacks (`pilipinas-interface master context and roadmap inventory.md:235`).
The project already has the research and the unfinished intent to build it:
`apps/site/app/research/05-service-flows/page.tsx:18-38` records how public-service
flows differ from checkout and gives a five-stage shape; `docs/backlogs/initial-vision.md:15`
lists `multi-step-service-flow.mdx` as a ledger item feeding the implementation
showcase; the master inventory's §7 entry at line 307 says a hybrid stepper is
appropriate only when staged input helps and simpler forms must remain supported.
The `docs/vision/systems-brief.md` file contains no stepper decision — do not
cite it for this claim.

A naive build would produce a generic wizard: percentage bars without step
labels, current-step-only indicators, invented agency process, and animation-heavy
transitions on slow connections — all explicitly rejected by the research. The
spike forces the interface and boundary to be settled before code exists.

## Current state

Read these files yourself before writing. The relevant facts:

- `C:\vaults\harv\proyekto_filipino\pilipinas-interface\pilipinas-interface master context and roadmap inventory.md:235`
  — `- Stepper / multi-step form.` in the Forms and transactional UI inventory.
- `apps/site/app/research/05-service-flows/page.tsx:18` — "The flow must disclose
  scope first: requirements and a time estimate before input begins."
- `apps/site/app/research/05-service-flows/page.tsx:21` — "Session interruption is
  the norm. 15–45 minute flows, shared devices, step-away-for-your-ID. Auto-save
  to storage; 30+ minute tolerance; resumable from last incomplete step."
- `apps/site/app/research/05-service-flows/page.tsx:25` — the recorded five-stage
  shape: `Eligibility → Information → Documents → Review → Confirmation`.
- `apps/site/app/research/05-service-flows/page.tsx:36-37` — "Show all steps from
  the start; emphasize the current one; completed steps navigable; future steps
  visible but dimmed." Rejects percentage bars without step labels and
  animation-heavy transitions.
- `C:\vaults\harv\proyekto_filipino\pilipinas-interface\pilipinas-interface master context and roadmap inventory.md:307` — in the "Pilipinas Address / Location" entry: a hybrid stepper is appropriate only when staged input helps; simpler forms should also be supported. The stepper is not the pattern itself.
- `apps/site/app/patterns/ph-address-input/page.tsx:83` — related but narrower site copy: "Do not turn the cascade into a stepper by default. A staged wizard is justified only when the flow itself has distinct stages."
- `CONTRIBUTING.md:5-11` — the one-sentence admission rule. Quote it verbatim in
  the spike document and answer it. "Fluid has it" is not an answer.
- `apps/site/components/ui/progress.tsx:7-16` and `apps/site/lib/springs.ts:1-23`
  — existing Progress API and shared spring tiers. Reuse; do not invent motion.
- `apps/site/components/systems/scene.test.tsx:1-34` — the repository's Vitest +
  Testing Library pattern, for a later build plan's test plan.

Repository conventions that apply: no new dependency, one icon set behind slots,
motion only through `lib/springs.ts` with reduced-motion handling, semantic tokens
over raw values, and no fabricated process steps, fees, eligibility or authority
in public copy. Patterns remain deferred, so a new pattern page is out of scope.

## Commands you will need

| Purpose | Command (from `apps/site` unless noted) | Expected on success |
|---|---|---|
| Drift guard | `npm run check:drift` | `drift guard OK — 36 registry items, 30 component pages, 36 skill names` |
| Typecheck | `npx tsc --noEmit` | exit 0, no output |
| Lint | `npx eslint . --no-warn-ignored` | 0 errors (127 pre-existing advisory warnings are acceptable) |
| Tests | `npx vitest run` | 3 files, 11 tests passed |
| Status | `git status --short` (repo root) | only `docs/backlogs/stepper-spike.md` is new |

## Scope

**In scope** (the only file you may create or modify):
- `docs/backlogs/stepper-spike.md` (create)

**Out of scope** (do NOT touch, even though they look related):
- Any file under `apps/site/components/ui/`
- Any registry JSON under `apps/site/public/r/` and `apps/site/scripts/build-registry.mjs`
- Any docs page, catalog, guidance, contract, SKILL.md or docs-nav entry
- Any `/patterns` route — patterns are deferred by owner decision
- Any dependency change, lockfile change or new npm package

## Steps

### Step 1: Establish the admission case

Write a new file `docs/backlogs/stepper-spike.md`. Open with the exact
one-sentence question from `CONTRIBUTING.md:7-11`, then answer it in one sentence
with a concrete, verifiable use case (for example a scholarship or barangay
clearance applicant who must know which stage they are on and that their inputs
survive an interruption). If you cannot write that sentence without inventing an
agency process, STOP and report.

**Verify**: `git status --short` → only the new file appears.

### Step 2: Record the evidence

Add a short "Evidence" section citing, with file paths and line numbers, the
source facts listed in "Current state". State plainly which are recorded research,
which are backlog intent, and which are settled decisions. Do not add a claim the
repo does not support. Cite the master inventory for the hybrid-stepper decision;
the systems brief has no such decision.

**Verify**: re-open every cited location and confirm each citation is accurate.

### Step 3: Propose the interface, not the implementation

Add "Proposed interface". Specify a small surface with explicit invariants:

- A `Stepper` that receives a consumer-supplied list of steps (`id`, `label`,
  optional short `description`) plus the current step and a change callback.
- The component owns step-list rendering, the active/completed/future treatment,
  keyboard-navigable step controls, `aria-current`, and reduced-motion behavior.
- The consumer owns step content, validation, autosave/storage, submission and
  any real process vocabulary. The component never invents a five-stage flow;
  the shape in the research is an example a consumer may pass in.
- Explicitly reject percentage-only progress, current-step-only indicators,
  fabricated agency process, and animation-heavy transitions.

State the deletion test: if this module were deleted, would step-list logic
reappear across every multi-step consumer, or was it a pass-through? If the
answer is "pass-through", STOP and recommend no component.

**Verify**: the interface section contains no more than six props and names which
existing registry items it composes (Progress, Button, Badge as appropriate).

### Step 4: Name the seam and the boundary

Add "Seam and boundary". Decide and record whether this ships as a `registry:ui`
component or belongs to the deferred patterns initiative. The default
recommendation is a `registry:ui` component with consumer-owned content, because
patterns are deferred and the research describes a reusable interaction shape,
not a Philippine-specific workflow. Explain the trade-off in two sentences.

**Verify**: the document contains an explicit decision and one opposing argument.

### Step 5: Define the future build's Definition of Done

Add "Future build DoD" listing the gates a later implementation plan must pass:
source under `apps/site/components/ui/`, live docs page with specimen and demo
file, catalog + guidance + contract entries, `docs-nav.ts` item, `SKILL.md`
inventory line, registry generator entry, regenerated `public/r/*.json`, smoke
install, and a clean `npm run check:drift`. List the new tests to write: step
list renders all steps from the start, completed steps are navigable, future
steps are visible but disabled, `aria-current` follows the active step, and
reduced motion removes movement.

**Verify**: `npm run check:drift` from `apps/site` → still OK (no source changed).

### Step 6: List open questions and stop

Add "Open questions" with the items a human must decide before a build plan:
(1) whether resume-from-storage belongs in this component or in the consumer;
(2) whether a review step needs a distinct treatment; (3) which real flow becomes
the first specimen. Do not answer them. Do not create an implementation plan.

**Verify**: `npx tsc --noEmit` and `npx vitest run` from `apps/site` → unchanged
green baselines; `plans/README.md` status row updated to DONE.

## Test plan

No new automated tests in this spike — the deliverable is a document. The future
build's test cases are enumerated in Step 5 and must be written in that plan,
modelled on `apps/site/components/systems/scene.test.tsx:1-34`.

## Done criteria

- [ ] `docs/backlogs/stepper-spike.md` exists with sections: admission case, evidence, proposed interface, seam and boundary, future build DoD, open questions
- [ ] The one-sentence admission rule is quoted and answered without invented process facts
- [ ] No source, registry, docs inventory or dependency file was modified
- [ ] `npm run check:drift`, `npx tsc --noEmit`, `npx vitest run` all pass
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- The code or docs at a cited location no longer match the excerpts above.
- You cannot write the admission sentence without fabricating a process, fee, eligibility rule or issuing office.
- The proposed interface needs more than six props or needs to own validation, storage or submission.
- A real decision is recorded elsewhere that rejects a registry component for this case.
- Any step's verification fails twice after a reasonable fix attempt.

## Maintenance notes

- This spike deliberately produces no component. A build plan should depend on `plans/001-stepper-spike.md` and on the owner answering the open questions.
- If research note 05 or the master inventory's §7 address entry changes, re-open the evidence section before building. The systems brief contains no stepper decision.
- A reviewer should scrutinize the interface for props that leak government process into a generic component; that is the main craft risk.
