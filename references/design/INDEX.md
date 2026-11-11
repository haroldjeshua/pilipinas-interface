# references/design — PH-INT Reference Library

**Status:** DRAFT (2026-11-12) — index for owner review. Link-out only; no
bundled assets until owner approves capture (see below).

Purpose: one curated place the project keeps design references whose quality
is worth studying. Not a mood board, not an asset dump.

## How to Use

- Read the linked page. Extract the principle, not the pixels.
- Note anything worth porting into `.agents/docs/DESIGN-WORKFLOW.md` or a
  spec; record it as a decision there — don't annotate this file into a wiki.
- Nothing here overrides PH-INT's approved documents (`PHILOSOPHY.md`, specs,
  `DECISIONS.md`). References inform taste; they do not set policy.

## Index

### Art direction & visual identity

| Ref           | URL                          | Worth studying                                                                                   | Do not copy                                                  | Application                                      |
| ------------- | ---------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------ |
| Interfere     | https://design.interfere.com | Editorial docs voice; roman-numeral grouping; dictionary-style component pages; dual-mode toggle | SF photography identity, yellow brush highlight, IPA gimmick | Docs IA + page rhythm (Phase 05/06)              |
| Office Commun | https://officecommun.com/    | Evidence-led pages (outcome stated next to the work); studio-restraint IA                        | Client art direction; painted-card illustration style        | Pattern pages: lead with the PH problem + source |

### Design systems & components

| Ref       | URL                                 | Worth studying                                                                                                      | Do not copy                               | Application                                            |
| --------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------ |
| Graphical | https://www.graphicalui.com/        | Theme + components + agent manifest ("GUI.md") as one artifact; motion tokens in themes; "installable" distribution | $99 bundle; Base UI coupling; some styles | Registry/spec manifest format (Phase 06)               |
| shadcn/ui | https://ui.shadcn.com               | Copy-and-adapt distribution model; registry JSON schema                                                             | Generic neutral visual defaults           | Our reference distribution path                        |
| Base UI   | https://base-ui.com/                | Unstyled headless primitives discipline; accessible-by-default APIs                                                 | —                                         | Primitive layer integration (COMPONENT-CONVENTIONS §1) |
| Radix UI  | https://www.radix-ui.com/primitives | Primitive API patterns; composable triggers                                                                         | —                                         | Alternative primitive layer, same rules                |

### Motion & interaction

| Ref                             | URL                         | Worth studying                                                                                                              | Do not copy                           | Application                                       |
| ------------------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------- |
| Stageshow                       | https://benji.org/stageshow | Demo discipline: frame the story, crop honestly, rehearsal loop, cause-driven motion, "simplified to what the viewer needs" | The kit itself; $-marketing metaphors | Docs demo/showcase quality bar; PH.GOV case pages |
| Bettereasing (reference curves) | https://easing.dev/         | Strong custom cubic-beziers (our `out`/`in-out` came from here)                                                             | —                                     | MOTION-SPEC calibration                           |

### Product UX

| Ref                                          | URL                        | Worth studying                                                                                  | Do not copy              | Application                      |
| -------------------------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------ | -------------------------------- |
| Knowspace                                    | https://www.knowspace.si/  | One-job homepage; metadata discipline (unverified — needs a real browser session)               | Canvas interaction model | Home page clarity standard       |
| Skullet                                      | https://skullet.lochie.me/ | Restrained app-like chrome; calm motion (unverified — needs a real browser session)             | Visual details           | Product UI shell ambition only   |
| The San Francisco Interface (Interfere home) | (see Interfere)            | Film-still hero framing; camera-HUD metadata; chapter nav ("I Numbers / II Charts / III Agent") | The metaphor itself      | Docs hero concept; never literal |

### Typography & editorial

| Ref           | URL                                             | Worth studying                                                     | Do not copy | Application                       |
| ------------- | ----------------------------------------------- | ------------------------------------------------------------------ | ----------- | --------------------------------- |
| Newsreader    | https://fonts.google.com/specimen/Newsreader    | Variable opsz serif, warm editorial tone matched to our docs voice | —           | Already adopted (TYPOGRAPHY-SPEC) |
| IBM Plex Mono | https://fonts.google.com/specimen/IBM+Plex+Mono | Technical labels; numerals; restraint                              | —           | Already adopted                   |
| Inter         | https://fonts.google.com/specimen/Inter         | Screen-optimized bilingual-friendly workhorse                      | —           | Already adopted                   |

### PH-context reference (ours)

| Ref                          | Location                                    | Worth studying                                                                                                        | Application                                          |
| ---------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| PAGASA TCWS (2026 retrieval) | `.agents/docs/research/PAGASA_TCWS_2026.md` | Verified urgency levels + semantics; the only sanctioned source for alert terminology                                 | Weather-bulletin + alert components                  |
| Research notes 01–07         | `apps/site/content/research/`               | Device/connectivity realities; outdoor contrast; bilingual typography; PSGC; service-flow UX; urgency; public-info IA | Every PH-INT decision with a Filipino-context reason |

## Capture Policy

No screenshots are bundled until the owner explicitly approves capture. If
approved: ≤ 6 images, ~200 KB each, `screens/` subfolder, filename =
reference slug + page (`interfere-colors.png`), original URL in this file,
used for personal study only — never redistributed or shipped in the product.
Exactly which shots are worth taking is decided per case, not in bulk.

## What Is Not Here (deliberately)

No Dribbble/Behance mood dumps, no "inspiration" galleries, no PH government
site screenshots in this folder (those belong to the Phase 07 research
process), and no competitors' source code. If a reference doesn't change how
we decide, it doesn't belong here.
