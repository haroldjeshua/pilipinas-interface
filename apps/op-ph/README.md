# OP PH (apps/op-ph)

Independent Office of the President design exploration — built **as a
consumer of Pilipinas Interface**, not from its source. Spec:
`docs/systems/op-ph/SYSTEM.md` + `DESIGN.md` + `INHERITANCE.md` at the
repo root.

## Consumer discipline (the point of this app)

- Components here are **registry copies** (`components/ui/`, `lib/`,
  `hooks/`) installed with the shadcn CLI — never imports from
  `apps/site`, and never hand-edits to the copies. Fix upstream in
  `apps/site`, rebuild the registry, re-add here.
- `components.json` points `@pilipinas` at the published registry
  (`https://pilipinas.harv.computer/r/{name}.json`). For local
  iteration, serve the registry on `:3100` (see root `CONTRIBUTING.md`
  smoke-install recipe), temporarily point `components.json` there,
  install, then restore the published URL.
- CI enforces the boundary: a grep guard fails if OP source references
  `apps/site`, and `pnpm --filter op-ph build` must stay green.
- OP's palette/type skin lives in `app/globals.css` + `assets/fonts/`
  (app-owned, OFL). That is Layer B expression per `INHERITANCE.md`.

## Develop

```sh
pnpm install            # from the repo root
pnpm --filter op-ph dev
pnpm --filter op-ph build
```

## Status

Front door + all five scenes built (2026-12-20): `/` front door,
`/institution`, `/announcements`, `/announcements/mandate-and-functions`
(article), `/issuances` (register with real filters), `/issuances/mc-141`
(document). Content is copied facts from the OP PH study only — MC 141
provenance, summaries labelled, everything else links to its real source.
Next: hands-on design refinement per screen, then dissection into the
site's Systems pages (skin components + delta verification).
