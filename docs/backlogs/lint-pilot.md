# Design lint pilot

Status: pilot, warning-only. No rule is enforced in CI and no finding blocks a
merge. This note records what the tool can actually see in this repository
before any adoption decision.

## Setup

- Root dev dependencies: `oxlint@1.98.0`, `@shadcn/lint@0.2.5`, `turbo`. ESLint,
  `@next/eslint-plugin-next`, `eslint-plugin-react-hooks`,
  `typescript-eslint` and `@typescript-eslint/parser` were removed.
- Root `.oxlintrc.json`: native `eslint`/`typescript`/`react`/`nextjs` plugins
  with an explicit parity rule set generated from the old ESLint presets; the
  `@shadcn/lint` rules run through Oxlint's `jsPlugins` (alpha) with the same
  scoping as before — `apps/site/**/*.{ts,tsx}` for `no-restyle` and
  `no-unknown-classes`, the value rules only on Button/Field/Card pages and
  source, and `no-restyle` off in `components/ui/**`.
- `settings.shadcn` keeps the `ui` alias, `componentImports` pattern and the
  shared `note` pointing at the Colors page and each Customization boundary.
- `no-inline-styles` is deliberately not enabled. Motion, CSS-variable
  injection and font-variation settings need inline values here.
- No formatter and no CSS linter have been added.

Compatibility checked: Node 22, Oxlint 1.98, `@shadcn/lint` 0.2.5 as an Oxlint
JS plugin, Tailwind v4 with `components.json` pointing at `app/globals.css`.
All resolved. The `jsPlugins` path is alpha; if it regresses, the fallback is
to restore a narrow ESLint run for the design rules rather than drop them.

## Findings

An unscoped run produced 2,651 warnings; the scoped run above produces 133:

| Rule | Scoped warnings | What it shows |
|---|---:|---|
| `no-arbitrary-values` | 75 | Mostly deliberate arbitrary CSS (`[text-box:trim-both_cap_alphabetic]`, `text-[length:var(--fs-*)]`, `--btn-*` variables). A few have on-scale equivalents, e.g. `min-h-[64px]` → `min-h-16`. |
| `no-raw-colors` | 33 | Raw neutral utilities in docs chrome (`border-neutral-200`, `text-neutral-400`). Theme discovery works: suggestions name real tokens such as `border-border`, `border-muted` and the theme file. |
| `no-restyle` | 17 | Component and variant discovery works. It names the owning component and its source file, and lists Button's real variants in the fix text. |
| `no-unknown-classes` | 7 | Three `className="lede"` uses have no CSS declaration anywhere; four are marker classes used by arbitrary variants or selector hooks. |
| `require-static-classes` | 1 | A dynamic class expression in a pilot source file cannot be statically checked. |

Answers to the pilot questions:

1. Components are recognized: findings name Button, CardContent, ScrollArea,
   Skeleton, BreadcrumbList and FluidHoverHighlight with their source paths.
2. The theme is understood: raw-color errors list declared semantic tokens and
   point at `apps/site/app/globals.css`.
3. Layout is distinguished from restyling. `w-full` and margin classes pass;
   `rounded-lg`, `p-2`, `gap-4` and color overrides on components are reported.
4. Raw colors and arbitrary values are found, with correct spelling suggestions
   for on-scale values.
5. Existing `cva` variants and typed size unions are read; Button's fix text
   lists its actual variants.
6. Legitimate patterns that produce noise: typography trim utilities, type
   ladder fallbacks, private CSS variables, marker classes consumed by
   arbitrary variants, and `cn()` expressions with computed values.
7. The shared `note` plus the scoped rule set are enough for a contributor to
   read a warning without learning a second vocabulary.

Real candidates, now resolved:

- `gap-4` on `CardContent` in `app/implementation/scholarship-application/demo.tsx`
  moved to a plain wrapper, leaving the card's own spacing contract intact.
- Typography overrides on `Button` in `components/systems/foundation-lab.tsx`
  moved to a label span; the button keeps its type treatment.
- Three `className="lede"` uses under `app/systems/[slug]/` were dead classes;
  they now carry real paragraph utilities.

The scoped warning count fell from 133 to 127 after these fixes.

## Recommendation

Keep the pilot at warning level. Do not add these rules to CI, do not convert
them to errors, and do not enable `no-inline-styles` in this phase. The checks
are most valuable where agents edit consumer code; the component internals are
already covered by the contracts in `apps/site/lib/component-contracts.ts`.

Before any enforcement: document the deliberate arbitrary-value exceptions as
an allow list, and decide whether marker classes should be declared with
`@utility` or exempted by name.

Distribution: the warning set is repository-local. Registry and copyable-source
consumers own their code and their own lint config; contract boundaries travel
as the component docs and the typed contract module, not as a hidden package
configuration. No package consumer exists today: the retired `packages/*`
workspace glob was removed from `pnpm-workspace.yaml` on 2026-12-15.

## Recorded exception: OotP PH light stage

`.system-theme-ootp-ph [data-scene-stage]` remaps the shared `Scene` dark
utilities with `!important`. This is deliberate: the paper stage is light in
both appearances, while the `Scene` primitive carries `dark:*` classes for
other Systems. The remaps are scoped to the stage only, so page-level chrome
keeps the site's dark tokens and its contrast. No lint rule was disabled, and
no new global token was added. The Stage E review confirmed the scope with
Lighthouse accessibility 1.00 on both the entry and its Study page.

## Migration to Oxlint (2026-12-14)

The tool moved from ESLint 10 to Oxlint 1.98 with no loss of the advisory
design checks. An ESLint JSON baseline taken before the change recorded
**0 errors / 105 warnings**: `no-arbitrary-values` 73, `no-raw-colors` 13,
`no-restyle` 14, `no-unknown-classes` 4, `require-static-classes` 1. The
first Oxlint run reproduced each rule's warning count exactly.

Two differences were found and handled:

1. `apps/site/scripts/smoke-install.mjs` — `prefer-const` was newly reported
   because the old TypeScript preset scoped that rule to `*.ts/tsx/mts/cts`
   and never covered `.mjs`. The `fromIdx` binding is never reassigned, so it
   was changed from `let` to `const` at source.
2. Native React Compiler rules in Oxlint are stricter than
   `eslint-plugin-react-hooks@7.1.1` under the old config. `react/purity` on
   `components/ui/date-picker-core.tsx:1223` (`new Date()` during render) and
   `react/refs` on `components/ui/button.tsx:362` (a forwarded `ref` passed to
   `cloneElement`) produced findings the previous setup did not enforce.
   Both rules are **advisory warnings**, not errors, with the rationale
   recorded in `.oxlintrc.json`. They remain visible; promoting either to an
   error requires fixing the source first, not silencing the rule.

Known findings after migration: 107 warnings (the 105 design warnings above
plus the two React Compiler findings). On 2026-12-15 the unused site-only file
`components/home-collage.tsx` was deleted, removing three `no-restyle`
warnings; the current count is **104 warnings / 0 errors**. None fail CI;
`--deny-warnings` and `--max-warnings` are deliberately not used. Verification:
`pnpm lint` from the repo root, or `npx oxlint . --config ../../.oxlintrc.json`
from `apps/site`.

## Recorded exception: marker classes

`shadcn/no-unknown-classes` reports `sh-theme`, `sh-numbered`,
`table-row-highlight` and `is-active`. These are marker classes, not utilities:
`is-active` is consumed by the arbitrary variant
`group-[.is-active]/row:text-foreground` in `components/ui/table.tsx`;
`sh-theme` scopes Shiki CSS variables; `sh-numbered` and
`table-row-highlight` have no in-repo CSS and appear intended for registry
consumers. They remain advisory warnings. No rule is disabled and no marker
was silently removed.

## Recorded exception: navigation-menu demo restyle warnings

The Navigation Menu demo (`app/docs/components/navigation-menu/demo.tsx`)
passes layout and typography classes to components that own them:
`NavigationMenuLink` receives `gap-1.5`, `rounded-lg`, `p-3`, `text-sm`,
`transition-colors`, `duration-150` and `hover:no-underline`;
`NavigationMenuPanel` receives `p-2`;
`NavigationMenuGroup` receives `gap-3`;
and `FluidHoverHighlight` receives `rounded-lg`. These are advisory
`shadcn/no-restyle` warnings, not errors. They are deliberate: the demo
composes the primitive from the outside (data in, markup out) to show consumer
usage, and the primitive's own contract does not expose variants for these
treatments. No rule was disabled.
