# Stepper: interface and admission spike

Status: **decided — design only. This spike ships no component, registry item or docs page.**

## Admission case

> Why would a Philippine public-service or civic-flavored Filipino product need this in the next release of their app?

A resident on a shared phone who has to step away for an ID partway through a 15–45 minute public-service application needs a labelled stepper that shows every stage from the start so they can see what remains and resume at the last incomplete step without re-entering information.

## Evidence

**Inventory gap (roadmap intent).** The master context and roadmap inventory, `C:\vaults\harv\proyekto_filipino\pilipinas-interface\pilipinas-interface master context and roadmap inventory.md:235`, lists `- Stepper / multi-step form.` under "Forms and transactional UI" — a named catalog gap, not a design.

**Settled decision (the stepper is not the pattern).** The same inventory `:307`, under "Pilipinas Address / Location" in §7 Patterns: "A hybrid stepper is appropriate only when staged input helps; simpler forms should also be supported. The pattern is context-aware address/location handling, not the stepper itself." This is the authoritative decision. `docs/vision/systems-brief.md` has 140 lines and contains no stepper decision, so it is deliberately not cited.

**Settled decision (site copy).** `apps/site/app/patterns/ph-address-input/page.tsx:83`: "Do not turn the cascade into a stepper by default. A staged wizard is justified only when the flow itself has distinct stages."

**Research (note 05, draft).** `apps/site/app/research/05-service-flows/page.tsx`:
- `:18` — the flow must disclose scope first: requirements and a time estimate before input begins.
- `:21` — session interruption is the norm: 15–45 minute flows, shared devices, step-away-for-your-ID; auto-save, 30+ minute tolerance, resumable from last incomplete step.
- `:25` — the recommended five-stage shape: Eligibility → Information → Documents → Review → Confirmation. This is research about one flow, not a component API or a mandated process.
- `:36-37` — show all steps from the start; emphasize the current one; completed steps navigable; future steps visible but dimmed. Reject percentage bars without step labels, current-step-only indicators, and animation-heavy transitions on slow connections.

**Backlog intent.** `docs/backlogs/initial-vision.md:15` records `multi-step-service-flow.mdx` → `apps/site/app/docs/patterns/multi-step-service-flow/`, status "Ledger — feeds M4 implementation showcase"; `:27` records research note 05 as ledger, supporting that pattern.

**Policy.** `CONTRIBUTING.md:7-11` — the one-sentence admission rule quoted above, with a concrete use case required ("not a vibe").

**Reuse, not reinvention.** `apps/site/components/ui/progress.tsx:7-16` — the existing `Progress` API already exposes `label`, `value`, `max` and `showValue` with the progressbar role. `apps/site/lib/springs.ts:1-23` — shared `fast`/`moderate`/`slow` tiers; all motion comes from here and respects reduced motion. `apps/site/components/systems/scene.test.tsx:1-34` — the Vitest + Testing Library pattern for a later build.

## Proposed interface

`Stepper` renders a step list from consumer-supplied data. It does not know what a service flow is.

Props (three, within the six-prop cap):
- `steps: { id: string; label: string; description?: string }[]`
- `currentStep: string` — the `id` of the active step
- `onStepChange: (id: string) => void`

The component owns: rendering all steps from the start; active/completed/future treatment (current emphasized, completed navigable, future visible but dimmed and disabled); keyboard-navigable step controls; `aria-current` on the active step; reduced-motion behavior through `lib/springs.ts` tiers only.

The consumer owns: step content, validation and error copy, autosave and storage/resume, submission, and all process vocabulary — stage names, requirements, fees, eligibility, office or agency. The component never supplies those strings.

It composes existing registry items: `Progress` when a labelled determinate track is wanted, `Button` for navigable step controls, and `Badge` for a consumer-supplied status label. It uses semantic tokens, adds no dependency and invents no motion primitive.

Explicit non-goals: no percentage-only progress without step labels; no current-step-only indicator; no fabricated agency process; no animation-heavy transitions on slow connections; no built-in five-stage template. The five stages in the research are evidence, not API.

Deletion test: delete `Stepper` and every flow still has its steps, content and behavior; what disappears is only the shared step-list rendering, state treatment, keyboard navigation, `aria-current` and reduced-motion handling. If removing it would also remove service knowledge — a stage name, a requirement, a save rule — the boundary is wrong and that knowledge belongs in the consumer.

## Seam and boundary

**Decision:** build `Stepper` as a `registry:ui` component with consumer-owned content; keep multi-step-service-flow as a deferred pattern under `/patterns`, not as a component. The trade-off is that a registry item gives every consumer one accessible, testable step list without baking a service into the library, but it leaves flow sequencing, save/resume and plain-language stage copy to each app, so two apps can still ship different processes. An opposing argument is that a `/patterns/multi-step-service-flow` page could carry that guidance while keeping the library purely mechanical, but the adoption ledger defers the pattern and an unbuilt pattern cannot give the next release a usable step list.

## Future build DoD

- Source: `apps/site/components/ui/stepper.tsx`; no new dependency.
- Live docs page with a specimen and demo; catalog entry, guidance entry and component contract.
- `apps/site/lib/docs-nav.ts` item and a `SKILL.md` item line.
- Registry generator entry in `apps/site/scripts/build-registry.mjs`; regenerated `apps/site/public/r/*.json` (never hand-edited); `smoke-install.mjs` passes for `stepper`.
- Verification from `apps/site`: clean `npm run check:drift`, `npx tsc --noEmit`, `npx eslint . --no-warn-ignored`, `npx vitest run`, `npx next build`.
- Tests, modelled on `apps/site/components/systems/scene.test.tsx`: all steps render from the start; completed steps are navigable; future steps are visible but disabled; `aria-current` follows the active step; reduced motion removes movement.

## Open questions

- Who owns resume-from-storage — the app's persistence layer or a Stepper-supplied hook?
- How is the review step treated — an ordinary labelled step or a distinct, non-linear summary state?
- Which real service flow supplies the first specimen and its plain-language stage names?

These are owner decisions for a later build plan; this spike does not create one.
