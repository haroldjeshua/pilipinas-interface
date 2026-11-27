# Home marquee — concept set

Status: implemented. The old component strip is archived at
`apps/site/components/archive/home-carousel.tsx` and no longer renders.

## Concept

**One doorway, many moments.** The home strip shows the first screens a person
meets when they look for a Philippine public service, drawn as improved
concepts: clear language, a visible next step, status in words, and no
dependent on a fast connection. It is a set of interface studies, not a claim
about any real agency or product.

Sources: research note 01 (mobile-first, shared devices, variable data cost,
high UI expectations), research note 05 (five-stage flow, full process map,
forgiving errors, resumable progress), the systems brief (cohesive expression,
no official brand), and the existing registry token and component contracts.

## Scene set and ratios

| Scene | Ratio class | What it demonstrates |
|---|---|---|
| Services directory | `h-48 w-80` landscape | Search, plain service names, wayfinding |
| Digital ID | `h-72 w-56` portrait | Name as printed, reference, pickup status |
| Benefits ledger | `h-48 w-96` landscape | Rows, status in words, sample amounts |
| Public advisory | `h-40 w-120` wide | Persistent notice, severity, no auto-dismiss |
| Document record | `h-72 w-64` portrait | Title, reference, source link, excerpt blocks |
| Address cascade | `h-64 w-64` square | PSGC shape with consumer-supplied data |
| Application steps | `h-40 w-120` wide | Five stages visible from the start |

The four ratio families keep the strip from reading as one repeated card. The
row centers items instead of stretching them, and each caption names only its
scene. Ratio labels were review context, not part of the interface.

## Guardrails

- Every datum is a `DEMO-*` placeholder or a sample row count from the scene
  itself. No real agency logo, seal, reference, amount, weather alert or legal
  document is implied.
- All surfaces use existing semantic tokens and the current stroke icon set.
  Status colors come from `Badge` variants, not raw utilities.
- The strip stays decorative (`aria-hidden`); the real headline and links below
  carry the page's meaning. Hover pauses travel, and reduced motion renders a
  static row.
- These are studies, not shipped product pages. If one becomes real, it should
  move into `Implementation` or `Patterns` with research, not be presented as a
  finished government interface here.
