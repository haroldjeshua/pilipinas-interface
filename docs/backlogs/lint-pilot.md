# Design lint pilot

Status: pilot, warning-only. No rule is enforced in CI and no finding blocks a
merge. This note records what the tool can actually see in this repository
before any adoption decision.

## Setup

- Root dev dependencies: `@shadcn/lint@0.2.5`, `@typescript-eslint/parser@^8.61.1`.
- Root `eslint.config.mjs`: plugin registered for `apps/site/**/*.{ts,tsx}`;
  component recognition from `components.json` aliases plus an explicit
  `componentImports` pattern; a shared `note` points agents at the Colors page
  and each component's Customization boundary.
- Rules on warning: `no-restyle` with `allow: ["layout"]`, `no-unknown-classes`
  across the site; `no-raw-colors`, `no-arbitrary-values` and
  `require-static-classes` only on Button, Text Field and Card pages and their
  source files. `no-restyle` is off inside `components/ui/**`.
- `no-inline-styles` is deliberately not enabled. Motion, CSS-variable
  injection and font-variation settings need inline values here.

Compatibility checked: Node 22, ESLint 10.5, TypeScript ESLint 8.61, Tailwind
v4 with `components.json` pointing at `app/globals.css`. All resolved.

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
configuration. No package consumer exists today because `packages/*` has no
tracked source.

## Recorded exception: OotP PH light stage

`.system-theme-ootp-ph [data-scene-stage]` remaps the shared `Scene` dark
utilities with `!important`. This is deliberate: the paper stage is light in
both appearances, while the `Scene` primitive carries `dark:*` classes for
other Systems. The remaps are scoped to the stage only, so page-level chrome
keeps the site's dark tokens and its contrast. No lint rule was disabled, and
no new global token was added. The Stage E review confirmed the scope with
Lighthouse accessibility 1.00 on both the entry and its Study page.
