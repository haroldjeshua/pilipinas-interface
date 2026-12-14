# Plan 002: Promote On this page to a registry item without a second implementation

> **Executor instructions**: Follow this plan step by step. Run every verification
> command and confirm the expected result before moving to the next step. If
> anything in "STOP conditions" occurs, stop and report — do not improvise. When
> done, update the status row for this plan in `plans/README.md`.
>
> **Drift check (run first)**: `git diff --stat 0d2cc64..HEAD -- apps/site/components/on-this-page.tsx apps/site/components/ui/on-this-page.tsx apps/site/components/docs-article.tsx apps/site/components/systems/entry-system-shell.tsx apps/site/lib/component-catalog.ts apps/site/lib/component-guidance.ts apps/site/lib/component-contracts.ts apps/site/lib/docs-nav.ts SKILL.md apps/site/scripts/build-registry.mjs`
> Expected: no output. If any of those files changed since `0d2cc64`, compare the
> "Current state" excerpts against live code and treat a mismatch as a STOP.

## Status

- **Priority**: P1
- **Effort**: M
- **Risk**: LOW–MED
- **Depends on**: none (can run after or alongside `plans/001-stepper-spike.md`)
- **Category**: tech-debt
- **Planned at**: commit `0d2cc64`, 2026-12-10
- **Issue**: none

## Why this matters

`OnThisPage` already works in two real contexts — docs articles and System
dossiers — and the master inventory names "On-page navigation / table of contents"
as a catalog item. Shipping it as a registry item is the same promotion move the
project already made for Slider: move proven site source into the catalog, do not
write a second implementation. The newly bidirectional drift guard requires every
`registry:ui` item to carry a docs page, demo, catalog entry, guidance entry and
contract, so this plan must complete all five facts rather than just add a JSON
entry.

The site-specific route gate must leave the reusable module. A consumer should
get a TOC, not an opinion about which of *our* routes deserve one.

## Current state

Read these files before editing. Facts and short excerpts:

- `apps/site/components/on-this-page.tsx:11-15` — exported `TocItem { id, text, level: 2 | 3 }`.
- `apps/site/components/on-this-page.tsx:30-53` — `scanScope()` finds `[data-toc-scope]`,
  scans `h2, h3`, skips `[data-toc-ignore]`, assigns stable `id`s and `scrollMarginTop`.
- `apps/site/components/on-this-page.tsx:65` — `export function OnThisPage({ items: itemsProp }: { items?: TocItem[] })`.
- `apps/site/components/on-this-page.tsx:100-104` — site policy lives here today:
  `const allowed = itemsProp !== undefined || pathname.startsWith("/docs/components/");`
  and the component returns `null` when not allowed. This line must not appear in
  the registry module.
- `apps/site/components/on-this-page.tsx:119-136` — anchor links, `aria-current="location"`,
  click handler calls `scrollIntoView({ behavior: "smooth", block: "start" })` and `history.replaceState`.
- `apps/site/components/docs-article.tsx:41` — `<OnThisPage />` inside a sticky aside.
- `apps/site/components/systems/entry-system-shell.tsx:3,29` — imports `OnThisPage` and
  `TocItem` from the same module and renders `<OnThisPage items={toc} />`.
- `apps/site/lib/docs-nav.ts:57` — component-nav entry shape:
  `{ label: "Skeleton", slug: "skeleton", category: "Actions and feedback", note: "..." }`.
- `apps/site/lib/component-catalog.ts` / `component-guidance.ts` / `component-contracts.ts`
  — exemplar entry for `skeleton` in each; match it exactly in shape and tone.
- `apps/site/scripts/build-registry.mjs:59-62` — the name list that must include
  a new item; `:296-308` — exemplar item object for `skeleton`.
- `apps/site/public/r/skeleton.json:1-21` — target artifact shape. Generated; never hand-edit.

Conventions to preserve: `"use client"` at the top of the moved module, semantic
tokens over raw values where practical, no new dependency, one icon set, motion
only through `lib/springs.ts` tiers with reduced motion, and "one origin per fact"
(source → catalog/guidance/contract → docs → SKILL → registry → smoke install).
The registration/acceptance gates are in `CONTRIBUTING.md:26-38`.

## Commands you will need

Run from `apps/site` unless noted.

| Purpose | Command | Expected on success |
|---|---|---|
| Drift guard | `npm run check:drift` | `drift guard OK — 37 registry items, 31 component pages, 37 skill names` |
| Typecheck | `npx tsc --noEmit` | exit 0, no output |
| Lint | `npx oxlint . --config ../../.oxlintrc.json` | 0 errors (107 pre-existing advisory warnings acceptable; no new warnings in changed files) |
| Tests | `npx vitest run` | 4 files, tests pass, including the new ones |
| Build | `npx next build` | compiles, TypeScript step passes, 81 static pages (one more than baseline 80) |
| Registry rebuild | `node scripts/build-registry.mjs` | exits 0; writes `public/r/*.json` |
| Smoke install | `node scripts/smoke-install.mjs on-this-page --from http://localhost:3001/r` | prints `[smoke] OK — 1 items from ...` |
| Drift check | `git diff --stat 0d2cc64..HEAD -- <in-scope paths>` | only in-scope paths |

If no dev server is available for the smoke install, start one with
`npm run dev -- --port 3001` from `apps/site` and wait for `Ready` before running
the smoke command. Do not use a different port without updating `--from`.

## Scope

**In scope** (the only files you may create or modify):

- `apps/site/components/ui/on-this-page.tsx` (create: moved source)
- `apps/site/components/on-this-page.tsx` (replace with a thin site wrapper)
- `apps/site/components/ui/on-this-page.test.tsx` (create)
- `apps/site/app/docs/components/on-this-page/page.tsx` (create)
- `apps/site/app/docs/components/on-this-page/demo.tsx` (create)
- `apps/site/lib/component-catalog.ts`
- `apps/site/lib/component-guidance.ts`
- `apps/site/lib/component-contracts.ts`
- `apps/site/lib/docs-nav.ts`
- `SKILL.md` (one inventory line)
- `apps/site/scripts/build-registry.mjs` (name list + item object)
- `apps/site/public/r/*.json` (regenerated only — never hand-edited)
- `docs/backlogs/on-this-page-registry.md` (create)
- `plans/README.md` (status row only)

**Out of scope** (do NOT touch, even though they look related):

- `apps/site/app/docs/foundations/*` — no foundation redesign
- `apps/site/components/docs-sidebar.tsx`, `apps/site/components/systems/*sidebar*.tsx`
  and `entry-system-nav.tsx` — sidebar unification is a separate finding
- Any new npm dependency, lockfile change or icon library
- `apps/site/components/ui/command-menu.tsx` and the site-only Command Menu —
  `SKILL.md` explicitly says there is no registry item for it
- Any change to the public shape of `public/r/*.json` beyond a new item

## Git workflow

- Branch: `advisor/002-on-this-page-registry-item`
- Commit per logical unit (move + wrapper; docs facts; registry + verification).
- Message style: conventional commits, matching `git log`, e.g.
  `feat(registry): add on-this-page item`.
- Do NOT push or open a PR unless the operator instructs it.

## Steps

### Step 1: Move the source into `components/ui`

Create `apps/site/components/ui/on-this-page.tsx` by moving the existing module
verbatim, then make exactly these changes:

1. Delete `import { usePathname } from "next/navigation";` and every use of it.
2. Delete the `allowed` pathname gate at lines 100-104. The reusable component
   renders whenever it has items.
3. Keep `TocItem`, `scanScope()`, `data-toc-scope`, `data-toc-ignore`, the scroll
   spy and `aria-current="location"` unchanged.
4. Add an optional `scope?: string` prop, default `"[data-toc-scope]"`, used by
   `scanScope` instead of the hard-coded selector.
5. Change the smooth scroll so it respects reduced motion: check
   `window.matchMedia("(prefers-reduced-motion: reduce)").matches` and pass
   `behavior: "auto"` when true, otherwise `"smooth"`. No new dependency.

**Verify**: `npx tsc --noEmit` → exit 0. `grep -n "usePathname\\|docs/components" apps/site/components/ui/on-this-page.tsx` → no matches.

### Step 2: Replace the site module with a thin wrapper

Replace `apps/site/components/on-this-page.tsx` with a small client module that:

1. Imports `OnThisPage` and `type TocItem` from `@/components/ui/on-this-page`.
2. Re-exports `TocItem` so `entry-system-shell.tsx:3` keeps compiling unchanged.
3. Calls `usePathname()` and returns `null` unless `items` was provided or the
   pathname starts with `/docs/components/` — the old policy at lines 100-104,
   now in the site layer only.
4. Forwards all props to the ui module.

Do not change `docs-article.tsx` or `entry-system-shell.tsx`.

**Verify**: `npx tsc --noEmit` → exit 0; `grep -rn "scanScope\\|scrollMarginTop" apps/site/components --include=*.tsx` → matches only the ui module.

### Step 3: Add the automated test

Create `apps/site/components/ui/on-this-page.test.tsx` following
`apps/site/components/systems/scene.test.tsx:1-34`. Cover:

- explicit `items` render a `nav` named "On this page" with one link per item;
- the first item carries `aria-current="location"` on initial render;
- headings inside `[data-toc-ignore]` are excluded when scanning (render a
  `[data-toc-scope]` fixture with an ignored `h2` and a normal `h2`).

Mock `matchMedia` in the test only if the reduced-motion check needs it; do not
add a package.

**Verify**: `npx vitest run` → 4 files pass, including the new test.

### Step 4: Add the docs page and demo

Create `apps/site/app/docs/components/on-this-page/demo.tsx` with a live specimen:
a bounded `div data-toc-scope` containing a few `h2` headings and one
`data-toc-ignore` heading, rendering `<OnThisPage />` beside the content. Use
existing semantic tokens; do not invent colors.

Create `apps/site/app/docs/components/on-this-page/page.tsx` using
`ComponentArticle` with `slug="on-this-page"`, title "On this page", a lede that
says it is a right-rail contents list for long-form pages, the demo as the first
child, then sections: Composition, Props (`items`, `scope`), Behavior and states,
Accessibility (`aria-current`, keyboard links, named nav), Responsive (hidden on
narrow shells by the consumer), Related (Docs article, Systems dossiers, Motion).

**Verify**: `npx next build` → succeeds; browse `/docs/components/on-this-page` if
a dev server is available and confirm one specimen renders with no console error.

### Step 5: Add the five catalog facts and docs nav

In `lib/component-catalog.ts` add an `on-this-page` entry with `title`,
`install("on-this-page")`, a short copyable `code` string and `brief("on-this-page")`.
In `lib/component-guidance.ts` add `usage`, `do`, `dont` — do: pass explicit items
for server-known sections; don't: use it as site navigation or hide its links in a tooltip.
In `lib/component-contracts.ts` add a contract following the skeleton exemplar:
responsibility, variants (scanned vs explicit items), sizes, states, composition,
consumerMayOverride, controlled, accessibility, note ("the site route gate lives
outside the registry item").
In `lib/docs-nav.ts` add `{ label: "On this page", slug: "on-this-page", category: "Navigation", note: "..." }`.
In `SKILL.md` add one inventory line under Components:
`- \`@pilipinas/on-this-page\`; right-rail contents list, scanned or explicit items.`

**Verify**: `npm run check:drift` → OK with `37 registry items, 31 component pages, 37 skill names` (the registry entry comes in Step 6, so if the guard complains about a missing registry item there, complete Step 6 first and re-run).

### Step 6: Register and verify

In `apps/site/scripts/build-registry.mjs`, add `"on-this-page"` to the name list
at lines 59-62 and add an item object next to `skeleton`: `type: "registry:ui"`,
`dependencies: []`, `registryDependencies: [self("core")]`, one file at
`registry/default/ui/on-this-page.tsx` targeting `components/ui/on-this-page.tsx`,
`categories: ["components"]`. Run `node scripts/build-registry.mjs`. Never edit
`public/r/*.json` by hand.

Create `docs/backlogs/on-this-page-registry.md` recording: source moved from
`components/on-this-page.tsx` to `components/ui/on-this-page.tsx`; the route gate
stays in the thin site wrapper; the two call sites were not changed; this is an
architectural change under the repo guidance.

**Verify** (in order, each must pass before the next):
`node scripts/build-registry.mjs` → exit 0;
`npm run check:drift` → OK with 37/31/37;
`npx tsc --noEmit` → exit 0;
`npx oxlint . --config ../../.oxlintrc.json` → 0 errors;
`npx vitest run` → all pass;
`npx next build` → succeeds;
`node scripts/smoke-install.mjs on-this-page --from http://localhost:3001/r` → `[smoke] OK — 1 items ...`.

## Test plan

- New file `apps/site/components/ui/on-this-page.test.tsx`.
- Structural pattern: `apps/site/components/systems/scene.test.tsx:1-34`.
- Cases: explicit items naming and aria-current; scan respects `data-toc-ignore`;
  reduced-motion scroll choice (only if a jsdom-safe assertion is available).
- Verification: `npx vitest run` → all suites pass with the new file included.

## Done criteria

- [ ] `apps/site/components/ui/on-this-page.tsx` exists and contains no `usePathname` or hard-coded `/docs/components/` check
- [ ] `apps/site/components/on-this-page.tsx` is a thin wrapper only; both existing call sites still compile unchanged
- [ ] Docs page, demo file, catalog, guidance, contract, docs-nav and SKILL entries exist
- [ ] `public/r/on-this-page.json` was generated by `node scripts/build-registry.mjs`, never hand-edited
- [ ] `npm run check:drift` → OK with 37 registry items, 31 component pages, 37 skill names
- [ ] `npx tsc --noEmit`, `npx oxlint . --config ../../.oxlintrc.json`, `npx vitest run`, `npx next build` all pass
- [ ] Smoke install for `on-this-page` passes from the local registry
- [ ] `docs/backlogs/on-this-page-registry.md` exists
- [ ] No files outside the in-scope list are modified (`git status --short`)
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- The "Current state" excerpts do not match the live code.
- Moving the source requires importing a local lib module that `core` does not ship.
- The site wrapper needs behavior beyond the documented pathname gate.
- `check:drift` reports a dependency that the registry item does not declare.
- The smoke install fails for a reason other than an unavailable dev server.
- Any verification fails twice after a reasonable fix attempt.

## Maintenance notes

- Future changes to `data-toc-scope` or `data-toc-ignore` markup affect both the
  docs shell and System shells; review those two consumers when editing `scanScope`.
- A reviewer should check that the site wrapper contains the only route-specific
  logic and that no second TOC implementation was left behind.
- Deliberately deferred: sidebar navigation (separate finding), `Command Menu`
  (explicitly not a registry item), and changing the docs shell's width or rail.
