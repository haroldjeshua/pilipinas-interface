# SKILLS-MATRIX.md — Design Skill Inventory & Composition

**Status:** DRAFT (2026-11-12) — for owner review.
Source: skill directories at `~/.agents/skills/` (41 top-level, plus 12 under
`harv-design-framework/`). "Superseded" entries remain on disk but are not to
be loaded.

## Authority Rule

PH-INT's approved documents win every conflict: `PHILOSOPHY.md` → `PHASES.md`
→ approved specs → `DECISIONS.md` → `DESIGN-QUALITY.md`. Skills provide
craft lenses, review tables, and terminology. They never override project
specs (e.g., baseline-ui's blanket no-animation and no-tracking rules lose to
`MOTION-SPEC.md` and `TYPOGRAPHY-SPEC.md`).

## Core Picks (ADOPT)

| Skill                                         | Job                                                                            | Use for                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| better-ui                                     | Craft polish (typography features included; newer, maintained by Jakub Krehel) | All UI review/build — our default craft skill; supersedes make-interfaces-feel-better |
| emil-design-eng                               | Motion judgment + component craft philosophy                                   | Review tables, motion decisions, "why does this feel off"                             |
| better-typography                             | Type systems                                                                   | Scale, pairing, wrapping, OpenType checks                                             |
| better-colors                                 | OKLCH palettes, contrast, gamut, Tailwind v4                                   | Token work, palette checks, contrast fixes                                            |
| fixing-accessibility                          | WCAG audit/fix                                                                 | Forms, controls, focus, names, errors                                                 |
| review-animations                             | Motion acceptance (flag-first)                                                 | Accept/reject motion, never for authoring                                             |
| slop-audit                                    | AI-slop detection                                                              | Pre-merge anti-slop pass                                                              |
| unslop                                        | Prose de-slopping                                                              | Docs, copy, marketing                                                                 |
| vocabulary                                    | Precise design terminology                                                     | Naming tokens, patterns, specs                                                        |
| transitions-dev                               | Production transition snippets                                                 | Docs demos, small UI motion                                                           |
| animation-polish                              | Fixing "feels off" motion                                                      | Targeted motion fixes                                                                 |
| research                                      | High-trust source research                                                     | Evidence grounding (already used for TCWS)                                            |
| harv-project-standard / harv-design-framework | Owner's own HPS/HDF loops                                                      | Process order — discussion first, gates, phases                                       |

ADAPT (use with project-specific constraints):

| Skill                           | Adaptation                                                                                                                                                                                                                                |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| baseline-ui                     | Take the accessibility + semantics + `cn()` + Tailwind-default rules. Discard: "never animate without request", "no tracking/letter-spacing", motion/react mandate (not installed), 200ms ceiling (ours: 150/200/300). Project specs win. |
| make-interfaces-feel-better     | Superseded by better-ui (same content, earlier vintage, owner-confirmed). Do not load both.                                                                                                                                               |
| stageshow                       | Docs/marketing demo craft and feature cards only — never product UI; filtered by MOTION-SPEC and restraint.                                                                                                                               |
| design-an-interface             | Only for genuinely exploratory art-direction forks (PH.GOV candidate) — not for routine components.                                                                                                                                       |
| animation-vocabulary            | Terminology audits when writing motion specs — optional.                                                                                                                                                                                  |
| harv-design-framework subskills | Already aligned (ui-polish, layout, motion, color, typography, design-system, accessibility, react, research, content-design, facilitation, product-thinking); complement core picks, never compete with specs.                           |

COMPLEMENT (episodic use): improve-animations (release-wide motion audit),
codebase-design / improve / improve-codebase-architecture / code-review
(refactors and reviews), diagnosing-bugs (hard defects), component-canvas
(exploratory variant exploration), exploded (component anatomy spec sheets in
Phase 05), verification (when browser tooling returns), writing-great-skills
(Phase 06 skill authoring), prototype (Phase 07 discovery), grill-me /
grill-with-docs (requirements drill-downs).

DEFER: awwwards (PH.GOV bar), apple-design / fluid-interactions (gesture UI,
nowhere near v1 scope), anatomy (explanatory figures, maybe in docs),
component-canvas duplication notes, find-skills (utility), obsidian-vault
(personal workflow), loop-me (unclear fit), specimen (unreviewed).

REJECT: nothing outright. make-interfaces-feel-better is **superseded by
better-ui** (not deleted; just don't load both).

## Recommended Compositions

| Workflow                         | Load (in order)                                                                                                  | Output                                   |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Visual direction / art direction | emil-design-eng → better-typography → better-colors → slop-audit → vocabulary                                    | Direction statement + palette/type sheet |
| Design-system architecture       | emil-design-eng + codebase-design + better-colors + better-typography + research                                 | Token/type decisions with evidence       |
| Component implementation         | better-ui + fixing-accessibility (+ review-animations if motion)                                                 | Component + before/after table           |
| Pattern authoring                | research → vocabulary → unslop → emil-design-eng → slop-audit                                                    | Spec + implementation + critique         |
| Motion & interaction             | emil-design-eng (author) → review-animations (accept) → transitions-dev (build) → animation-vocabulary (name)    | Motion spec + review verdict             |
| Accessibility review             | fixing-accessibility + better-colors (contrast) + ACCESSIBILITY-SPEC.md (PH-INT binding) + manual NVDA/zoom pass | Audit findings + fixes                   |
| Visual QA & critique             | slop-audit → better-ui → emil-design-eng; harness: `pnpm dev` + four breakpoints + both themes                   | Before/after tables + deferrals          |

## Conflict Register (standing)

| Skill says                                                      | PH-INT says                                                                | Resolution                                                |
| --------------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------- |
| baseline-ui: no animation unless requested; ≤200ms; no tracking | MOTION-SPEC (≤300ms, 150/200/300 scale); TYPOGRAPHY-SPEC (tracking tokens) | PH-INT wins                                               |
| make-interfaces-feel-better: scale(0.96)                        | MOTION-SPEC: 0.96–0.98 acceptable                                          | Compatible                                                |
| stageshow: maximal frame richness                               | Restraint principle + "simplified to what the viewer needs"                | Stageshow rules win inside demos; restraint wins on pages |
| Interfere IPA/pronunciation                                     | Filipino-first bilingual copy + `lang` discipline                          | Skip the gimmick; keep numbering if structurally useful   |
| emil-design-eng: springs for flair                              | MOTION-SPEC: springs only for gestures/alive elements                      | PH-INT wins for product UI; springs OK in demos           |
