# DESIGN-PRINCIPLES.md — PH-INT Design Principles

**Status:** Approved direction for Phase 03 (implementation validates, Phase 04).
Derived from `PHILOSOPHY.md`, `DESIGN-SYSTEM.md`, the Phase 01 audit, and
reference study (Interfere, Graphical, Office Commun, Stageshow).

Each principle has practical implications and a review question. A principle
that cannot be checked in review is decoration.

## 1. Clarity

Interfaces explain themselves. Hierarchy, grouping, and wording carry the
message; chrome does not compete with it.

**Implications:** one dominant action per view; labels before icons;
content widths ≤ 70ch; no more than two type roles competing in a block;
status meaning always accompanied by text, never color alone.

**Review question:** Can a first-time Filipino user say what this screen is
for in five seconds?

## 2. Restraint

Remove until it breaks, then add one thing back. Every ornament must pay
rent.

**Implications:** no gratuitous shadows, borders, gradients, or pills;
surfaces differ by tone, not by outlines; motion under 300ms unless
narrative-critical; decoration removed before content is reorganized.

**Review question:** What can we delete without losing information?

## 3. Precision

Details are the system: token names, radii, focus rings, copy, and code all
mean exactly one thing.

**Implications:** one source of truth per token; no raw hex/oklch literals in
components; semantic names over scales; interfaces match their specs
byte-for-byte; docs and implementation ship together or not at all.

**Review question:** Does every value trace to a token, and every token to a
decision?

## 4. Consistency

Same problem, same answer — everywhere, until the answer is wrong.

**Implications:** shared primitives for shared problems; documented variants
instead of ad hoc restyling; identical patterns across docs, components, and
patterns; deviations require a written reason, not a feeling.

**Review question:** Where else does this problem occur, and does this
solution fit there too?

## 5. Accessibility

Baseline, not enhancement. Calibrated for real Filipino conditions, not just
global minimums.

**Implications:** WCAG AA floor, 7:1 target for primary text; keyboard and
focus designed per component; 200% zoom usable; reduced-motion honored;
`lang` on bilingual fragments; low-end device and outdoor-light readability.

**Review question:** Does this work with a keyboard, at 200% zoom, in
tropical sunlight, on a 2019 Android?

## 6. Adaptability

Defaults that travel. The Philippines is the proving ground, not the ceiling.

**Implications:** tokens framework-agnostic; theming via `data-ph-theme`;
variants without forks; localization extensible beyond Filipino/English;
nothing assumes a Philippine administrative structure unless the pattern is
explicitly the address pattern.

**Review question:** Could a team in Jakarta or Lagos adopt this without
rewriting the foundations?

## 7. Contextual Relevance

Opinions come from the context they serve. Specificity is a feature.

**Implications:** barangay/municipality/province as first-class structure;
TCWS-aware urgency roles as interfaces (not official government signals);
Filipino/English code-switching treated as the default register, not a
translation afterthought; research-cited decisions.

**Review question:** What about this is specifically for Filipino users —
and is it true, useful, and sourced?

## 8. Purposeful Interaction

Motion and feedback clarify state, hierarchy, and causality — nothing else.

**Implications:** 150/200/300ms duration scale; interaction feedback ≤200ms;
hover/focus/active states always defined; enter/exit tied to element
presence; `prefers-reduced-motion` respected; no animation that delays tasks.

**Review question:** What does this motion tell the user that words would not?

## Operating Rule

When two principles conflict, resolve in this order: Accessibility → Clarity →
Precision → Contextual Relevance → Consistency → Restraint → Adaptability →
Purposeful Interaction. Document the tie-break in the implementation PR.
