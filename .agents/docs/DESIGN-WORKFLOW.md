# DESIGN-WORKFLOW.md — Design Engineering Workflow

**Status:** DRAFT (2026-11-12, preparation phase) — for project owner review.
Sits between `PHASES.md` (what, in what order) and `COMPONENT-CONVENTIONS.md`
(how code is shaped). This document answers: **how does one piece of design
work move from intent to done?**

## The Loop

Every significant interface runs these steps, in order. Skipping a step means
the quality claim has a hole in it.

1. **Understand.** Who is this for, and what do they already know? Start from
   a research note, an issue, or an observed failure. If none exists, write
   the problem statement first (one paragraph) — no problem, no design.
2. **Art direction.** Pick the voice for this surface: editorial-docs (warm
   paper, Newsreader) or product-tool (crisp, Inter). Sketch composition on
   paper or in text. Confirm against `DESIGN-PRINCIPLES.md`.
3. **Spec layout and interaction.** Responsive behavior at our four
   breakpoints; keyboard model; states (default/hover/focus/active/
   disabled/selected/loading/error); reduced-motion path; focus order;
   content requirements — including bilingual copy with `lang` attributes.
4. **Map to foundations.** Tokens, typography, components, patterns that
   already exist. New foundations only with a recorded decision (D-002 rule).
   If no existing answer fits, say so, then design the smallest answer.
5. **Implement.** Strict TypeScript; semantic HTML; tokens only; `cn()`;
   CVA for multi-axis variants; controlled/uncontrolled parity.
6. **Render.** `pnpm dev`; look at the real page. **Not optional, ever.**
   Compile success is not a design verdict.
7. **Inspect.** 320 / 360 / 414 / 768 / 1024 / 1280+; light and dark;
   200% zoom; keyboard-only pass.
8. **Critique.** Run the review skills (`SKILLS-MATRIX.md`):
   slop-audit (tells) → better-ui (craft) → emil-design-eng (judgment);
   review-animations if motion exists. Tabulate every finding
   Before/After.
9. **Refine.** Iterate until the critique tables are clean, or every
   remaining row is explicitly deferred with a reason in the PR/log.
10. **Document.** Update the relevant spec/pattern/decision:
    `DECISIONS.md` if architectural, pattern MDX if reusable,
    `IMPLEMENTATION-LOG.md` for evidence (commands, counts, gaps).

## Visual Inspection Is Required — Owner or Agent

"Done" without a rendered inspection does not exist. In this environment,
agent-side browser tooling is currently unavailable (owner-run QA is the
interim gate). Until restored:

- The owner runs `pnpm dev` and checks steps 6–7; screenshots optional.
- The agent runs tests, build, and the accessibility pass it can perform
  (labels, `aria-*`, semantics, token integrity) — stated explicitly in the
  log as _not_ a visual verdict.
- Any claim in release notes or PRs must say which of the two performed the
  visual pass.

When browser automation returns (session namespace or Playwright in Phase
05), steps 6–8 become agent-executable again, and unverified claims must not
ship regardless of authorship.

## Done Definition (design work)

✓ Problem stated ✓ Spec written ✓ Implemented against spec ✓ Rendered and
inspected ✓ Functional green (DESIGN-QUALITY.md table) ✓ Visual ≥ 90% pass
or deferrals logged ✓ Decisions recorded ✓ Log updated with verification
evidence.

## Common Failure Modes (specific to us)

- Shipping classes that exist in source but never compile (`text-text-primary`
  absent from built CSS — check built output, not intentions).
- Writing Filipino copy as translated English; code-switching is the default
  register — write it natively or flag it.
- Treating the Alert/TCWS roles as official PAGASA signals — a compliance
  error, not a style choice.
- Skipping reduced-motion because "there's no animation." There is always a
  hover.
