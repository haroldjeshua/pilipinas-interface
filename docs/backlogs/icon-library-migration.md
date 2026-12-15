# Icon library migration

Status: implemented. Keyline is now the single default set behind `icon-context`.

## Decision

The slot map stays; only the default mapping changes. Components still ask for a
role through `useIcons()` and never import an icon package directly. That kept
the migration to one mapping file, one dependency and the copy that describes
them.

Keyline was chosen because the whole set is MIT-licensed with no free tier, and
its drawings are 24×24 with a 2px currentColor keyline — the same contract our
`IconComponent` already promises. No second icon library was added.

## Mapping

All 71 slots resolve. Sixty-three map by direct PascalCase. Eight needed an
explicit choice:

| Slot | Keyline glyph | Reason |
|---|---|---|
| `menu-09` | `Equal` | equal bars for the menu control, as reviewed on the icons page |
| `rectangle-horizontal` | `PanelTop` | horizontal panel, closest role to the old dashboard glyph |
| `square-library` | `LibraryBig` | library role |
| `message-circle` | `Message` | conversation role |
| `pencil` | `PenLine` | edit role |
| `scaling` | `Scale` | resize role |
| `github` | `GitBranch` | the set has no brand mark; a neutral source glyph avoids inventing one |
| `external` | `ArrowUpRight` | outbound link role |

Components now pass `strokeWidth={2}` (48 call sites), matching the set's tested
weight. The icon docs page, system iconography notes and the icon-lab readout
were updated with the same value.

## Distribution and config

- `core` ships `lib/icons-keyline.tsx` and depends on `@keyline-icons/react`.
  HugeIcons packages were removed from the site and the smoke harness.
- `components.json` no longer declares `iconLibrary`: the CLI whitelist does
  not include Keyline, and registry icons come from our own context rather
  than CLI-managed imports.
- `SKILL.md` now says one icon set behind slots; `ATTRIBUTION.md` records the
  MIT notice. Public docs describe the icon system without naming a library.

## Verification

`pnpm install --frozen-lockfile`, `check:drift` (36/30/36 at the time), `tsc`, `lint`
(0 errors), `vitest` 11/11, `next build`, registry rebuild with production URLs,
and a fresh smoke install of `button` and `card` all passed. Browser checks on
the icons page and four other routes showed no console errors and no empty
glyphs.

The site's interface uses the stroke rounded entry point. The icons gallery
adds Style (stroke, two-tone, fill) and Corners (rounded, sharp) filters over
the same 71 slots; they change the preview only and start on the shipped
treatment. Duotone remains optional: no component or documentation uses it
without a real need.
