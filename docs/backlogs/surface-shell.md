# App shell ground and scroll focus

Status: implemented.

## Admission sentence

Why would a Philippine public-service product need a surface step below the
page ground? A civic app shell in dark mode needs navigation and the content
pane to separate by ground alone, without borders doing all the work.

## Decision

`--surface-0` is a new token (#F2F2F1 light, #101010 dark), one step below
`--surface-1`, exposed as `bg-surface-0` through both `@theme inline` maps.
The docs shell ground (`components/docs-shell.tsx`) now reads
`bg-[var(--surface-0)]` in both appearances. Previously the outer ground was
`--surface-2` in light and `--surface-1` in dark, while the content pane was
white in light and also `--surface-1` in dark — so in dark mode sidebar and
pane shared one fill and read as a single black field.

The scroll viewport's focus treatment changed with it. The global
`:focus-visible` outline (1px accent, offset 2px) drew a full-strength
rectangle around the whole docs content pane when Tab reached the scroll
region, reading as a text selection. `ScrollArea` viewports now use
`focus-visible:outline-none` plus a 40% accent inset shadow, in both the
Base UI and touch-primary branches. Keyboard focus stays visible; it stops
looking like a selection. The global outline is unchanged for real controls.

## Scope

- `apps/site/app/globals.css`: `--surface-0` definitions and aliases.
- `apps/site/components/docs-shell.tsx`: outer ground.
- `apps/site/components/ui/scroll-area.tsx`: viewport focus classes.
- `apps/site/app/docs/foundations/colors/color-palette.tsx`: the new step
  appears in the Surfaces group of the palette gallery.

Non-docs shells (SiteShell, home) paint a single ground with no nested pane,
so they needed no change.
