# Repository audit

Phase 00 · read-only reconnaissance · 2026-12-23
Repo `pilipinas-interface`, branch `main`, after PR #24 (merge commit `9ecddcf`), working tree clean.

## Scope and method

Read-only inspection of the monorepo: workspace manifests, both apps, the shared
foundations, the registry tooling, the CI contract, the Systems documentation and the
existing OP PH artifacts. No production code was modified. Facts below are observed in
the repository; assessments are labeled as such.

## Monorepo layout

| Path | Role | State |
|---|---|---|
| `apps/site` | Next.js docs site, registry source, Foundations, Components, Patterns, Systems, Research, Implementations | Active, primary workspace |
| `apps/op-ph` | Standalone OP PH consumer app (own routes, skin, fonts, registry copies) | Active, 7 routes |
| `content/research` | 5 research notes (MDX) on Filipino digital context | Active |
| `content/patterns` | Pattern drafts (forms) feeding live pattern pages | Active |
| `docs` | Audits, backlogs, Systems dossiers, vision notes, pivot record | Active |
| `plans` | 2 spike plans (stepper, on-this-page registry item) | Small, current |
| `packages/themes` | `dist/` build output only — no `package.json`, no source, not in the pnpm workspace, imported by nothing | **Stale leftover** |
| `.github/workflows/ci.yml` | Registry sync, site verification, OP consumer guard, smoke install | Active |

The pnpm workspace declares only `apps/*`. `packages/themes` is therefore not a
foundation package; it is dead build output and a cleanup candidate.

## Toolchain (observed)

- Node `>=22`, pnpm `10.33.4`, Turbo `^2.11.14`.
- Next.js `^16.5.1`, React `^19.2.0`, Tailwind CSS v4 (`@tailwindcss/postcss`), TypeScript 5 (strict).
- Base UI `@base-ui/react`, `motion`, Keyline icons, CVA, clsx, tailwind-merge.
- Vitest 5 with jsdom and Testing Library; Oxlint 1.98 with the `@shadcn/lint` JS plugin.
- Root scripts: `dev`, `build`, `lint`. Site adds `check:drift`, `test`, `test:watch`.
  OP app adds `typecheck`; it has **no test script**.

## Scale (observed)

| Artifact | Count |
|---|---|
| Registry items | **41** — `core` (shared runtime) + 39 `registry:ui` + `ph-gov-theme` (theme) |
| Route files under `apps/site/app/docs` | 60 |
| Live patterns | 5 |
| Research notes | 5 |
| System profiles | 8, of which **1 active** (`op-ph`) |
| OP PH routes in `apps/op-ph` | 7 |
| OP PH spec docs | 4 (`SYSTEM.md`, `DESIGN.md`, `INHERITANCE.md`, `SITE-MAP.md`) |
| Tests | 22 files / 78 tests (recorded in `CHANGELOG.md`) |
| Untested UI components | 22 of 41 (recorded in `docs/backlogs/known-limitations.md`) |

## Verification and CI contract

`.github/workflows/ci.yml` runs three jobs:

1. **registry** — rebuild `apps/site/public/r` and fail on any diff.
2. **site** — `tsc --noEmit`, `pnpm lint`, `check:drift`, `vitest run`, `next build`,
   then a grep guard proving `apps/op-ph` source never references `apps/site`,
   followed by `pnpm --filter op-ph build`.
3. **smoke** — serve the registry statically and smoke-install every item into a
   fresh project.

## What exists, what is incomplete, what is duplicated

### Exists and is strong

- A layered Foundations system with semantic roles, a surface/elevation scale, a type
  ladder, preferences, type sets and system scopes.
- A generated, drift-guarded registry with 41 items and fresh-project install proof.
- One typed docs information architecture (`lib/docs-nav.ts`) driving every docs surface.
- An OP PH System entry, foundation deltas, a study page, a spec dossier and a working
  standalone OP app.
- Documented independence disclaimers and provenance rules.

### Incomplete

- **Evidence archive for the original website**: no stored screenshots, route files,
  page inventory, content inventory or interaction captures. Prior crawl evidence is
  textual (Study page, `SITE-MAP.md`) and explicitly self-limited.
- Responsive, keyboard, screen-reader, text-resize and performance validation for OP PH.
- Accessibility automation anywhere in the repo.
- Tests for the OP app and for 22 registry UI components.
- Editorial component extraction (Tier 0/1 remain System-local by decision).
- OP PH dossier is split across four documents plus the Study page rather than one
  Phase-08-shaped dossier.

### Duplicated (observed)

- The archive register exists twice: `apps/site/components/systems/op-ph-register.tsx`
  (inline styles) and `apps/op-ph/components/op-register.tsx` (registry `Button`).
- Document facts are repeated in `op-ph-entry.tsx` and `apps/op-ph/lib/documents.ts`.
- OP type CSS is repeated in `apps/site/app/globals.css` and `apps/op-ph/app/globals.css`.
- `apps/site/app/globals.css` itself contains two large `:root` / `.dark` token blocks
  (around lines 143–326 and 499–610) that re-declare surfaces, shadows and type tokens.
  Values agree today; the duplication is a maintenance hazard.

The consumer boundary makes some OP duplication deliberate, but the two registers
drifting apart is a real risk.

### Needs improvement

- Original-site evidence base (the core deliverable of this reassessment).
- One consolidated OP dossier with an explicit inheritance table (exists) plus the
  audit trail (missing).
- Stale `packages/themes` directory.
- No `research/` directory at the repository root; research lives under `content/` and
  `docs/systems/op-ph/`.
- OP app lacks a test harness.

## Risks carried into the reassessment

1. **Evidence drift**: the 2026-11-29 study and 2026-12-20 site map cannot be re-checked
   because their captures were not stored. New research must save artifacts, not just prose.
2. **Two expressions of OP PH** (site dossier vs standalone app) can diverge silently.
3. **Scope overlap**: the new brief's Phases 01–03 partly repeat work already done. The
   reassessment should extend and supersede that work with citations, not restart it.
4. **Uncommitted-work collisions**: another session may hold in-progress changes; the
   working tree was clean at the time of this audit.

## Recommendation

Treat the existing OP PH implementation as the baseline, not a draft to discard. Direct
the new effort at the missing evidence layer (Phase 01 captures), then use it to
correct or confirm the existing Study and `SITE-MAP.md` before any redesign.
