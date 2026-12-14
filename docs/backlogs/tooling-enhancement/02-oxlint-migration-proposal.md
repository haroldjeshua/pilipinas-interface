# Phase 01B — Oxlint migration proposal

Status: **decision record, implemented 2026-12-14.** The draft config below was
a proposal; the committed `.oxlintrc.json` is authoritative. See "Implementation
outcome" at the end of this document. Research date 2026-12-14. Baseline and
evidence: [01 audit](01-tooling-audit.md).

Question: **can ESLint be replaced without losing a check this project relies on?**

## 1. Current checks and their migration path

| Current check (`eslint.config.mjs`) | Severity today | Oxlint route | Parity status |
|---|---|---|---|
| `@next/next` `core-web-vitals` rules | error (preset) | native `nextjs` plugin (rules such as `nextjs/no-html-link-for-pages`, `nextjs/no-page-custom-font`, `nextjs/google-font-display` exist in the rules reference) | **Expected**, rule-by-rule comparison required |
| `react-hooks/recommended` | error (preset) | native `react` plugin: `react/rules-of-hooks` (pedantic), `react/exhaustive-deps` (correctness), `react/hooks` (suspicious) | **Expected**; pedantic rule must be named explicitly |
| `typescript-eslint` `recommended` | error (preset) | native `typescript` plugin (default), e.g. `typescript/no-explicit-any` | **Expected**; no type-aware rules are used today |
| `shadcn/no-restyle` + `allow: ["layout"]` | warn, site only, off in `components/ui/**` | no native rule. Oxlint **alpha** `jsPlugins` may load `@shadcn/lint`; otherwise retain a narrow ESLint invocation | **Unproven** — pilot gate |
| `shadcn/no-unknown-classes` | warn, site only | same as above | **Unproven** |
| `shadcn/no-raw-colors`, `no-arbitrary-values`, `require-static-classes` | warn, pilot file set only | same as above | **Unproven** |
| `no-inline-styles` intentionally absent | — | do not introduce | Preserved |
| Warnings non-blocking (`--no-warn-ignored`, no `--max-warnings`) | 127 warnings, exit 0 | keep warning severity; do not add `--max-warnings` | Preserved by configuration choice |

Oxlint's documented coverage (2026-12-14): 889 rules, 111 on by default,
native `eslint`, `typescript`, `unicorn`, `oxc`, `react`, `nextjs`, `jsx-a11y`,
`import`, `vitest`, `jest`, etc.; JS plugins are alpha and cannot use a custom
parser or TypeScript type-aware rules. Sources: Oxc linter overview, built-in
plugins, rules reference, JS plugins, "Migrate from ESLint".

## 2. Proposed configuration (draft — not applied)

The draft lives at the **repo root**, matching the current root `eslint.config.mjs`.
It is intentionally conservative: broad categories are off so enabling Oxlint
does not silently add hundreds of new findings, and the two Next rules disabled
today stay disabled.

```jsonc
// .oxlintrc.json — DRAFT for the parity pilot; do not commit during Phase 01.
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "ignorePatterns": [
    "**/.next/**",
    "**/node_modules/**",
    "**/.source/**",
    "**/next-env.d.ts",
    "packages/**"
  ],
  // `plugins` replaces the default set; list every native plugin wanted.
  "plugins": ["eslint", "typescript", "react", "nextjs"],
  "categories": {
    // Parity first: only the explicit rule set below is active.
    "correctness": "off",
    "suspicious": "off",
    "pedantic": "off",
    "perf": "off",
    "style": "off",
    "restriction": "off",
    "nursery": "off"
  },
  "env": { "browser": true, "es2022": true, "node": true },
  "settings": { "next": { "rootDir": "apps/site/" } },
  "rules": {
    // ==== parity set: generate this list from the ESLint presets in the pilot ====
    "nextjs/no-html-link-for-pages": "off",
    "nextjs/no-page-custom-font": "off",
    "react/rules-of-hooks": "error",
    "react/exhaustive-deps": "error",
    // remaining nextjs/* and typescript/* entries come from the parity table
    // ==== end parity set ====
    "eslint/no-unused-vars": "error",
    "typescript/no-explicit-any": "error"
  },
  "overrides": [
    {
      "files": ["apps/site/**/*.{ts,tsx}"],
      // Alpha path: prove or replace. Alias avoids a reserved-name clash.
      "jsPlugins": [{ "name": "shadcn", "specifier": "@shadcn/lint" }],
      "rules": {
        "shadcn/no-restyle": ["warn", { "allow": ["layout"] }],
        "shadcn/no-unknown-classes": "warn"
      }
    },
    {
      "files": [
        "apps/site/app/docs/components/{button,field,card}/**/*.{ts,tsx}",
        "apps/site/components/ui/{button,field,input,textarea,card}.tsx"
      ],
      "rules": {
        "shadcn/no-raw-colors": "warn",
        "shadcn/no-arbitrary-values": "warn",
        "shadcn/require-static-classes": "warn"
      }
    },
    {
      "files": ["apps/site/components/ui/**"],
      "rules": { "shadcn/no-restyle": "off" }
    }
  ]
}
```

Notes on the draft:

- The `rules` entries shown are illustrative; the final parity list must be
  produced by enumerating the rules in the three current preset objects and
  matching each to the Oxlint rules reference. Do not copy the draft as-is.
- `plugins` overwrites defaults; omitting `typescript` would drop the TS rules.
- `jsPlugins` in an `overrides` block is supported, but alpha. If `@shadcn/lint`
  cannot load there, the fallback is a second, narrow ESLint run, not a
  rewrite of the design rules.
- Oxlint respects `.gitignore` and `ignorePatterns`; no `.eslintignore` exists
  here. Type-aware backends (`tsrs`/`tsgolint`) are deliberately not installed:
  the current config has no type-checked rules.
- No `--fix`, no `--max-warnings`, no formatter. Oxfmt is a separate tool and
  this repo has no formatting contract to migrate.

## 3. Migration sequence (each step independently reversible)

1. **Capture baseline.** From `apps/site`, record the full ESLint JSON output
   (`--format json`) and the counts: 0 errors / 127 warnings by rule. Record
   `check:drift` (37/31/37), `tsc --noEmit`, `vitest run`, `next build`.
   Commit nothing in this phase.
2. **Generate the parity table.** Enumerate the exact rules contributed by
   `core-web-vitals`, `react-hooks/recommended` and `tseslint.recommended`;
   map each to an Oxlint rule name from the rules reference. Any rule with no
   equivalent is a STOP item for the owner.
3. **Parallel run (no CI change).** Add `oxlint` as a root devDependency and a
   `lint:oxlint` script only. Run Oxlint alongside ESLint; use
   `eslint-plugin-oxlint` to suppress overlapping ESLint diagnostics if the
   dual output is too noisy. Do not change `lint` or `ci.yml` yet.
4. **Prove `@shadcn/lint`.** Run the 127-warning pilot under the alpha JS plugin
   path. Compare per-rule counts and fix text. If parity cannot be demonstrated,
   keep ESLint solely for the design rules and mark the migration partial; do
   not silently drop the pilot.
5. **Equivalence review.** Produce a short report: new findings, lost findings,
   changed severities, and any `oxlint-disable` comments added. Review the
   diff with `AGENTS.md` rules 8–9 in mind — fix real violations, never add an
   unexplained exception.
6. **Cutover.** Point root and site `lint` scripts at Oxlint (plus the narrow
   ESLint run only if step 4 requires it), update `ci.yml:44` and the documented
   verification commands in `AGENTS.md`, `CONTRIBUTING.md` and `plans/*`
   baselines as a separate, explicit change.
7. **Remove dependencies.** Only after CI has been green on the new setup:
   remove `eslint`, `@next/eslint-plugin-next`, `eslint-plugin-react-hooks`,
   `typescript-eslint` and `@typescript-eslint/parser` as applicable. Keep
   `@shadcn/lint` if step 4 kept it.
8. **Post-cutover verification.** `check:drift`, `tsc --noEmit`, new lint,
   `vitest run`, `next build`, registry rebuild and smoke install all pass.

## 4. Dependency changes (proposed, deferred)

| Action | Package | Reason |
|---|---|---|
| Add (root, dev) | `oxlint` | replacement runner |
| Add temporarily (root, dev) | `eslint-plugin-oxlint` | de-duplicate parallel run; remove at cutover |
| Keep until step 4 decided | `@shadcn/lint`, `@typescript-eslint/parser` | design rules have no native equivalent |
| Remove at step 7 | `eslint`, `@next/eslint-plugin-next`, `eslint-plugin-react-hooks`, `typescript-eslint` | covered natively |
| Do not add | `oxfmt`, `prettier`, `biome`, `tsrs`, `tsgolint` | no formatting contract; no type-aware rules |

## 5. Benefits and tradeoffs

**Benefits:** documented 50–100× speed claim (vendor benchmark, not independently
verified here); one native rule set for TS/React/Next; agent-readable
diagnostics; no TypeScript type-check backend needed for today's config.

**Tradeoffs:** `@shadcn/lint` is the only design-rule layer and is not natively
ported; JS plugins are alpha and cannot cover type-aware rules. The 127 warnings
are advisory and deliberately non-blocking — an accidental `--max-warnings` or
category promotion would turn a known finding set into a build failure. A second
runner during migration adds configuration surface, even if temporary.

## 6. Risks, false positives and unresolved questions

- **Rule-name drift:** native rules use plugin prefixes (`react/exhaustive-deps`,
  `nextjs/no-html-link-for-pages`) and different category defaults from ESLint
  presets. A category-based config can add checks the project never opted into.
- **@shadcn/lint compatibility:** it resolves an optional
  `@typescript-eslint/parser` and uses an Oxc parser transitively; alpha JS
  plugin support must be tested against its actual rule implementations.
- **ESLint 10 flat-config semantics:** `--no-warn-ignored` suppresses file-ignored
  warnings. Preserve the equivalent ignore list; do not "improve" it mid-migration.
- **CI coverage:** CI does not run `next build`; a lint-only cutover can pass CI
  while breaking the local build gate. Keep the full post-cutover sequence.
- **Unresolved:** should the advisory warning count be reduced before or after
  cutover? Recommendation: after, and in a separate change.

## 7. Is a CSS linter necessary?

No, not for this migration. Oxlint does not lint CSS, and the current stack has
no CSS linter; `@shadcn/lint` reads class strings through Tailwind/theme
discovery rather than parsing stylesheets. Adding Stylelint, Oxfmt or any other
tool would be new scope. If design-rule enforcement in stylesheets later becomes
a requirement, the Systomic Stylelint companion is the candidate — evaluated
separately below.

## 8. Systomic as a separate design-system lint layer

Systomic (`npm systomic@0.5.0`, MIT, maintainer `iduuck`) is an **Oxlint JS
plugin** plus optional Stylelint companion. It checks component contracts
expressed as `@systomic-*` comments, motion durations, focus/touch targets,
concentric radii, token usage and date libraries. It is unrelated to
`@shadcn/lint` (different owner; shadcn's plugin runs in ESLint or Oxlint and
derives suggestions from components/variants/theme).

**Compatibility:** it depends on Oxlint's alpha JS plugin support; its own
docs warn that misconfigured `alias`/`packages`/`stylesheets` can silently skip
components. That is a direct fit risk with this repo's `@/` alias and its
`components/ui` + `lib` split. Its recommended/suggestions presets also encode
motion durations that may conflict with `lib/springs.ts` tiers.

**Recommendation:** do not install Systomic in this phase. Revisit only if the
owner wants contract enforcement at call sites *and* a pilot proves it sees
every component in `apps/site/components/ui`. It is not a prerequisite for the
Oxlint migration and must not be bundled into it.

## 9. Recommendation

**Migrate, but in two stages and with an explicit decision point at
`@shadcn/lint`.** Native parity for Next, React hooks and TypeScript is well
supported; the design lint pilot is the only blocker. If the alpha JS plugin
cannot reproduce the 127 advisory warnings, the responsible outcome is a
partial migration (Oxlint for code rules, narrow ESLint for design rules), not
a silent loss of checks. No dependency or config change should land before the
owner approves this proposal.

## Implementation outcome (2026-12-14)

Approved and implemented. `@shadcn/lint` loaded successfully as an Oxlint JS
plugin, so no second ESLint run was needed. The committed config uses 79
explicit parity rules and the original design-rule scoping.

- ESLint baseline immediately before cutover: **0 errors / 105 warnings**
  (`no-arbitrary-values` 73, `no-raw-colors` 13, `no-restyle` 14,
  `no-unknown-classes` 4, `require-static-classes` 1). Every rule count was
  reproduced under Oxlint.
- One real finding was fixed at source: `fromIdx` in
  `apps/site/scripts/smoke-install.mjs` is never reassigned, so `let` became
  `const`. The old TypeScript preset had scoped `prefer-const` to `*.ts/tsx`
  and never covered `.mjs`.
- Two stricter native React Compiler rules produced findings the previous setup
  did not enforce: `react/purity` (`date-picker-core.tsx:1223`) and `react/refs`
  (`button.tsx:362`, a false positive on forwarded refs). Both are advisory
  warnings with the rationale recorded in `.oxlintrc.json` and
  `docs/backlogs/lint-pilot.md`.
- Final lint state: **0 errors / 107 warnings**; `--max-warnings` and
  `--deny-warnings` are not used. `check:drift`, `tsc --noEmit`, `vitest run`
  (6 files / 21 tests) and `next build` all pass. No registry source changed,
  so no rebuild or smoke install was required for the lint cutover.
