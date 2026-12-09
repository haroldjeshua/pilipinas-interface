# Component DoD drift guard

Status: implemented.

## Change

`apps/site/scripts/check-drift.mjs` now checks the DoD facts in both directions.
For every `registry:ui` item it requires a docs page, a demo file, a catalog
entry, a guidance entry and a component contract. Previously it only checked
that declared contracts and docs pages pointed at real registry items, so a
new registry item could ship with an incomplete docs surface without a flag.

The guard does not edit generated artifacts. It reads `public/r/registry.json`,
the docs component directories, and the three source modules that own the
facts: `lib/component-catalog.ts`, `lib/component-guidance.ts` and
`lib/component-contracts.ts`.

## Declared exceptions

Exceptions must be named in the script with a reason, never added silently.

| Item | Fact | Reason |
|---|---|---|
| `input`, `textarea` | all five | Documented on `/docs/components/field`, already in `DOCUMENTED_ELSEWHERE`. |
| `calendar` | all five | Documented on `/docs/components/date-picker`, already in `DOCUMENTED_ELSEWHERE`. |
| `location-selector`, `government-id-input` | all five | Patterns documented under `/patterns`, already in `DOCUMENTED_ELSEWHERE`. |
| `badge` | demo file | The specimen is inline in `page.tsx`; there is no separate demo component. |

`ph-gov-theme` is a `registry:theme` item, not `registry:ui`, so it is outside
this check. Its home is `/docs/foundations/expressions`.

Demo filenames are not fixed to `demo.tsx`: `field-demo.tsx` and
`combobox-demo.tsx` are valid, and any `-demo*.tsx` file in the component's
docs directory satisfies the fact.

## Why

The 2026-12-09 refinement pass added contracts by hand for eight components.
That is exactly the fact that drifts when the next item ships. Turning the
DoD check into a guard closes the loop without a new document type or a second
source of truth.
