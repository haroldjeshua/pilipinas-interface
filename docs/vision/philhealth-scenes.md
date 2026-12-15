# PhilHealth scene proposal: Phase 4

> **Historical, not implemented.** Only `op-ph` is active; PhilHealth is a
> coming-soon gallery entry with no route (`apps/site/lib/systems/index.ts`).
> See `docs/backlogs/systems-architecture.md`.

Status: **Built.** The five moments below ship on `/systems/philhealth`, adapted from the Pilipinas scene foundation. The scene scope uses only the light values declared in `lib/systems/philhealth.ts`, including ward white as the stage in both appearances. No dark palette is invented. The template was confirmed in `systems-brief.md` before the build.

## Source

Grounded in `apps/site/lib/systems/philhealth.ts` (intro friction, palette with roles, scale, anti-slop rules, three preview archetypes) and the PhilSys reference entry in `apps/site/app/systems/[slug]/page.tsx`. The systems brief sets the scene anatomy and the composition rule.

## Why PhilHealth first

The rollout order is settled: PhilHealth, then Pag-IBIG, LTO, DFA, DSWD. PhilHealth has a real delta: a palette with stated roles, a scale with rationale, explicit anti-slop rules and an agent brief. It is not a palette-only theme. Its first two friction points also map directly to registry components.

## Proposed scenes

Each scene is a moment, not a feature tour. Labels are 1–3 words. Content below is illustrative proposed copy, not official text and not a real member record.

1. **Coverage** (`coverage`) — caption: the one-line answer before any table.
   Content: "You are covered until Dec 2026." Footer meta: "Checked just now"; one default action, "View details". Rule: answer the question in one sentence before showing a table. Components: Card, Badge.

2. **Money in** (`premiums`) — caption: a contribution row that reads as a ledger, not a maze.
   Content: one dated contribution row with a labeled peso figure in tabular mono. Footer meta: "Last 6 months". Rule: every peso figure says what kind it is, premium, balance or benefit ceiling. Components: Table, Badge.

3. **Claim status** (`claim`) — caption: no accounting codes out loud.
   Content: "We are checking your documents. This usually takes a few days." Footer meta: "Updated today". Rule: status is an icon plus a human sentence, never a raw code such as RFI-03. Components: Card, Badge.

4. **Verify dependents** (`verify`) — caption: a fixable state, not a warning.
   Content: a PIN field and two pending dependent rows, with the PSA birth-certificate hint inline. Footer meta: "2 dependents pending"; one signature action, "Upload documents". Rule: pending is amber and fixable, never scarlet; the hint stays inline because hovering requires a pointer. Components: Field, Input, Button, Badge.

5. **At the desk** (`at-desk`) — caption: legible from a hospital hallway.
   Content: one reassuring line in editorial emphasis, set apart from the legal text. Footer meta: "Admissions · 3F". Rule: one reassuring line per page, never applied to legal or official text. Components: Banner, Card.

Scene language stays mixed per scene, with one fully Filipino scene only if it carries the argument. The removed right rail is not reintroduced; scene ids remain anchors in the page, not rail targets.

## Token scope needed

The existing theme scope pattern is `.system-theme-philsys` in `apps/site/app/globals.css`. A PhilHealth entry needs its own `.system-theme-philhealth` scope with the accent, accent ink and surface drawn from the profile:

- accent: `#0E5A72` (scrub teal)
- accent ink: `#D8EEF2` (header text)
- surface: `#F7FAFA` (ward white)
- card: a value one level above the surface

**Gap:** the profile has no dark-mode surface or card values. The PhilSys scope defines both for dark. Either supply real dark values or keep the PhilHealth scenes light-only; do not infer them. Base tokens stay untouched.

## Definition of done for confirmation

1. Confirm or revise the five scenes above.
2. Decide the dark-mode gap: supply values, or scope the entry to light only.
3. Only then build the entry, the theme scope and any foundation delta pages. Components must come from the registry; if one is missing, log the gap instead of inventing a component.
