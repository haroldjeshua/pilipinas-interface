# MOTION-SPEC.md — Motion and Interaction

**Status:** Specification (Phase 03). Implementation validates in browser in
Phase 04 (and docs in Phase 05).

## 1. Purpose

Motion clarifies state, hierarchy, and causality. It never delays essential
tasks, never entertains by default, and never signals without a text or icon
companion when the signal matters.

## 2. Duration Scale

| Token                   | Value | Use                                                 |
| ----------------------- | ----- | --------------------------------------------------- |
| `--ph-duration-instant` | 0ms   | removal that must feel immediate                    |
| `--ph-duration-fast`    | 150ms | hover/focus feedback, toggles, micro-state          |
| `--ph-duration-base`    | 200ms | reveals, transitions, standard state changes        |
| `--ph-duration-slow`    | 300ms | overlays, enter/exit of panels                      |
| `--ph-duration-slower`  | 500ms | rare; narrative-critical only (never in product UI) |

Interaction feedback: ≤ 200ms. Transitions: ≤ 300ms. Nothing in primary
flows exceeds 300ms.

## 3. Easing

| Token                 | Curve                           | Use                      |
| --------------------- | ------------------------------- | ------------------------ |
| `--ph-easing-default` | cubic-bezier(0.4, 0, 0.2, 1)    | neutral state change     |
| `--ph-easing-enter`   | cubic-bezier(0, 0, 0.2, 1)      | entering the screen      |
| `--ph-easing-exit`    | cubic-bezier(0.4, 0, 1, 1)      | leaving the screen       |
| `--ph-easing-out`     | cubic-bezier(0.23, 1, 0.32, 1)  | emphasis-out (adopted ◆) |
| `--ph-easing-in-out`  | cubic-bezier(0.77, 0, 0.175, 1) | two-way travel           |

Enter starts unhurried then accelerates; exits are slightly faster than
entries at equal travel distance (users forgive leaving, not arriving).

## 4. Interaction States (normative per interactive component)

Every interactive element defines: `default → hover → focus-visible →
active(pressed) → disabled`, plus `selected/current` where applicable.

- Hover: subtle foreground/surface shift (tonal, not shadow growth).
- Focus-visible: 2px ring `var(--ph-focus-ring)`, 2px offset, no removal.
- Active: ≥ 1% scale or 8% contrast shift — instant, never animated slowly.
- Disabled: opacity ≤ 0.5 + cursor `not-allowed`; never focusable; semantics
  carry the state (`aria-disabled`), not color alone.
- Status/pending: spinner or skeleton paired with `aria-live` text.

## 5. Motion Hierarchy

1. **Feedback** (press, toggle, validate) — instant–fast, purposeful.
2. **Orientation** (route change, disclosure, overlay open/close) — base–slow.
3. **Emphasis** (success confirmation) — base, ≤ 1 per flow.
4. **Ambient** — none in product UI. Marketing demos only, opt-in.

## 6. Reduced Motion (mandatory)

`@media (prefers-reduced-motion: reduce)` disables all non-essential
motion: transforms→none, transitions→0.01ms (keep opacity cross-fades for
legibility of state). Every spec'd animation has a reduced-motion path;
Phase 04 implements it at the CSS-variable level where feasible.

## 7. Techniques (studied, not copied)

- Stageshow (benji.org): rules with reasons + gold examples beat prose
  guidelines; motion implies causality from a cause. PH-INT adopts
  cause-driven motion (e.g., toast appears only in response to an action).
- Skullet: restrained, calm shell motion — informative, not festive.
- Interfere: decisions visible and consistent; no motion without a job.

## 8. What PH-INT Does Not Do

Spring physics overshoots on small utility UI; parallax; scroll-jacking;
auto-playing carousels; infinite loading loops without progress; motion
carrying required information.

## 9. Verification (Phase 04/05)

- Manual pass: keyboard + reduced-motion + 60fps on a low-end Android
  profile for every interactive pattern.
- No layout-triggering properties animated (`transform`/`opacity` only).
- Reduced-motion snapshot test or documented manual audit per pattern.
