# Technical constraints

Phase 00 · hard rules the next phases must respect · 2026-12-23

Each constraint cites its source. "Must" means the repository already enforces it or
the project brief makes it non-negotiable.

## 1. Source of truth

- Foundations live in `apps/site/app/globals.css`; do not create a parallel token set. (`AGENTS.md`)
- Docs information architecture lives in `apps/site/lib/docs-nav.ts`; sidebar, pager,
  overview and titles all read from it. (`AGENTS.md`)
- Preferences live in `apps/site/lib/preferences.ts`; there is no second theme system.
- System specs live in `docs/systems/op-ph/`; visual rules in `DESIGN.md`, inheritance in
  `INHERITANCE.md`, site evidence in `SITE-MAP.md`.

## 2. Registry and components

- Never hand-edit `apps/site/public/r/*.json` or its CSS. Fix source, then run
  `node scripts/build-registry.mjs` from `apps/site`. (`SKILL.md`, `CONTRIBUTING.md`)
- After any registry change: `node scripts/smoke-install.mjs <item>`; a fresh project
  must pass `tsc` and `next build` or the item does not ship.
- New registry items need the one-sentence admission rule: *why would a Filipino
  builder's product need this in their next release?* (`CONTRIBUTING.md`)
- Reuse existing components and supported variants; never rebuild a component's design
  through classes. (`AGENTS.md`)
- One icon set (Keyline) behind `icon-context`; no second library or custom glyphs.

## 3. Consumer boundary

- `apps/op-ph` must never import from or reference `apps/site`. Components are registry
  copies under `components/ui`, `lib`, `hooks`. CI greps the source directories and fails
  on the literal `apps/site`. (`ci.yml`, `apps/op-ph/README.md`)
- Fixes go upstream in `apps/site`, then the registry is rebuilt and re-installed.
- App-owned expression (skin CSS, fonts) is allowed; app-owned forks of registry
  components are not.

## 4. Tokens and styling

- Prefer semantic tokens (`--background`, `--foreground`, `--surface-*`, `--fs-*`) over
  raw values; `--ph-*` national scales are reference-only. (`AGENTS.md`)
- No arbitrary Tailwind values when a token or scale exists.
- New global token/variant/registry item requires a documented justification.
- Design-rule lint warnings are advisory: fix real findings, never disable a rule;
  record exceptions in `docs/backlogs/lint-pilot.md`.

## 5. Framework

- Next.js 16.5.1: treat it as unfamiliar. Read the relevant guide in
  `node_modules/next/dist/docs/` before writing code; APIs and conventions may differ
  from training data. (`apps/site/AGENTS.md`, `apps/op-ph/AGENTS.md`)
- React 19.2, Tailwind v4, TypeScript strict, `@/*` path alias per app.
- Server Components by default; `"use client"` only where interaction requires it.
- `Button asChild` from a Server Component needs a component element (e.g. `next/link`
  `Link`), not a plain `<a>`; hydration can flip the element otherwise.
  (`component-guidance.ts`)

## 6. Toolchain and verification

- Node `>=22`, pnpm `10.33.4`.
- From `apps/site`: `npm run check:drift`, `npx tsc --noEmit`,
  `npx oxlint . --config ../../.oxlintrc.json`, `npx vitest run`, `npx next build`.
  (`AGENTS.md`)
- `check:drift` enforces: declared dependencies vs imports, SKILL.md inventory,
  docs pages vs registry items, docs-nav vs pages, contracts, catalog install commands,
  and per-component definition-of-done facts. (`scripts/check-drift.mjs`)
- OP app verification: consumer grep guard + `pnpm --filter op-ph build`.
- Tests: Vitest + jsdom + Testing Library. No accessibility automation exists; do not
  claim WCAG conformance from a Lighthouse score.

## 7. CI

- Push runs on `apps/site/**` and root tooling paths; pull requests run everything.
- Three jobs: registry artifacts in sync; site checks + OP guard/build; smoke install
  of all registry items in a fresh project.
- Committed registry artifacts must match source exactly.

## 8. Research and browser

- `op-proper.gov.ph` blocks non-browser clients (documented Cloudflare 403/challenge).
  Use a real browser session (`browse` tools), never curl/webfetch, for the original
  site. (`SITE-MAP.md`)
- `browse` can emulate viewports, evaluate DOM, and save full-page screenshots into the
  workspace; `browser` (in-app) is the fallback. Phase 01 uses `browse`.
- Save every capture with metadata; do not overwrite existing references.
- Record inaccessible pages as limitations; never fabricate content, dates, document
  numbers, offices or relationships.
- Distinguish observed facts, interpretations, recommendations and unverified
  assumptions in every research document.

## 9. Independence and content integrity

- This is an independent exploration, never an official government project. Never imply
  commission, affiliation or endorsement. (`SYSTEM.md`, `DESIGN.md`)
- Never use the presidential seal, wordmark or campaign identities as Pilipinas
  Interface branding. The seal appears only as contextual identification on the Systems
  index card, with the standing disclaimer. (`systems-assets.md`)
- No fabricated government information; sample/illustrative content is labeled.
- Summaries of official documents are always labeled summaries; provenance travels
  (type, number, signed date, office, source, PDF).

## 10. Worktree discipline

- Do not overwrite another session's in-progress work. Check `git status` before writing.
- Do not touch `initial-vision`, `ph-int-design-system` or `phase-*` branches.
- Record architectural changes under `docs/backlogs/`; keep documentation synchronized
  with reality.
- Do not present unfinished or hypothetical work as implemented.
