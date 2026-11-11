# Bilingual Field Labels — Implementation Audit

Status: In progress (implementation and automated checks pass; manual browser/screen-reader QA pending)
Date: 2026-09-18
Related plan: `plans/bilingual-field-labels.md`

## What was corrected

### Evidence and content contract

- Removed the unsupported "Filipino labels are typically 20–40% longer"
  claim from the pattern page; replaced with a wrap-oriented design rule
  and dual-language stress tests.
- Removed the GCash / Maya / Shopee "observed practice" claim; reframed
  the language mix as a hypothesis to validate per product.
- Fixed the contradictory line-height wording in research note 03
  (1.6–1.7 is looser than, not tighter than, the English default).
- Added an explicit Evidence Status section to research note 03
  separating sourced facts, working estimates, and design hypotheses.
- Annotated the References section: averaged and measure claims still
  lack dated, page-level sources.
- Removed the token table entries that do not exist
  (`--ph-motion-duration-fast`, `--ph-motion-easing-decelerate`);
  listed only tokens present in the package.
- Changed the reference contract from a provider + opaque-children
  wrapper to an input-owning component that can actually set
  `aria-invalid` and compose `aria-describedby`.

### Implementation

- New pattern-scoped component:
  `apps/site/components/patterns/bilingual-field-labels-demo.tsx`.
- Old inaccessible demo removed from `pattern-demos.tsx`; MDX component
  registration updated in `components/mdx.tsx`.
- The demo owns its native inputs and guarantees:
  - `label[for]` + `input[id]` association;
  - `aria-describedby` pointing at exactly one paragraph (helper text is
    not rendered while an error is active);
  - `aria-invalid="true"` only while an error is active;
  - `lang="fil"` / `lang="en"` on every language fragment, while the
    document-level lang is untouched;
  - conditional errors after submit, focus moved to the first invalid
    field;
  - native `type`, `autocomplete`, `inputMode`, and `required` passed
    through;
  - values preserved across language switches;
  - language toggle is `type="button"` and never triggers validation or
    submission;
  - visible focus ring using `focus-visible` + `ph-blue-500`.
- Reference code in the pattern page uses the same semantic contract via
  a documented `.ph-bi-input` CSS block (focus-visible border + ring,
  `[aria-invalid]` border).

## Verification run

- `pnpm test` — 44 tests pass, including 8 new
  `BilingualFieldLabelsDemo` tests in
  `apps/site/components/patterns/__tests__/bilingual-field-labels-demo.test.tsx`.
- `pnpm lint` — passes.
- `pnpm --filter site build` — passes; generated route list still shows
  only Overview, How to use, Themes, and Patterns under `/docs`. The
  bilingual pattern route is not published.
- `pnpm test:package` — clean-consumer install of the packed
  `@pilipinas/themes` artifact verified.
- Prettier passes on all six changed files. `git diff --check` clean
  (repos-wide CRLF notices only).
- Pre-existing `format:check` failures remain in unrelated legacy files
  (e.g. `content/docs/foundations/patterns/data/*`, `content/research/07-*`);
  not touched per AGENTS.md.

## Remaining blockers before publication

1. Manual browser QA is outstanding:
   - 320 px width and 200% zoom in both languages;
   - light and dark themes;
   - keyboard-only operation;
   - reduced-motion check (transition is border-color only on
     `--ph-duration-fast`, low risk, still needs verification);
   - screen-reader check (one Chromium combination plus one other) for
     pronunciation switching and error announcement on focus.
2. A real-use pilot is required. Per the plan, do not add the public
   route until one form uses this pattern and its findings are recorded
   here. No such pilot exists yet.

## Local copy decisions

- Demo copy ("Tulad ng nakasulat sa iyong ID", "Naipadala ang form")
  is placeholder-quality Filipino written by a non-native reviewer. Real
   user review and, ideally, native-speaker copy editing are prerequisites
   for the piloted version.