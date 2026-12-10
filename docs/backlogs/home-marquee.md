# Home marquee — concept set

Status: implemented (facelifted 2026-12-10). The old component strip is archived at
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

| Scene | Ratio class | Accent | What it demonstrates |
|---|---|---|---|
| Services directory | `h-48 w-80` landscape | National cobalt | Search, plain service names, wayfinding |
| Digital ID | `h-72 w-56` portrait | PhilSys skin | Avatar-derived initials, name as printed, reference, pickup status |
| Public advisory | `h-40 w-120` wide | Warning token | Persistent notice, severity, no auto-dismiss, dismiss affordance |
| Benefits ledger | `h-48 w-96` landscape | PhilHealth skin | Rows with amounts, status in words, total |
| Passport appointment | `h-72 w-56` portrait | DFA skin | Date in display type, site and reference, what to bring |
| Address cascade | `h-64 w-64` square | National sun | PSGC shape with consumer-supplied data, NCR has no province step |
| Document record | `h-72 w-64` portrait | OotP PH skin | Editorial anatomy: title, DEMO number, labelled summary, source link |
| Scholarship application | `h-40 w-120` wide | Fluid accent | Five stages visible from the start, completed steps checked |
| Vehicle renewal | `h-48 w-80` landscape | LTO skin | Plate, due date and fee, one urgent next step |
| Cash assistance | `h-64 w-64` square | DSWD skin | Payout amount, release week and place, schedule action |

The four ratio families keep the strip from reading as one repeated card. The
row centers items instead of stretching them, and each caption names only its
scene. Ratio labels were review context, not part of the interface.

Each stage ground is tinted 12% from the scene's accent and the card carries
a 2px top rule in the same accent — national ramps (`--ph-*`) for generic
doorways, sector skins from `lib/systems` where a system exists, semantic
tokens (warning, fluid accent) elsewhere.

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
