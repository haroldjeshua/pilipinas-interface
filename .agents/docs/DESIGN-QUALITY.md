# DESIGN-QUALITY.md — Design Quality Standards

**Status:** DRAFT (2026-11-12, preparation phase) — for project owner review.
Binding once approved. References `DESIGN-PRINCIPLES.md` (values),
`TOKEN-SPEC.md` / `TYPOGRAPHY-SPEC.md` / `MOTION-SPEC.md` /
`ACCESSIBILITY-SPEC.md` / `LAYOUT-SPEC.md` / `ICONOGRAPHY-SPEC.md`
(contracts), and `COMPONENT-CONVENTIONS.md` (component rules). This file is
the **review bar**; those are the **specs**. It duplicates neither.

## Authority Order

1. `PHILOSOPHY.md` (values)
2. Approved specs + `DECISIONS.md`
3. `PHASES.md` (sequencing)
4. This document (quality bar for review)
5. External skills/libraries (craft lenses — never override 1–4)

## Visual Judgment

- One display size per viewport; headings unbroken (h1→h2→h3).
- Body measure ≤ 70ch; `text-wrap: balance` on headings, `pretty` on prose.
- Tabular numerals on any dynamic number; `font-variant-numeric: tabular-nums`.
- Optical over geometric icon alignment; icons centered to cap height, not
  the box.
- Concentric border radii: outer = inner + padding.
- Shadows-over-borders for depth; `--ph-shadow-*` only; no decorative borders.
- Image outlines: 1px, pure black (light) / pure white (dark) at 10% opacity.
- Tokens only — zero raw hex/oklch/font values in components.
- Whitespace is hierarchy, not emptiness; density is deliberate.
- Two voices, one system: editorial-warm for docs (Newsreader), functional-
  crisp for product UI (Inter). Never blur the two.

## Component Quality

- Anatomy documented before code: slots, icons, states, variants.
- Predictable API: enum `variant`/`size` with defaults; controlled/
  uncontrolled parity; `on<Action>` events; no `any`.
- States complete: default, hover, focus-visible, active, disabled,
  selected/current, loading, error. Destructive actions get a deliberate
  confirmation pattern.
- Composition over configuration; tokens-only styling; both themes via
  tokens — never via mode branches in component code.
- Responsive at 320/360/414/768/1024/1280; touch targets ≥ 44px.
- Reduced-motion path defined and tested.
- Tested edge cases: empty, long text in Filipino compounds (code-switched),
  zoom 200%, errors, disabled.

## Interaction Quality

- Press feedback ≤ 200ms; hover gated behind `(hover: hover) and (pointer:
fine)`; enter transitions interruptible (transitions > keyframes for
  dynamic UI); UI durations ≤ 300ms; exits softer than enters.
- Loading = skeleton or progress with `aria-live`; errors inline, next to
  the action; never a blocking overlay for recoverable errors.
- Keyboard model complete; focus visible everywhere (2px
  `--ph-focus-ring`, 2px offset); focus returns to trigger on overlay close.
- Loading/empty/error/disabled states are designed, not afterthoughts.

## Engineering Quality

- Semantic HTML before ARIA; accessible names on every control; labels via
  `<label for>`; errors via `aria-describedby` (+ `aria-invalid`).
- Strict TypeScript; refs forwarded where focus semantics exist.
- CSS via tokens/Tailwind only; `cn()` for class logic; CVA for ≥2 axes.
- Built output verified — utilities must exist in compiled CSS, not just in
  source class strings.
- Rendered before done: `pnpm dev`, all breakpoints, both themes, 200% zoom.
- Performance: no new JS without a reason; motion uses `transform`/`opacity`
  only; reduced-motion respected; images optimized.
- Maintainable over clever; match existing patterns in the repo.

## Anti-Slop Standards

Flags (review-blocking until dispositioned): emphasis inflation (competing
pills/bold/colored words); eyebrow + number chrome on every block; effect
stacking (border + shadow + overlay + divider); gradients as decoration;
middle-dot string rhythms; symmetric enter/exit; `scale(0)` entrances;
fade-up-on-scroll everywhere; default "designed" faces chosen for vibes;
shadows on every card; unreadable 11px captions.

**Not prohibited by default — allowed with a job and a logged decision:**

- Mono-uppercase eyebrows for docs numerals/labels (our job: indexing
  capability, not decoration).
- One editorial brush/highlight device per site, if we ever create our own
  (never Interfere's).
- Functional `color-mix` tonal backgrounds for alerts/status (tokenized).
- Shadows on overlays/popovers (elevation contract, TOKEN-SPEC §2.9).
- `transition` on hover color/opacity for small local UI (baseline-ui allows;
  MOTION-SPEC §4 requires the hover state anyway).
- Gradient washes only when they encode meaning (e.g., surface progression);
  never purple/multicolor washes.
- `scale(0.96)`–`0.98` on press — MOTION-SPEC allows down to 0.96; below
  0.95 feels wrong.

## The Two-Column Review

Every significant interface is scored separately. **Working is not done;
designed is not "works".**

| Functional (must be green)             | Visual quality (must be scored)                   |
| -------------------------------------- | ------------------------------------------------- |
| Keyboard path complete, focus restored | One display size; measure ≤ 70ch                  |
| Accessible names; errors announce      | Hierarchy legible in 5 seconds                    |
| Contrast per ACCESSIBILITY-SPEC §2     | Spacing on the 4px scale; optical alignment       |
| 200% zoom; reduced motion; dark parity | Concentric radii; restraint honored               |
| States: empty/loading/error/disabled   | No slop tells (see list); motion has a job        |
| Code-switched content overflow-safe    | Implementation fiber matches intent (no hack CSS) |

Ship rule: functional green; visual ≥ 90% pass or every miss is explicitly
deferred with a reason and an owner in the PR/log.

## Review Process

1. Functional checks (tests + accessibility pass).
2. Visual pass with the review skills (see `SKILLS-MATRIX.md`):
   slop-audit → better-ui → emil-design-eng; review-animations for motion.
3. Before/after table (make-interfaces-feel-better format) attached.
4. Deferrals recorded — "known issue" is a decision, not a shrug.

## Relationship to Other Documents

References, does not replace: `PHILOSOPHY.md`, `DESIGN-PRINCIPLES.md`,
`ACCESSIBILITY-SPEC.md`, `COMPONENT-CONVENTIONS.md`, `IMPLEMENTATION-LOG.md`
(verification evidence). If this file and a spec ever disagree, the spec
wins and this file gets amended in the same PR.
