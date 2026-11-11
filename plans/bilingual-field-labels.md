---
title: Bilingual field labels first-pattern audit
type: feature
status: paused
date: 2026-09-18
source_commit: ead503e
related_files:
  - apps/site/components/pattern-demos.tsx
  - apps/site/content/docs/foundations/patterns/bilingual-field-labels.mdx
  - apps/site/content/docs/patterns.mdx
  - apps/site/content/research/03-typography-filipino-english.mdx
  - packages/themes/src/tokens/primitives.css
  - packages/themes/src/tokens/semantic.css
tags:
  - phase-4
  - pattern
  - forms
  - bilingual
  - accessibility
---

# Bilingual Field Labels First-Pattern Audit

## Problem Statement

Filipino builders commonly need forms that present Filipino and English copy
without treating either language as an afterthought. The repository has a draft
demo and reference component, but neither is safe to publish:

- demo labels have no `htmlFor` or matching input IDs
  (`pattern-demos.tsx:103-135`);
- the error is permanently visible and is not associated with its input
  (`pattern-demos.tsx:128-139`);
- the reference wrapper emits helper and error IDs but cannot attach
  `aria-describedby`, `aria-invalid`, `required`, or `aria-required` to its
  opaque `children` (`bilingual-field-labels.mdx:121-205`);
- the accessibility text falsely says the wrapper sets `aria-required`
  (`bilingual-field-labels.mdx:288-295`);
- the toggle uses `transition: all` and the examples remove native focus
  outlines without supplying a replacement (`bilingual-field-labels.mdx:96-109,
223-257`); and
- claims about label-length percentages and observed commercial-app practice are
  not backed by cited evidence (`bilingual-field-labels.mdx:263-286`).

The smallest useful increment is one form-input pattern with correct language
markup, associations, validation semantics, responsive behavior, and copyable
code. It is not a generic form library, translation system, or i18n framework.

## Chosen Interaction Model

1. A form-level control selects which language is primary: Filipino or English.
2. Each field keeps both labels visible. The selected language is the primary
   label; the other is a quiet translation, marked with its own `lang` value.
3. Helper text and active error text use the selected language only to avoid a
   dense, repetitive form.
4. Changing language never clears field values, focus state, or validation
   state.
5. The pattern supports Filipino and English only. Regional-language behavior is
   explicitly outside this artifact rather than implied to work.

This model makes the language control meaningful while retaining a visible
translation for comprehension. It should be validated with Filipino users before
being described as more than a design hypothesis.

## API and Ownership Boundary

Create a pattern-scoped component, not a shared `components/ui` primitive.
Suggested location:

`apps/site/components/patterns/bilingual-field-labels-demo.tsx`

The copyable field example should own its native `<input>` so it can guarantee
the accessibility contract. A minimal interface is:

```tsx
type Language = "fil" | "en";
type BilingualText = Record<Language, string>;

interface BilingualInputProps extends Omit<React.ComponentPropsWithoutRef<"input">, "id"> {
  id: string;
  language: Language;
  label: BilingualText;
  helper?: BilingualText;
  error?: BilingualText;
}
```

Required behavior:

- render `<label htmlFor={id}>` and `<input id={id}>`;
- pass native `required` through to the input;
- set `aria-invalid="true"` only while an error is active;
- compose `aria-describedby` from existing helper and error IDs;
- render primary and translated labels with `lang="fil"` and `lang="en"`;
- use the semantic error-text token, not the error background token, for copy;
- retain a visible `:focus-visible` indicator with sufficient contrast; and
- avoid context, cloning children, render props, or a package-level abstraction
  until a second proven use requires them.

## Implementation Phases

### Phase 1: Correct the evidence and content contract

Files:

- `apps/site/content/research/03-typography-filipino-english.mdx`
- `apps/site/content/docs/foundations/patterns/bilingual-field-labels.mdx`

Steps:

1. Remove or source numerical claims about average word length, recommended
   measure, label-length percentages, and device behavior.
2. Remove unsupported claims about GCash, Maya, and Shopee behavior unless a
   dated, reviewable observation record is added.
3. Fix the contradictory line-height wording at research note 03 lines 48-59.
4. Reframe simultaneous bilingual labels as the pattern's testable design
   choice, not a universal Philippine-interface rule.
5. State that `lang="fil"` identifies Filipino text and that the document-level
   language remains unchanged.
6. Document the limits: two languages, text inputs, client-side presentation,
   and no translation management.

### Phase 2: Replace the demo implementation

Files:

- add `apps/site/components/patterns/bilingual-field-labels-demo.tsx`
- update or remove the old export in `apps/site/components/pattern-demos.tsx`
- update the hidden pattern MDX import

Steps:

1. Build a restrained, mobile-first form with name, email, and phone examples.
2. Use a native button with `type="button"` for language switching and a clear
   visible label describing the action.
3. Use real submission or blur validation so errors are conditional rather than
   decorative.
4. Move focus to the first invalid field after submission; do not announce
   errors that are present on initial render.
5. Preserve entered values when language changes.
6. Use stacked labels and inputs at all widths. Do not add a side-by-side desktop
   layout that fails when copy wraps.
7. Keep the visual treatment flat and documentation-native: one bounded example,
   limited radius, no decorative gradient, and no generic feature-card chrome.
8. Use current theme tokens and verify both light and dark modes.

### Phase 3: Rewrite the copyable reference

File:

- `apps/site/content/docs/foundations/patterns/bilingual-field-labels.mdx`

Steps:

1. Replace the provider plus opaque-child wrapper with the input-owning contract.
2. Keep the full example copyable in one file; do not introduce a package or
   registry command.
3. Explain why each association exists next to the code:
   `htmlFor`/`id`, `aria-describedby`, `aria-invalid`, `required`, and per-span
   `lang`.
4. Include content guidance based on observed implementation limits rather than
   generalized linguistic claims.
5. Include failure cases: placeholder-only labels, translating only errors,
   truncating the secondary label, and changing a field value during a language
   switch.
6. List only token names that exist in the current package.

### Phase 4: Add focused tests

Add:

`apps/site/components/patterns/__tests__/bilingual-field-labels-demo.test.tsx`

Test cases:

1. Every visible label resolves to its input by accessible name.
2. The language control works by keyboard and changes primary/helper copy.
3. Both language fragments expose the correct `lang` attribute.
4. Typed values survive language changes.
5. Required submission produces an error, `aria-invalid`, and a matching
   `aria-describedby` reference.
6. Valid input clears the active error and stale description reference.
7. Email and telephone inputs retain their native `type` and autocomplete hints.
8. The language button cannot submit the form.

Do not rely on snapshots as the primary assertion. Query by role, label, and
description so tests exercise the user-facing semantic contract.

### Phase 5: Perform design and accessibility QA

Review at minimum:

- 320 px mobile width and a desktop documentation width;
- 200% browser zoom;
- keyboard-only operation;
- light and dark themes;
- long Filipino and English labels supplied as stress-test copy;
- reduced-motion mode;
- one Chromium screen reader combination and one additional browser/screen
  reader combination where available; and
- automated accessibility checks as a supplement, not a replacement for manual
  review.

Record findings and corrections in an internal audit note. A passing unit test
suite alone does not satisfy this phase.

### Phase 6: Validate real use before publication

1. Identify one existing form owned by the maintainer or a consenting pilot
   where bilingual labels solve an actual comprehension problem.
2. Record the form context, copy choices, implementation changes, accessibility
   findings, and what users or builders found confusing.
3. Revise the pattern from that evidence.
4. If no credible pilot exists, keep the implementation hidden and stop. Do not
   create a fake showcase to satisfy the publication gate.
5. Only after the pilot, decide whether to add one route under Patterns and
   update `source.config.ts`, `source.ts`, and the docs tree together.

## Acceptance Criteria

- Labels, helpers, and errors are programmatically associated with each input.
- Validation state is real, conditional, and conveyed without color alone.
- Filipino and English fragments use correct language markup.
- Language switching preserves form data and works with keyboard input.
- Copy wraps without clipping at 320 px and 200% zoom.
- Focus indicators remain visible in light and dark modes.
- Reference code and the live demo use the same semantic contract.
- Unsupported linguistic and commercial-product claims are absent.
- Automated tests cover the accessibility contract and pass.
- A manual design/accessibility audit is recorded.
- A genuine focused pilot is recorded before the route becomes public.
- No reusable package, registry entry, generic field system, or additional
  pattern route is introduced.

## Verification

```bash
pnpm lint
pnpm test
pnpm --filter site build
pnpm format:check
pnpm test:package
```

Also run `git diff --check`, inspect the built route list, and verify that the
pattern remains absent from public navigation until Phase 6 passes.

## Risks and Mitigations

- **Risk:** presenting two labels makes accessible names verbose. **Mitigation:**
  test actual screen-reader output and revise the secondary-label treatment if
  comprehension is worse.
- **Risk:** the toggle becomes a miniature i18n framework. **Mitigation:** keep
  language state local to the example and support only the documented pair.
- **Risk:** source claims outrun evidence. **Mitigation:** distinguish sourced
  facts, observations, and hypotheses in the copy.
- **Risk:** a polished demo is mistaken for validation. **Mitigation:** keep the
  route private until a real-use note exists.
- **Risk:** accessibility logic diverges between demo and snippet. **Mitigation:**
  derive the MDX reference from the audited component contract and test the
  semantics rather than markup snapshots.
