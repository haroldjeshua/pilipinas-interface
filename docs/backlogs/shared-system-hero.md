# Shared System hero

Status: implemented.

## Change

The flagship `SystemEntryHero` used to be mounted only by
`app/systems/[slug]/(entry)/layout.tsx`, so it disappeared on the Foundation
and Study routes. It now mounts in the shared `app/systems/[slug]/layout.tsx`,
which Next.js keeps mounted across all child routes under that segment.

- `(entry)`, `foundations` and `study` keep their own `EntrySystemShell` and
  page-specific `On this page` rail; only the hero moved up a segment.
- `SystemEntryHero` owns its own width/gutter wrapper and returns `null` for
  systems without a declared studio entry, so no empty slot is rendered for
  the shared-dossier systems.
- The hero is a server-rendered, static composition; no animation or client
  state was added.

## Rationale

A System's opening frame declares the direction before the reader enters the
deltas. Dropping it on Colors and Study made those pages read like unrelated
articles. `docs/vision/systems-brief.md` was updated to match.

## Tradeoff

The hero is `min-h-[65vh]`, so it takes significant space above every delta
page. If that proves heavy in use, the right fix is a compact prop on the
shared slot, not a return to per-section mounting.
