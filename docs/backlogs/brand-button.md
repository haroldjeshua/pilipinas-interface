# Brand button variant

Status: implemented.

## Admission sentence

Why would a Philippine public-service or civic-flavored Filipino product need
this in the next release of their app? A sector doorway (PhilSys gold,
PhilHealth teal, a cobalt national accent) needs its one affirmative action
dressed in its own accent instead of the neutral primary — without forking
the Button component per system.

## Decision

`Button` gains a `brand` variant. It fills from the accent pair the
surrounding scope declares:

- fill: `--system-accent`, falling back to `--fluid-accent`, falling back to
  `#6B97FF`;
- ink: `--system-accent-ink`, falling back to `--fluid-accent-ink`, falling
  back to `#141310`.

`--fluid-accent-ink` is a new token, declared next to every
`--fluid-accent` assignment in `app/globals.css` (both `:root` blocks and
every `[data-accent]` scope, light and dark). A scope that recolours the
fill must declare its ink; the pair is the contract.

Brand darkens toward black on hover and press instead of lightening toward
the background like `primary`. Brand fills are mid-tone with a paired ink at
either extreme (white on cobalt/crimson/pilipinas light accents, near-black
on the default accent), so lightening would erode the ink's contrast while
darkening keeps both pairings readable.

`.system-theme`'s default ink now resolves through `--fluid-accent-ink`
instead of `--foreground`, so generic system scopes keep a readable ink on
the default accent in dark mode. Sector scopes that declare their own pair
are unchanged.

## Brand sources

One concept, four sources, all landing on the same token pairs:

1. **Expressions / preference accent** — the interface accent scopes
   (`[data-accent]`) set `--fluid-accent` + ink on the root.
2. **National colors** — the `--ph-*` ramps on the Colors page are
   reference-only; they reach a button only when a scope maps a step into
   the accent pair (cobalt and crimson do).
3. **Custom themes** — a subtree declares `--system-accent` / `-ink`.
4. **Sector themes** — `.system-theme-<slug>` scopes declare the pair per
   system, so Systems dress the same registry button.

## Docs

The Button page documents Brand as its own section with live specimens for
each source, between Variants and Sizes. Grouped specimen canvases
(`ComponentSpecimen` in `components/component-article.tsx`) now exist for
per-section examples with collapsible source; the Button page is the first
to use them. Other component pages migrate page by page.

## Verification

Registry rebuilt (`public/r/button.json` only). Drift guard clean, typecheck
clean, ESLint 0 errors (warnings down from 127 to 105 after the Button page
dropped its raw-neutral table), Vitest 11/11, production build green, smoke
install of `button` passed from the local registry.
