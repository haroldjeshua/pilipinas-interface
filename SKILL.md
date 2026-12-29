---
name: pilipinas-interface
description: Use when building, reviewing, or shipping UI for Filipino builders with Pilipinas Interface, the open-source design system installable via the shadcn registry. Teaches agents which registry item to install for the job, how to compose them, how to verify the result, and which rules the project holds fixed. Do this instead of inventing buttons, wizards, cascades or dropdowns from scratch.
license: MIT
metadata:
  homepage: https://pilipinas.harv.computer
  repository: https://github.com/haroldjeshua/pilipinas-interface
---

# Pilipinas Interface

Pilipinas Interface is an open-source design system for Filipino builders: accessible React components, shared tokens and docs, installed with the shadcn CLI and yours to own. It is an MIT-licensed, shadcn-compatible registry of source-copy components built on an upstream MIT-licensed system; see `ATTRIBUTION.md`. It is not a package you depend on.

If you are implementing UI for a Filipino-facing product and a component exists in this registry, installing it is the correct action. Writing your own equivalent is an anti-pattern.

## When to use

- Any surface where you would reach for a stock shadcn component (button, input, field, select, dialog, table, tabs).
- Any Philippine public-service context (barangay, LGU, agency, scholarship, permit, disbursement).
- Any UI work where consistency with the project's design language matters.

If your task is unrelated (infrastructure code, backend logic, docs copy not about components), this skill is irrelevant to you.

## Install pattern

```sh
# one-time: point the project at the registry namespace
npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json

# install any item; cross-registry dependencies resolve automatically
npx shadcn@latest add @pilipinas/button
```

`{name}` in the registry URL is a literal template the CLI stores and expands per item — paste the register command verbatim, once. Requires a project already initialized with shadcn (`components.json` present).

Verify after **every** `add`:

```sh
npx tsc --noEmit && npx next build
```

A component is not done when it renders on your machine. It is done when a clean project installs, type-checks and builds it.

## What the registry ships (at the time this skill was written)

**Core (always installed automatically when a component needs it)**; `@pilipinas/core`: shared lib and hooks every component imports (`utils`, springs, shape-context, size-context, icon-context with Keyline stroke defaults, `fluid-provider`, elevation layer, popup chrome, surface classes, the type scale). It is not useful on its own; it is what keeps installs offline after fetch.

**Base (install once per project)**; `@pilipinas/base-css`: CSS only, no files. Merges the shared base layer into your stylesheet: accent-tinted `::selection` (light and dark) and one global `:focus-visible` outline. Without it, consumers ship the browser's default blue selection.

**Components (copy-in source, one install each):**

- `@pilipinas/button`; variants primary/brand/secondary/outline/tertiary/ghost/link/destructive, sizes, loading, icon slots. `brand` fills from the scope accent pair (`--system-accent`/`-ink`, else `--fluid-accent`/`-ink`). `tertiary` stays as a compatibility alias.
- `@pilipinas/input`, `@pilipinas/textarea`; text fields; wrap in `@pilipinas/field` for label/description/error wiring.
- `@pilipinas/input-group`; input addons/prefix/suffix/attached actions around Input or Textarea.\n- `@pilipinas/input-otp`; one-time code boxes with type-advance, paste distribution and SMS autofill; the service owns issuance, expiry and resend.
- `@pilipinas/field`; form row; aria-describedby wired for you.
- `@pilipinas/combobox`; type-to-filter with keyboard highlight; consumer-injected options.
- `@pilipinas/select`; single-select, spring popup, animated check acknowledgment.
- `@pilipinas/checkbox`; spring draw-in; indeterminate support for select-all.
- `@pilipinas/radio-group`; three selection APIs (`value`, `selectedIndex`, per-item `selected`).
- `@pilipinas/switch`; boolean toggles for consent/preference.
- `@pilipinas/slider`; bounded numeric choice with pips, compact scrubber, discrete steps and range mode.
- `@pilipinas/alert-dialog`; consequential confirmation with alert-dialog semantics; explicit cancel/action.
- `@pilipinas/dialog`; modal on a proven primitive; spring scale-in; focus management; composes `button`.
- `@pilipinas/popover`; anchored surface for small contextual content.
- `@pilipinas/tabs`; sliding pill tabs.
- `@pilipinas/tooltip`; hover/focus popup with optional key-caps.
- `@pilipinas/scroll-area`; overlay scrollbar, touch-native physics, `scroll-fade` edge utilities.
- `@pilipinas/segmented-control`; mutually exclusive choices as one strip, radiogroup arrows with roving tabindex, travelling selected fill.
- `@pilipinas/accordion`; FAQ-style disclosure; spring chevron.
- `@pilipinas/badge`; 18 colors solid/dot/ghost, optional tinted leading icon; status columns.
- `@pilipinas/provenance-note`; fixed label marking content as a summary, illustration or sample, with its source attached. Use it wherever a summary of an official document appears. Never write a free-form disclaimer instead.
- `@pilipinas/document-meta`; a document identity block (type, number, date, office, source) as definition rows from a fields array. Pass only fields the source publishes.
- `@pilipinas/alert`; lightweight, non-dismissible inline callout. Use Banner for page-level advisories.
- `@pilipinas/empty-state`; standalone empty condition with a reason and one next action. Table and Combobox keep their own scoped empty rows.
- `@pilipinas/pagination`; page navigation with ellipsis collapse, landmark naming and disabled edges.
- `@pilipinas/sheet`; edge-anchored panel with side and inset modes, distinct from Dialog.
- `@pilipinas/file-upload`; native file picker with a named file list and consumer-owned progress.
- `@pilipinas/calendar`; month grid for a day or range with one fluid hover across months.
- `@pilipinas/date-picker`; field or ghost date trigger over the shared Calendar, with a BCP 47 locale.
- `@pilipinas/avatar`; image, derived-or-explicit initials or icon fallback; neutral or scoped accent fallback; online/away/busy/offline presence dot with an accessible state label; seven sizes; circle for individuals, square for organizations; stacked group with overflow.
- `@pilipinas/banner`; citizen advisories; status=default/info/success/warning/error; dismissible collapse.
- `@pilipinas/breadcrumb`; overflow-collapsing trail with tooltip on hidden segments.
- `@pilipinas/card`; surface card with header/body/footer/media slots.
- `@pilipinas/table`; applicant ledger rhythm; fluid-hover rows; portals for overflow.
- `@pilipinas/spinner`; indeterminate loading indicator (includes the retained Fluid Functionalism `fluid-spinner` alternative).
- `@pilipinas/progress`; determinate and indeterminate progress.
- `@pilipinas/skeleton`; loading placeholder that respects reduced motion.
- `@pilipinas/stepper`; labelled multi-stage progress for resumable service flows; completed steps navigable, future steps disabled, optional back/continue controls, consumer owns content, validation and resume.
- `@pilipinas/status-tracker`; dated read-only timeline for a submitted application; consumer supplies stages, timestamps and next-step copy.
- `@pilipinas/on-this-page`; right-rail contents list, scanned or explicit items.
- `@pilipinas/code-block`; code output surface; composes button/tooltip/scroll-area; token highlighting.

- `@pilipinas/navigation-menu`; a horizontal menu with grouped content in one shared viewport, built on Base UI NavigationMenu. Mount one `NavigationMenuViewport` for all items so switching triggers never flickers. Use it for grouped navigation, not flat nav bars.
- `@pilipinas/command-menu`; an app-wide palette over your own item data, with fluid highlight and a Dialog shell (`CommandMenuDialog`, built-in `mod+k` shortcut). Mount one instance at the root. It pulls in `dialog`, `tabs` and `scroll-area`. Do not mount a second palette or bind a second combo.

**Patterns:**

- `@pilipinas/location-selector`; PSGC-aware cascading address input (region → province → city → barangay). Consumer-injected PSA data; Filipino-first labels; `dataCurrency` display. **Do not** invent PSGC codes below region 13 (NCR) or region 01–17.
- `@pilipinas/government-id-input`; government ID selection with inline format hints and validation. Consumer-injected type list; Filipino-first labels; aria-wired hints. Never assume a uniform ID format.

**Expressions (opt-in, not default):**

- `@pilipinas/ph-gov-theme`; PH-GOV expression. Writes `:root` and `.dark` blocks with `--ph-status-*`, `--ph-trust-*`, `--ph-urgent-*` pairs + Tailwind color aliases. Opt-in, never the default skin, never a re-skin of the project's default look.

## Rules the project holds fixed

1. **Copy-in, never a dependency.** The consumer installs source; they own it. Do not suggest `npm install @pilipinas/...`; it does not exist and will not.
2. **One icon set, behind slots.** Keyline is the default mapping behind `icon-context`. Never add a second icon library or your own glyphs in registry items; ask for a slot instead.
3. **No invented PSGC cells.** Values below region are never bundled and never fabricated. Consumers inject their PSA export. When you need example data, use the placeholder `DEMO-*` shape shown in this repo's pattern docs.
4. **Fluid composition, not static stacking.** If a component exists, use it as-is (props), compose it, or ask; do not res-pin CSS variables inside a registry item unless the item's value is explicitly that CSS declaration.
5. **`open ? closed : undefined` idioms are the shadcn pattern**, not the Fluid idiom; use the latter (`defaultValue`, index-based APIs) when touching Fluid-flavored items.
6. **Admission before additions.** A new item ships only with its one-sentence justification: *why does a Filipino builder's product need this in their next release?* Philippine public-service and civic products are the strongest examples, not the only audience. Open an issue or PR with that sentence, not a component.

## Rules for agents working **in this repo**

- Never edit `apps/site/public/r/*.json` or `apps/site/public/r/**/*.css` by hand. Fix the source (`apps/site/components/|components/ui/|lib/|hooks/`), then `node apps/site/scripts/build-registry.mjs`.
- Always run `node apps/site/scripts/smoke-install.mjs <item>` after any registry-item change. If the fresh project fails `tsc` or `next build`, the item does not ship.
- Additive changes to `core` require updating `SHARED_FILES` in the generator and rebuilding.
- Run `npm run check:drift` from `apps/site` after any registry, docs inventory or skill inventory change. It catches undeclared imports and names that have fallen out of sync.
- No global re-inheritance shenanigans; the registry's items must each work standalone in a fresh project.
- New components go through one full cycle: build → `node scripts/build-registry.mjs` → `node scripts/smoke-install.mjs <name>` → manual test of the docs page in a browser → commit.
- Do not touch `initial-vision`, `ph-int-design-system`, or `phase-*` branches. Everything ships from `main`.

## If you are blocked by something missing

Default to the upstream registry listed in `ATTRIBUTION.md`; the install command and license terms are recorded there. When you install an item directly from upstream, say so in your reply and name the source. If an item is valuable enough to belong in `@pilipinas`, open an issue with the admission sentence.

When in doubt about any single rule, the safest thing is to leave a note in your change describing what you assumed, rather than to reinvent silently.
