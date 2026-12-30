# Agent-readiness enforcement matrix (P0 proposal)

Status: proposed (from 2026-03-30 audit). No broad lint/tooling migration.

## Goal

Make PH-INT agent-ready by enforcing the smallest set of high-value contracts with the right mechanism. Do not convert every design judgment into a lint rule.

## Enforcement matrix

| Contract | Level | Mechanism | Status | Notes / next action |
|---|---|---|---|---|
| Public API shape, supported variants/sizes/props | Required | TypeScript + component source (`cva`/unions) | Existing | Primary contract. Keep prop types narrow. |
| Component visual/state behavior | Required | Component source + focused tests | Partial | 7 component test files exist; add tests when changing behavior/a11y. |
| Registry dependency/import integrity | Required | `build-registry.mjs` + `check-drift.mjs` + CI | Existing | Drift guard blocks missing deps and inventory mismatches. |
| Registry artifacts in sync | Required | `node scripts/build-registry.mjs` + CI diff check | Existing | Never hand-edit `public/r/*.json`. |
| Fresh consumer install/build | Required | `smoke-install.mjs` in CI | Existing | Smoke any changed registry item before shipping. |
| Docs IA / inventory consistency | Required | `docs-nav.ts` + `check-drift.mjs` | Existing | Single nav source; drift checks pages/contracts/catalog/guidance. |
| Skill/agent-doc presence | Required | `check-drift.mjs` | Existing | Required repo files + official skill frontmatter/manifest references. |
| No raw colors / no arbitrary values / static classes | Recommended (pilot) | `@shadcn/lint` via Oxlint | Pilot/warn | Currently scoped to button/field/card source+docs. Expand only after false-positive review. |
| No restyle / no unknown classes | Recommended | `@shadcn/lint` via Oxlint | Existing/warn | `apps/site/**/*.{ts,tsx}`; UI source exempt from no-restyle. |
| React/TS/Next correctness | Required | Oxlint + `tsc --noEmit` + Next build | Existing | Keep CI parity. |
| Token/semantic-role usage outside pilot | Recommended | Docs + code review; evaluate lint pilot | Missing broad automation | Do not mass-enable rules. Stage by component/pattern. |
| Closed variants outside TS | Recommended | TS first; consider lint only for class abuse | Partial | Avoid rules that break legitimate composition. |
| Reduced motion | Required | `prefers-reduced-motion` styles + component behavior + review | Partial/manual | Add targeted checks where motion is critical. |
| Contrast/a11y semantics | Required | Foundations + component contracts + manual review; tests where practical | Partial | Candidate for targeted axe/browser tests (P1). |
| Design philosophy / composition judgment | Recommended | `DESIGN.md`, skills, human review | Existing/manual | Not a lint target. |
| Public agent/design context | Required (P0) | Raw `/design.md` and `/skills.md` route handlers serving canonical repo files; `/skills` redirect | Implemented (this slice) | Keep canonical source as root `DESIGN.md` / `SKILLS.md`; no hand-maintained duplicate. |

## Pilot expansion rule

Before enabling a new design lint rule beyond the pilot:

1. Record the gap and evidence.
2. Run the rule on the current codebase.
3. Classify findings as true violation, intentional exception, or false positive.
4. Fix true violations first.
5. Keep rule warn-level until the baseline is clean or exceptions are documented.
6. Do not disable rules to silence warnings.
