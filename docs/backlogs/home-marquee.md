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
| Official receipt | `h-72 w-56` portrait | Paper | Dashed fee rows, total, labelled sample-not-official footer |
| Address cascade | `h-64 w-64` square | National sun | PSGC shape with consumer-supplied data, NCR has no province step |
| Document record | `h-72 w-64` portrait | OotP PH skin | Editorial anatomy: title, DEMO number, labelled summary, source link |
| Application tracker | `h-64 w-64` square | Deep cyan | Vertical timeline: submitted, under review, decision pending |
| Scholarship application | `h-40 w-120` wide | Fluid accent | Five stages visible from the start, completed steps checked |
| Vehicle renewal | `h-48 w-80` landscape | LTO skin | Plate, due date and fee, one urgent next step |
| Passport appointment | `h-72 w-56` portrait | DFA skin (paper tile) | Date in display type, site and reference, what to bring |
| Typhoon signal | `h-48 w-80` landscape | National cobalt deep | Sample bulletin bars: gusts, rainfall, waves, labelled not a PAGASA bulletin |
| Citizen's Corner | `h-40 w-120` wide | Deep success green | Street-level report received, status pill, update promise |
| Cash assistance | `h-64 w-64` square | DSWD skin | Payout amount, release week and place, schedule action |
| SSS contributions | `h-48 w-80` landscape | SSS blue (proposed system skin) | Posted contributions, loan due date, coverage in one sentence |
| Voter registration | `h-72 w-56` portrait | National crimson deep | Precinct, barangay and next election in plain words |
| School enrollment | `h-40 w-120` wide | National sun | Requirements checklist for DepEd enrollment, named before the form |

The four ratio families keep the strip from reading as one repeated card. The
row centers items instead of stretching them, and each caption names only its
scene. Ratio labels were review context, not part of the interface.

Each tile is a full-bleed field, not a card on a stage: flat grounds from
national ramps (`--ph-*`), sector skins, and semantic tokens (warning, fluid
accent, success), with ink derived from the tile foreground. The loop is
exact — items carry their own right padding so the duplicated set starts at
precisely 50% of the track (measured seam error 0px at fourteen scenes).

## Guardrails

- Every datum is a `DEMO-*` placeholder or a sample row count from the scene
  itself. No real agency logo, seal, reference, amount, weather alert or legal
  document is implied.
- All surfaces use existing semantic tokens and the current stroke icon set.
  Status colors come from `Badge` variants, not raw utilities.
- Tiles in the first (interactive) set are real buttons opening a small dialog:
  the scene, what it demonstrates, and a link to the real pattern when one
  exists. The duplicated loop set is `inert`/`aria-hidden` so tab order never
  doubles. Hover and focus pause travel; opening a dialog pauses the loop;
  reduced motion renders a static row. The real headline and links below still
  carry the page's primary meaning.
- Scene set grew to seventeen with SSS contributions, voter registration and
  school enrollment — prevalent first screens a Filipino visitor recognizes
  before they know what a design system is. Dialog copy lives in
  `SCENE_DETAILS` in `home-marquee.tsx`.
- These are studies, not shipped product pages. If one becomes real, it should
  move into `Implementation` or `Patterns` with research, not be presented as a
  finished government interface here.
