# Backlog: Preloaders, splash screens, and loaders

Status: proposed. Not started. This is a larger feature than a spinner swap,
so it gets its own cycle instead of being folded into an annotation pass.

## Why now

The loading button on How It Works (and every Button loading state) still
uses Fluid Functionalism's bespoke spinner (the `spinner-turn` /
`spinner-breathe` SVG in `apps/site/components/ui/button.tsx`). It works, but
it is one frozen choice. The maintainer's earlier Integrity UI system had a
wider loading family (splash screens and preloaders built on css-loaders),
now outdated. The modern reference is [loading.dev](https://loading.dev/)
(open source, `jakubkrehel/loading`): many small indicators, each importable
on its own, sized and colored by props, reduced-motion aware. The intent is
to adopt the essential few in our tokens and contexts, not the whole catalog.

## Contexts (from the Integrity UI reference, modernized)

| Context | Shape | Use |
|---|---|---|
| Splash screen | Logo only; logo + wordmark; + tagline; + description | App boot, brand moment. No spinner. Short, deliberate, skippable by reality (hide when ready). |
| Fullscreen preloader | Loader only; loader + title; loader + title + description; loader + description | Waiting on a whole-page output. Title says what is happening in the reader's language. |
| Loader component | Standalone indicator at button/inline sizes | Button busy states, inline waits, card and section placeholders. |
| Button busy | Button `loading` prop, `aria-busy`, label swap rules already shipped | Replace the Fluid spinner inside Button; keep the state contract. |

Splash and preloader are different jobs. A splash carries identity while the
app starts. A preloader carries waiting. Conflating them is how apps end up
with a logo bouncing for six seconds over a spinner.

## Essential set (selection criteria, not the full catalog)

loading.dev ships dozens of indicators across spinners, dots, grids, and
pixel families. We take only what maps to a real context here:

- One stroke indicator for buttons and inline waits (candidates: Arc, Ring).
  Must read at 14–16px, sit on the type baseline, and rotate without
  layout shift.
- One dots indicator for "waiting on a response" in feedback surfaces
  (candidates: BouncingDots, LinearDots). Dots say *someone is working on
  it*; a ring says *the machine is working*. Pick by context, not taste.
- Everything else stays out until a component earns it.

Everything selected must: take `size` from the size ladder, take `color`
from `currentColor` (never a hard-coded hue), respect `prefers-reduced-motion`
(slow or still, never frozen mid-frame), and keep a visible text alternative
or `aria-busy` on its container.

## Distribution decision

Pilipinas Interface is copy-in: source lands in the consumer repo, no runtime
dependency unless real use justifies one. Two options, decide at build time:

1. **Adapt the source** of the selected indicators into `components/ui/`
   (MIT upstream, attribution in `ATTRIBUTION.md`), restyled to tokens.
   Preferred: matches the registry model and the drift guard.
2. **Depend on `loading-dev`** only if adaptation fights us. The package is
   per-indicator importable, so the cost stays small either way.

Verify the upstream license text before copying anything. Do not paste from
screenshots or memory.

## Surfaces to update when this lands

- `Button` loading state (the annotated How It Works demo button included).
- States & Feedback foundation page: name which indicator belongs to which
  wait (saving, searching, submitting, booting) instead of one spinner for all.
- `Alert` loading variant and `Progress`/`Skeleton` docs: cross-reference the
  loader choice so busy, progress, and placeholder states tell one story.
- How It Works delivery demo: swap once Button ships the new indicator.

## Acceptance checks

- [ ] Selected indicators render at compact and default sizes inside Button
      without layout shift or label jump.
- [ ] Reduced motion verified (slow/still, never a frozen half-frame).
- [ ] Splash pattern documented as boot-only; preloader pattern requires a
      title or description in the reader's language. No bare spinners as pages.
- [ ] Registry item smoke-installs clean; drift guard passes; `ATTRIBUTION.md`
      updated if source is adapted.
- [ ] No new runtime dependency without the admission sentence in
      `CONTRIBUTING.md` answered for it.

## Out of scope

- The full loading.dev catalog, animated illustrations, or brand mascots.
- Page-transition loaders, route-change bars, or skeleton redesigns. Those
  are separate backlog items if they earn one.
