# ACCESSIBILITY-SPEC.md — Accessibility Requirements

**Status:** Specification (Phase 03). Binding for Phase 04+ (every component
and pattern). Filipino-condition-calibrated, not global minimums alone.

## 1. Baseline Standard

- **WCAG 2.2 AA as floor; 7:1 target ambition for primary text** (research
  02 rationale: outdoor/tropical glare is the default, not the exception).
- Semantic HTML is mandatory before any ARIA. ARIA fills gaps; it never
  decorates.
- Keyboard: every interactive component fully operable without a pointer;
  tab order = visual order; no keyboard traps; `Escape` closes overlays;
  focus returns to the trigger on close.
- Focus: visible `:focus-visible` ring always (2px `--ph-focus-ring`, 2px
  offset); never `outline: none` without replacement.
- Accessible names for all controls (`aria-label`, labelled-by, or visible
  label); error messages referenced via `aria-describedby`; `aria-invalid`
  on failed fields; `aria-live` for dynamic status (validation, toasts,
  async completions).
- Touch targets ≥ 44×44px; 8px minimum spacing between adjacent targets.
- Reduced motion honored (see MOTION-SPEC §6).
- Text responsive: zoom to 200% without loss; no fixed px heights on text
  containers; `overflow-wrap: break-word` on long compounds.

## 2. Contrast Matrix (verified in Phase 04)

| Pair                                      | Light          | Dark              | Min              |
| ----------------------------------------- | -------------- | ----------------- | ---------------- |
| Text primary on surface-base              | neutral-900/0  | neutral-50/950    | 7.0              |
| Text secondary on surface-base            | neutral-600/0  | neutral-400/950   | 4.5              |
| Text tertiary on surface-base             | neutral-400/0  | neutral-500/950   | 3.0 (large text) |
| Text on brand-default                     | white/blue-600 | blue-900/blue-300 | 4.5              |
| Status text on surface-base               | per-token      | per-token         | 4.5              |
| Alert text on surface-base                | per-token      | per-token         | 4.5              |
| Border default on surface-base (non-text) | 200/0          | 700/950           | 3.0              |

Alert/status/trust are never communicated by color alone — a visible label
or icon is mandatory (see TOKEN-SPEC §3.6–3.7).

## 3. Localization and Multilingual Content

- `lang` attributes on any fragment in a language other than the document
  language (bilingual labels pattern: Filipino helper text carries
  `lang="fil"`).
- Filipino/English code-switching is the default register; helper text and
  errors support both via a form-level language control (never clearing
  user input on switch).
- Dates/numbers: Filipino locale conventions documented per pattern; no
  hardcoded en-US formats with Filipino copy.
- Text expansion: design for ≥ 40% string growth (Filipino compounds) in
  all fixed-width containers.

## 4. Semantics Checklist (per component)

- Correct roles: buttons are `<button>`, nav is `<nav>`, headings unbroken
  (h1→h2→h3), lists are lists.
- Forms: `<label>` + `for/id` association; fieldset/legend for groups;
  required fields announced; errors announced via `aria-live` or describedby.
- Overlays: `role="dialog"`, `aria-modal`, focus trapped and restored,
  background inert.
- Data tables: captions, scope attributes, header association.

## 5. Testing Gates (Phase 04)

- Automated: axe on every component story/demo (zero critical violations);
  token contrast matrix test; keyboard smoke tests via Testing Library
  (Tab/Shift-Tab/Enter/Escape).
- Manual (recorded per release): 200% zoom, reduced motion, Windows
  high-contrast/forced-colors mode, one screen reader (NVDA + Chromium,
  VoiceOver/Safari spot checks), outdoor daylight legibility for alert
  specimens.
- No component merges with open accessibility findings; "documented known
  issue" is the only exception and carries a tracking decision in DECISIONS.md.

## 6. Known Caveats (carried from research, honestly)

- research/02's 7:1 ambition and research/03's bilingual rhythm claims are
  direction, not yet measured law; Phase 04 verifies against rendered
  specimens and updates both notes' Evidence Status sections.
- TCWS alert tokens are interface urgency roles, not PAGASA's official
  classification; labeling them as official is a compliance error.
