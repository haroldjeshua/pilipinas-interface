# Phase 01A — Tooling and architecture audit

Status: **historical baseline, decided.** This audit was recorded read-only on
2026-12-14 at commit `2081c2b`; the migration it informed was implemented the
same day and is recorded in [02](02-oxlint-migration-proposal.md). The committed
`.oxlintrc.json` is authoritative for current lint behaviour.

Question: **what does this repository actually contain today**, independent of past
plans or documentation?

This is part of a four-document sequence: [01 audit](01-tooling-audit.md) ·
[02 Oxlint proposal](02-oxlint-migration-proposal.md) ·
[03 UI SDK assessment](03-ui-sdk-integration-assessment.md) ·
[04 Color Picker pilot](04-color-picker-pilot-proposal.md). Links are relative to
`docs/backlogs/tooling-enhancement/`.

## 1. Summary of confirmed findings

| Area | Confirmed state | Evidence |
|---|---|---|
| Package manager | pnpm `10.33.4`, lockfile v9, workspaces `apps/*` + `packages/*` | `package.json:9`, `pnpm-workspace.yaml`, `pnpm-lock.yaml:1-5` |
| Runtime | Node `>=22` declared; local v`22.18.0`; CI uses 22 | `package.json:10-12`, `.github/workflows/ci.yml:24,38-41` |
| Workspace contents | Only `apps/site` carries tracked source; `packages/*` is empty of tracked code | `docs/backlogs/lint-pilot.md:79-80`, directory inventory |
| Framework | Next `16.2.9`, React / React DOM `19.2.7`, TypeScript `5.9.3` | `pnpm-lock.yaml:56-64,108-110` |
| Styling | Tailwind `4.3.1` with `@tailwindcss/postcss`; CSS-first config in `app/globals.css`; no `tailwind.config.*` | `postcss.config.mjs`, `components.json:6-12`, `globals.css:1-5` |
| Primitive layer | `@base-ui/react@1.9.0`; no Radix, cmdk, Ark, Downshift or Floating UI in source | `apps/site/package.json:13`, repo-wide import grep |
| Motion | `motion@14.14.0`, shared tiers in `lib/springs.ts`, `<MotionConfig reducedMotion="user">` | `package.json:19`, `lib/fluid-provider.tsx:46` |
| Lint | ESLint `10.5.0` flat config at repo root; site script `eslint . --no-warn-ignored` | `eslint.config.mjs`, `apps/site/package.json:7`, `pnpm-lock.yaml:14-31` |
| Formatting | No Prettier, Biome, oxfmt or format script; no stylistic ESLint rules | root + site `package.json`, `eslint.config.mjs` |
| Tests | Vitest `5.1.0` + jsdom + Testing Library; 6 test files; no Playwright | `apps/site/vitest.config.mts`, `apps/site/package.json:26-40`, test glob |
| CI | Three jobs: registry artifact diff, `tsc`/ESLint/drift/Vitest, fresh-install smoke | `.github/workflows/ci.yml:16-70` |
| Build verify | `next build` is required by `AGENTS.md:8` but **is not run in CI** | `AGENTS.md`, `ci.yml:30-46` |

## 2. Tooling detail

### 2.1 ESLint configuration (root `eslint.config.mjs`)

- Global ignores: `**/.next/**`, `**/node_modules/**`, `**/.source/**`,
  `**/next-env.d.ts`, `packages/**` (`eslint.config.mjs:8`).
- Base rules: all of `@next/eslint-plugin-next` `core-web-vitals` and
  `eslint-plugin-react-hooks` `recommended`, with
  `no-html-link-for-pages` and `no-page-custom-font` disabled
  (`eslint.config.mjs:10-21`).
- TypeScript: `...tseslint.configs.recommended` — **not** the type-checked preset
  (`eslint.config.mjs:22`).
- Design lint pilot: `@shadcn/lint@0.2.5` registered only for
  `apps/site/**/*.{ts,tsx}` with `ui: "@/components/ui"`,
  `componentImports: ["^@/components/"]`, and a shared `note` pointing at the
  Colors page and the component Customization boundary
  (`eslint.config.mjs:27-41`). Warnings only:
  - `shadcn/no-restyle` `["warn", { allow: ["layout"] }]` across the site;
  - `shadcn/no-unknown-classes` `"warn"` across the site;
  - `shadcn/no-raw-colors`, `no-arbitrary-values`, `require-static-classes`
    `"warn"` only on Button/Field/Card docs pages and five source files
    (`eslint.config.mjs:45-55`);
  - `no-restyle` off inside `apps/site/components/ui/**`
    (`eslint.config.mjs:56-59`).
- `no-inline-styles` is deliberately not enabled; motion and CSS-variable
  injection need it (`docs/backlogs/lint-pilot.md:18-19`).
- Known baseline: **0 errors / 127 advisory warnings** after the pilot fixes
  (`docs/backlogs/lint-pilot.md:63`, `plans/README.md:61`). Warnings do not fail
  CI because the script omits `--max-warnings`.

`@shadcn/lint` already depends transitively on `oxc-parser@0.148.0`
(`pnpm-lock.yaml:3810-3817`) — an Oxc component already exists in the tree,
but no Oxlint binary or config exists (repo-wide grep found no `oxlint` mention
outside the lockfile's Oxc bindings).

### 2.2 Verification baseline

From `apps/site`, the recorded gates are:

| Gate | Command | Baseline |
|---|---|---|
| Drift | `npm run check:drift` | `drift guard OK — 37 registry items, 31 component pages, 37 skill names` (`plans/README.md:73`) |
| Types | `npx tsc --noEmit` | exit 0 |
| Lint | `npx eslint . --no-warn-ignored` | 0 errors / 127 warnings |
| Tests | `npx vitest run` | plans recorded 4 files / 14 tests; **6 test files exist now** |
| Build | `npx next build` | 81 pages at the time of `plans/002` |
| Registry | `node scripts/build-registry.mjs` | regenerates `public/r/*.json` (never hand-edited) |
| Smoke | `node scripts/smoke-install.mjs <item> --from http://localhost:3100/r` | CI installs `location-selector` |

CI actually runs `tsc`, ESLint, drift and Vitest (`ci.yml:43-46`), plus a
registry rebuild/diff (`:25-28`) and a smoke install (`:62-70`). It does **not**
run `next build`; that remains a local/AGENTS.md gate.

### 2.3 Testing and CI practices

- `vitest.config.mts`: jsdom, `globals: true`, setup `./test/setup.ts`, include
  `**/*.test.{ts,tsx}`, alias `@` → app root.
- `test/setup.ts` is one line: `import "@testing-library/jest-dom/vitest";`.
- Test files: `components/ui/{avatar,badge,on-this-page}.test.tsx`,
  `components/systems/scene.test.tsx`, `lib/preferences.test.ts`,
  `lib/__tests__/psgc-regions.test.ts`. They are role/ARIA and pure-logic
  smoke tests, not exhaustive interaction suites.
- CI uses `pnpm/action-setup@v4` with version `10.33.4`, `setup-node@v4` with
  Node 22 and pnpm cache, `pnpm install --frozen-lockfile`, concurrency cancel
  in progress. Push trigger is limited to `apps/site/**` and the workflow file;
  PRs and manual dispatch always run.

## 3. Design-system architecture

### 3.1 Components and public surface

- `apps/site/components/ui/` contains 37 component `.tsx` files (including
  site-only `command-menu.tsx`, `date-picker-core.tsx`,
  `government-id-input.tsx`, `location-selector.tsx`) and 3 co-located tests.
  There is **no** `components/ui/index.ts`; components are imported by explicit
  `@/components/ui/<name>` paths (e.g.
  `app/docs/components/select/demo.tsx:4`).
- The public API is the **shadcn registry**, not a JS package:
  `scripts/build-registry.mjs:54-65` names the `UI_ITEMS`, and
  `lib/component-catalog.ts:12` emits
  `npx shadcn@latest add @pilipinas/<name>`. `SKILL.md:94` states the rule:
  "Copy-in, never a dependency."
- Named slots + `data-slot` attributes are the composition convention. React
  context is used only when descendants need live state (highlight, selection,
  shape/size); `Field` instead wires `aria-describedby` by querying DOM slots
  (`components/ui/field.tsx:118-146`).

### 3.2 Primitives and shared runtime

Base UI owns the hard interaction semantics across accordion, button, checkbox,
combobox, dialog, popover, radio, scroll-area, select, slider, switch, tabs,
tooltip and drawer (`sheet.tsx`). Calendar/Date Picker use `@daypicker/react`
(`docs/backlogs/date-picker-research.md:11-21`). The project's own layer is:

- `lib/popup.ts` — `PopupShield`, `popupMotionClass`, scroll classes,
  `POPUP_NAV_KEYS`, `isDisabledRow`;
- `hooks/use-fluid-hover.ts` — measured, index-based highlight overlays;
- `hooks/use-merge-split.tsx` — selection runs and merged highlight blocks;
- `lib/shape-context.tsx`, `lib/size-context.tsx`, `lib/surface-context.tsx`,
  `lib/elevated.tsx`, `lib/springs.ts`, `lib/icon-context.tsx` — the visual
  identity layer, bundled into the registry `core` item
  (`build-registry.mjs:30-52`);
- `hooks/use-keyboard-nav-gate.ts` and `command-menu.tsx:1452-1570` — focus-ring
  gating and global shortcut arbitration.

There is no home-grown floating-positioning or focus-trap module: those are
Base UI responsibilities. This matters for any behavior-layer migration.

### 3.3 Tokens, themes, accessibility

- `app/globals.css` is authoritative: `@theme inline` aliases semantic roles
  into Tailwind (`--color-*`, `--text-*`, `--color-surface-0..8`,
  `--shadow-surface-*`, `--focus-ring`, z-layers) at `:5-117`; light `:root`
  values at `:143-270`; dark overrides at `:272-326`; preferences remapping at
  `:1440-1531`; System scopes at `:726-949`.
- `--ph-*` national scales are **reference-only** (`:172-216`), mapped into
  `--fluid-accent` only through `[data-accent]` (`:1491-1496`).
- System themes are delta scopes (`.system-theme-op-ph`,
  `.system-theme-pilipinas-gov`), per the governance rule in
  `docs/backlogs/systems-architecture.md:68-75`.
- Accessibility practice: Base UI ARIA + repo-side `aria-describedby`
  wiring, `role="alert"`, `aria-current`, `aria-activedescendant`, named
  navigation, focus restoration on dismissal, `:focus-visible` ring and
  `prefers-reduced-motion` handling. Contracts are documented in
  `lib/component-contracts.ts`.

## 4. Dependency assessment

### 4.1 ESLint dependencies Oxlint could replace

| Installed dependency | Role today | Native Oxlint equivalent (documented) |
|---|---|---|
| `eslint@10.5.0` | runner | Oxlint runner |
| `@next/eslint-plugin-next@16.2.9` | `core-web-vitals` rules | built-in `nextjs` plugin |
| `eslint-plugin-react-hooks@7.1.1` | hooks rules | built-in `react` plugin (includes react-hooks rules) |
| `typescript-eslint@8.61.1` + `@typescript-eslint/parser@8.61.1` | `recommended` TS rules and parser for shadcn lint | built-in `typescript` plugin (default); parser no longer needed for native rules |

Oxlint documents 885+ rules and native `eslint`, `typescript`, `react`,
`nextjs`, `jsx-a11y`, `import`, `vitest` plugins (Oxc docs: linter overview,
built-in plugins). The current config uses **no type-aware rules**, so no
`tsrs`/`tsgolint` backend is required.

### 4.2 Dependencies that should remain, or need a decision

- **`@shadcn/lint@0.2.5`** — no native Oxlint equivalent. It is the only
  design-rule layer and is warning-only by decision
  (`docs/backlogs/lint-pilot.md:65-70`). Options: keep a narrow ESLint run for
  it, or try Oxlint's **alpha** JS-plugin path. Decision deferred to
  [02](02-oxlint-migration-proposal.md).
- **`turbo@2.9.18`** — orchestrates `dev`/`build`/`lint` across the workspace;
  unaffected by the linter swap.
- **`oxc-parser@0.148.0`** — transitive via `@shadcn/lint`; not a direct
  dependency and must not be hand-managed.

### 4.3 Compatibility concerns (confirmed constraints)

1. Oxlint JS plugins are **alpha**, do not support custom parsers and cannot
   run TypeScript type-aware rules (Oxc docs: JS plugins). `@shadcn/lint`
   currently resolves an optional `@typescript-eslint/parser`; compatibility
   must be proven in a pilot, not assumed.
2. Oxlint's `plugins` field **overwrites** the default plugin set; a config that
   lists only `react` would silently drop `typescript`/`eslint` rules.
3. `eslint . --no-warn-ignored` relies on ignore behavior; Oxlint ignores
   `.gitignore` and `.eslintignore` and uses `ignorePatterns`. Warning severity
   semantics differ only if `--max-warnings` is introduced — do not introduce
   it during migration.
4. Root config ignores `packages/**`; any new root config must preserve that
   or expand lint coverage deliberately.
5. `--fix` is not part of the current workflow. Oxlint's autofix must stay off
   until a baseline diff is reviewed.

### 4.4 UI-primitive overlap (for Phase 01C)

PH-INT already gets behavior from Base UI. Candidate overlaps with UI SDK
component names include Accordion, Alert/Dialog, Autocomplete/Combobox,
Avatar, Button, Calendar, Checkbox, Date Input/Picker, Field, File Input,
Input/Textarea, Listbox, Pagination, Popover, Progress, Radio, Scroll Area,
Select, Separator, Slider, Switch, Tabs, Toggle, Tooltip and Tree. Items with
**no** obvious UI SDK counterpart today: `location-selector`,
`government-id-input`, `banner`, `breadcrumb`, `empty-state`, `on-this-page`,
`code-block`, `sheet`, `table`, `ph-gov-theme`, plus the site's Command Menu.

Components where behavior composition is most plausibly valuable: Command
Menu (shortcut arbitration), Combobox/Select (highlight + typeahead),
Date Picker/Calendar (roving focus), and a future Color Picker (2-channel area,
channel sliders, swatches). All are hypotheses, not decisions.

## 5. Recommendations and boundaries

1. Treat the table in §1 and the ESLint inventory in §2.1 as the **baseline of
   record**; a migration is only valid if every current check is accounted for.
2. Do not add a formatter or CSS linter in this phase. There is no formatting
   contract to preserve and no CSS lint today; both would be new scope.
3. Do not change any dependency as part of this audit. Continue to
   [02](02-oxlint-migration-proposal.md) for the migration sequence.
4. Keep the split between shared identity (Foundations) and contextual
   identity (Systems) from `docs/backlogs/systems-architecture.md:22-31` intact;
   tooling changes must not leak visual decisions into components.

## 6. Open questions for the owner

- Is the 127-warning advisory pilot acceptable as the parity target, or should
  migration reduce it? (Recommendation: preserve the count, do not "fix" it
  as part of a tooling change.)
- Must `@shadcn/lint` survive the cutover, or can the design rules retire with
  ESLint once contracts and guidance remain the source of truth?
- Should CI gain `next build` in a later phase? Out of scope here.
