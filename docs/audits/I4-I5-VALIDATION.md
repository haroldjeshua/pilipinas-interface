# I4–I5 Validation — Demo 4 Re-run, Fresh-Eyes, External-Builder Sims

**Date:** 2026-12-19 · **Predecessor:** `DEMO4-AGENT-EXPERIMENT.md` (first run)
**Artifacts:** `docs/audits/demo4/` (condition-b2, fresh-eyes, ext-sim1, ext-sim2)

## Demo 4 re-run (Condition B, corrected data)

Same scholarship slice, demo PSGC data corrected to published 10-digit
codes (`0400000000` → `0412000000` → `0412010000`), new guidance entries
available. Agent confirmed the region code in `psgc-regions.ts:28` and
forwarded its `psgcData` prop to the component's real `data` prop.

**Compile verification (new this run):** B2, fresh-eyes, and both sim
outputs were dropped into `apps/site/components/ui/` and type-checked
against the real components — **all four pass `tsc --noEmit` clean**, zero
raw hex colors in any file. Temp copies removed after.

| Criterion | B2 result |
|---|---|
| Component selection | Field/Input/LocationSelector/GovernmentIdInput/Button — exact |
| Token usage | Clean (semantic only) |
| Cascade correctness | **Fixed:** parentCode chain matches bundled regions; cascade reaches barangay |
| Accessibility | Field wiring; submit blocked until name + valid ID format |
| Time | ~5 min incl. reading |

**Updated claim:** with the code-shape contract documented, guided output
is both system-consistent *and* functionally correct on this task (n=1,
same model family — directionally strong, not proof at scale).

## Fresh-eyes run (README-entry, ~21 min total)

Completed Discover→Validate unaided; would adopt for Filipino-facing
products. API truth lived in `SKILL.md`'s per-item lines and the
scholarship demo — praised specifically. Friction: `{name}` template
unexplained, shadcn-init prerequisite unstated, `location-selector` absent
from components docs (pattern-classified), 3 divergent DEMO datasets,
Get Started never introduces semantic tokens.

## External-builder sims (proxies, NOT humans — labelled as such)

- **Sim 1** (independent frontend dev, ~25 min): would adopt components,
  blocked on (a) no `LocationSelector` API page — props only in demo
  source — rated **blocker for a site-only stranger**; (b) no documented
  way to obtain a verified PSA export — **blocker for production**.
  Most time hunting demos, ~10 lines of actual composition.
- **Sim 2** (indie SaaS, ~15 min): would adopt item-by-item over plain
  shadcn as a pilot. Friction: `{name}` again, registry page inventory
  incomplete (27 of 39), `TableEmpty`/`index` prose-only, badge snippet
  icons unimportable as written, Dialog `render` vs `asChild` unstated,
  Switch `onToggle` deviation discoverable only in demo source,
  requirements buried in Get Started.

## Fixes applied from friction (same day)

1. `{name}` template explained in README, SKILL.md, Get Started, and the
   Registry page (all four sims flagged it). Shadcn-init prerequisite
   stated in Get Started + Registry page.
2. Registry page: completed missing 12 install commands (39 `registry:ui`
   items now listed, verified against `public/r/registry.json`); removed
   the stale hardcoded 27-file brace list.
3. Combobox "For Philippine locations" now names `@pilipinas/location-selector`
   with its prop summary, links the pattern page, and links the official
   PSA PSGC masterlist (psa.gov.ph/classification/psgc). (Its old
   "no official API" claim removed.)
4. Badge page: snippet icons now explained as `useIcons()` slot-map values.
5. Table page: copyable snippet added for row `index` + `TableEmpty`
   (props verified against `table.tsx`).
6. Dialog demo: legacy `tertiary` → `outline` per its own Props guidance.
7. README Development section labelled maintainer-only vs consumer check.

## Remaining (recorded in `docs/backlogs/known-limitations.md`)

- **Real human builders still required** — sims are agent proxies; they
  find doc friction reliably but cannot prove adoption or comprehension.
  Owner recruiting (2–3 Filipino devs) remains the one unexecuted I5 item.
- No dedicated component pages for `location-selector` /
  `government-id-input` (pattern-classified by design); combobox pointer
  added, full pages are a P2 docs decision.
- PSA export itself remains consumer-sourced by design (now linked);
  DEMO datasets still exist in 3 divergent copies (minor).
- Switch `onToggle`/`label` and Dialog `render` deviations from shadcn
  habits are intentional API choices, documented in Props — kept.

## Gate status after this round

§14 criteria: identity ✓ · foundations ✓ · components ✓ (flagships tested)
· pattern ✓ (now 5) · system ✓ (inheritance table + dossier decision) ·
install ✓ · validation ✓-scoped (axe still absent) · agent guidance ✓
(Demo 4 ×2 runs) · limitations ✓ (register maintained). Remaining before
public flip: real-human validation (owner-recruited), then commit the
parked public-prep diff + this session's work, tag, flip, article.
