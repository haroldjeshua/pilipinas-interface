# Component Governance

How Pilipinas Interface components are classified, admitted, implemented,
verified, and documented. This is the internal management convention for the
component library. `DESIGN.md` remains the design authority; `CONTRIBUTING.md`
remains the admission law. This file governs process and provenance, not values.

Established 2026-12-29, with Checkbox as the first component carried through
the full workflow (§5).

## 1. Inventory (2026-12-29)

Source of truth: `apps/site/components/ui/`, `apps/site/scripts/build-registry.mjs`,
and `apps/site/app/docs/components/`.

- 44 UI source files; 47 registry items (including `core`, `base-css`, and the
  `pilipinas-interface` bundle).
- 42 documentation entries under `/docs/components`.
- 22 of 44 UI files carry a colocated test file. The rest are exercised only by
  the drift guard, the build, and manual review.
- Files without a dedicated component page: `calendar` and `date-picker-core`
  (covered through Date Picker), `input` and `textarea` (covered through Field),
  `government-id-input` and `location-selector` (covered through Patterns).
  Coverage by composition is deliberate, not missing.

Upstream origin was read fresh with the Fluid Functionalism stack audit
(`@fluid` Base-UI flavor: installed components import `@base-ui/react`), not
taken from memory.

## 2. Classification

Every component is one of:

- **Adopted.** Upstream implementation retained as shipped. Attribution is
  preserved (`ATTRIBUTION.md`), the original source is identified, and any
  local change reclassifies the component (see Extended).
- **Extended.** An adopted implementation with meaningful local changes:
  extra props or states, changed anatomy, accessibility fixes, PH-INT token
  integration. The change is documented here and in the component's docs, so a
  future upstream refresh reapplies it deliberately instead of overwriting it
  blindly.
- **Original.** Designed and implemented for Pilipinas Interface, following
  the foundations and the component contract. No upstream source.

Classification is internal governance. The public docs do not badge it unless
provenance genuinely helps a reader choose or trust the component.

Current classification, by the stack audit's installed / built-on / other
split:

- **Adopted:** accordion, badge, banner, breadcrumb, button, calendar,
  card, code-block, combobox, command-menu, date-picker (incl.
  date-picker-core), dialog, field, input, radio-group, scroll-area, select,
  slider, table, tabs, textarea, tooltip.
- **Extended:** alert, avatar, empty-state, file-upload, input-otp,
  navigation-menu, pagination, popover, progress, segmented-control, sheet,
  skeleton, status-tracker, stepper, switch. (Site chrome built on Fluid primitives —
  docs shell, navigation, command-menu host — is Extended by the same rule.)
- **Original:** document-meta, government-id-input, location-selector,
  on-this-page, provenance-note.

Shared runtime (`lib/` contexts, springs, hooks in `hooks/`) follows the same
rules and is attributed in `ATTRIBUTION.md`; it is not classified per item.

Checkbox was Adopted on arrival (byte-identical to
`https://www.fluidfunctionalism.com/r/base/checkbox.json` when audited
2026-12-29) and became **Extended** with the two documented patches in §5.

## 3. Lifecycle

No component skips stages. Small bug fixes do not re-run the whole workflow;
new components and significant extensions do.

- **A. Inventory.** Existing components, capabilities, variants, upstream
  source, documentation status, dependencies.
- **B. Evaluation.** What problem does this solve? Can an existing component
  solve it? Does an existing implementation need refinement instead? Is a
  custom implementation justified? Is it reusable? And the admission sentence
  from `CONTRIBUTING.md`: *Why would a Filipino builder's product need this in
  their next release?*
- **C. Written proposal.** Purpose; users and use cases; existing capabilities
  and upstream implementations; anatomy and variants; states and interaction;
  accessibility; responsive behavior; dependencies and risks; expected file
  changes; documentation and testing requirements. Significant additions stop
  here for review.
- **D. Implementation.** Existing conventions, established primitives, only
  approved functionality, semantic tokens, no unnecessary abstractions.
- **E. Verification.** Behavior, keyboard, screen-reader semantics, focus,
  responsive, light/dark, visual consistency, docs accuracy. Run the checks
  in `AGENTS.md` and the viewport audit.
- **F. Documentation and promotion.** Promote only when implementation,
  examples, documentation, and verification agree. Implemented, experimental,
  planned, and deprecated stay distinct; nothing incomplete is marked
  production-ready.

## 4. Documentation standard

Every component page provides, concisely and only where true:

- **Overview.** Name, purpose, appropriate uses, when not to use it.
- **Interactive preview.** Live variants and states, not pictures of them.
- **Anatomy.** Constituent parts and their responsibilities.
- **Variants.** Meaningful variations only; no combinatorial filler.
- **States.** Default, hover, focus, active/selected, disabled, invalid,
  loading where applicable.
- **API reference.** Props, types, defaults, controlled/uncontrolled behavior,
  composition slots, events. Only capabilities that exist.
- **Accessibility.** Semantics, naming, keyboard, focus, announcements, ARIA
  where native semantics need it (and not to duplicate them).
- **Usage examples.** Basic, common configuration, composition, realistic use.
- **Implementation resources.** Source, install command, copyable example,
  agent context — via `ComponentArticle`, `COMPONENT_DOCS`, and
  `ApiReference`, which already render this shape.

## 5. First pass: Checkbox

### 5.1 Audit (Stage A/B)

Before this pass, Checkbox (`apps/site/components/ui/checkbox.tsx`) was:

- **Adopted** from Fluid Functionalism, Base-UI flavor, byte-identical to the
  published registry item (verified 2026-12-29), MIT-attributed in
  `ATTRIBUTION.md`. Built on `@base-ui/react/checkbox` + `motion`, with local
  `size-context` and `shape-context` integration from the shared core.
- Already supporting unchecked, checked, indeterminate (dash; reports `true`
  on click), disabled, controlled and uncontrolled use, `default`/`compact`
  sizes (16px/14px), sharp-shape squaring, Space activation via the
  primitive's hidden native input, and Enter activation inside a Field choice
  card. Label, description, and error composition already existed through
  `Field` (`FieldContent`, `FieldDescription`, `FieldError`), whose
  `linkDescriptions` wires `aria-describedby` to the checkbox.
- Used in the docs canvas, the scholarship implementation demo, and its own
  docs demo. No test file.
- Documented thinly: one requirements-checklist preview built on a raw
  `<label>`, a three-bullet Props list, and a one-line catalog snippet that
  stacked label above box. No anatomy, variants, states, group, or
  accessibility sections.
- Two defects found in evaluation: an invalid *checked* box lost its error
  signal (transparent border, foreground check, nothing red), and the
  draw-in animation ignored reduced-motion preferences (the root
  `MotionConfig` covers transforms, not `pathLength`).

Evaluation verdict: **extend the adopted implementation; do not replace it,
and do not add a composite component.** Label/description/error/group needs
are already solved by Field composition, which is the established contract
("Pair it with Field and FieldLabel for its text"). A `CheckboxField` wrapper
would duplicate Field and drift from every other control. The gaps were
documentation, tests, and the two defects — not anatomy.

### 5.2 Proposal (Stage C)

1. **Purpose.** Independent multi-select and consent: requirements checklists,
   selective inclusions, partial select-all.
2. **Users/use cases.** Filipino builders shipping intake forms, consent rows,
   and filter sets where each option stands alone. Admission sentence: barangay
   and agency intake flows need independent, screen-reader-correct ticks with
   group and select-all behavior, and Checkbox is the registry's only such
   control (`Switch` is immediate, `Radio Group` is exclusive).
3. **Existing/upstream.** Adopted Fluid Base-UI Checkbox, above. No new
   primitive; Base UI keeps native input semantics.
4. **Anatomy/variants.** Box + drawn check/dash (the component); label,
   description, error, group name (Field composition, documented as the
   anatomy). Presentations: basic, with label, with description, group, group
   with description — the last is a composition pattern, not a new variant,
   and earns its section because consent groups are a real PH intake shape.
5. **States/interaction.** Unchecked, checked, indeterminate, disabled,
   invalid, focus-visible; hover darkens via the Field row; check draws in
   0.08s. Reduced motion renders the glyph instantly.
6. **Accessibility.** Native checkbox semantics and Space; label association
   via `FieldLabel htmlFor` or a wrapping choice card; description/error via
   Field's `aria-describedby`; groups named with `FieldSet`/`FieldLegend`;
   indeterminate announced as mixed by the primitive. No ARIA duplication.
7. **Responsive.** Box is fixed-size; the row wraps text, never shrinks the
   box. Touch affordance comes from the label row, documented as guidance
   rather than a larger box.
8. **Dependencies/risks.** No new dependencies. Risk: local patches diverge
   from upstream — recorded here (§2, §5.3) so a Fluid refresh reapplies them
   knowingly. `@base-ui/react` and `motion` already declared in the registry
   item.
9. **Files.** `components/ui/checkbox.tsx` (two patches),
   `components/ui/checkbox.test.tsx` (new),
   `app/docs/components/checkbox/{page,demo}.tsx`,
   `lib/component-catalog.ts` (snippet), `lib/component-guidance.ts` (rule),
   registry regenerated, not hand-edited.
10. **Docs/tests.** Standard §4 sections with live specimens per presentation;
    tests for semantics, Space, indeterminate, disabled, uncontrolled,
    invalid styling hook.

### 5.3 Implementation report (Stage E/F)

- **Already existed.** The full adopted implementation: all states, sizes,
  shape handling, draw animation, Field composition contract, guidance entry,
  catalog entry, registry item. Untouched: indicator geometry, size ladder,
  checked appearance, choice-card Enter behavior, hidden-input layer fix.
- **Modified.** (1) Invalid state now keeps a destructive border when checked
  or indeterminate, not only when unchecked. (2) The check/dash draw honors
  reduced motion (instant glyph). Classification: Adopted → Extended.
- **Newly implemented.** Test suite (`checkbox.test.tsx`, 7 tests);
  documentation rebuilt to §4 (overview, anatomy, five presentation specimens,
  states/accessibility specimen, `ApiReference`); catalog snippet corrected
  to the horizontal Field composition; guidance tightened (not for immediate
  settings — that is Switch; not for exclusive choice — that is Radio Group).
- **Demonstrated, not built.** Checkbox-with-label/description and both group
  forms are Field compositions shown live in docs. No composite component was
  added, deliberately.
- **Incomplete.** Bare-checkbox touch target stays 16px (14px compact) by
  upstream design; the label row is the documented touch affordance. A
  required indicator is consumer-owned text (`aria-required` passes through),
  not a built-in asterisk. Upstream refresh will need §5.3's two patches
  reapplied or upstreamed.
- **Issues discovered.** The invalid-checked gap and reduced-motion gap
  above; the old catalog snippet teaching a stacked layout that fights the
  Field contract. No other component was changed.

Verification: registry regenerated; `check:drift`, typecheck, oxlint on the
touched files, full test suite (101 tests, incl. the 7 new Checkbox tests),
and `next build` per `AGENTS.md`; Checkbox smoke-install OK. A live viewport
audit of `/docs/components/checkbox` at mobile/desktop widths was not run in
this pass (another session held the dev server); the specimens use the
shared responsive `ComponentSpecimen` canvas and `max-w-md` rows with no
fixed heights, and the route prerenders in the build.

## 6. Second pass: Switch

### 6.1 Audit (Stage A/B)

Before this pass, Switch (`apps/site/components/ui/switch.tsx`) was:

- **Extended** Fluid Functionalism, Base-UI flavor. Diffed against
  `https://www.fluidfunctionalism.com/r/base/switch.json` (2026-12-29): the
  local file carries one addition — Enter-key activation on the row — over
  upstream. MIT attribution in `ATTRIBUTION.md`.
- Controlled-only by contract: required `label` string, `checked`,
  `onToggle`, optional `disabled`, `thumbTransition`, `size`. Thumb spring,
  hover/press pill shapes, pointer-drag commit past the midpoint, Space via
  the primitive, focus ring with background-filled offset, sharp-shape
  squaring, size ladder (34×20 / 28×16). Tokens: `--fluid-accent` (on),
  `--accent` (off), `--focus-ring`, `--background`, size-context type/gap.
  Reduced motion handled by the root `MotionConfig`.
- No `readOnly`, `name`, `value`, or `required` in the wrapper API, although
  the Base UI primitive supports all four (hidden input). `aria-label` etc.
  passed through `...props` landed on the outer row div, not the switch —
  a bare (label-less) form was impossible to name correctly.
- Documented thinly: two labeled switches in a preview, three-bullet Props
  list. No basic/state-word/description presentations, no states section, no
  `ApiReference`. Three tests (semantics, Space/Enter, disabled).

Decision: extend the wrapper, keep the primitive and every interaction.
Presentations are props on the one row — no second implementation, no
variant enum, no layout prop (Settings Row is composition, §6.2).

### 6.2 Proposal (Stage C)

1. **Purpose.** Immediate binary settings: notifications, feature flags,
   preferences that apply on toggle.
2. **Users/use cases.** Settings surfaces and inline preferences in
   Filipino-facing products. Admission: a barangay-service app's notification
   and privacy toggles must apply instantly and announce correctly — Checkbox
   (submit-time) and Radio Group (exclusive) cannot say that.
3. **Existing/upstream.** Extended Fluid Switch, above. Primitive:
   `@base-ui/react/switch`. No `defaultChecked`: the controlled contract
   (parent owns `checked`, drag/spring sync reads it) is load-bearing;
   uncontrolled support would mean a second state owner for no proven need.
4. **Anatomy/variants.** Track+thumb (existing); label optional; description
   under label; leading/trailing state words. Settings Row (words left,
   switch right) achieved by consumer flex around the bare form — documented,
   not built.
5. **States/interaction.** Existing hover/press/drag/Space/focus unchanged.
   Added: read-only (full contrast, zero activation), disabled unchanged.
6. **Accessibility.** `label` → `aria-labelledby` (existing); bare form →
   consumer `aria-label`/`aria-labelledby` forwarded to the primitive;
   `description` → `aria-describedby` (merged with caller's); state words
   `aria-hidden` with emphasis by weight+tone, state spoken by
   `aria-checked`. No duplicated ARIA.
7. **Responsive.** Description wraps in `min-w-0` text block; track size
   fixed by ladder; row hit area from padding, unchanged at narrow widths.
8. **Dependencies/risks.** None new (`font-weight` token helper already
   in core). Risk: `label` becoming optional could let a consumer ship an
   unnamed switch — mitigated by forwarding `aria-label` and documenting it
   as required-when-bare; existing consumers all pass `label` and are
   unaffected. Upstream divergence grows by the presentation props; recorded
   here for refresh.
9. **Files.** `components/ui/switch.tsx`, `components/ui/switch.test.tsx`,
   `app/docs/components/switch/{page,demo}.tsx`,
   `lib/component-catalog.ts`, `lib/component-guidance.ts`,
   `lib/component-contracts.ts`, registry regenerated.
10. **Docs/tests.** §4 structure with live specimens (Basic, One Label,
    Labels, Description, Settings Row, States) + `ApiReference`; tests for
    bare naming, description linkage, state-word emphasis/checked flip,
    read-only, name/value submission.

### 6.3 Implementation report (Stage E/F)

- **Existing functionality retained.** Primitive, thumb spring and drag,
  hover/press shapes, track colors, focus ring, size/shape ladders, Space
  activation, local Enter activation, controlled contract. All prior
  consumers (`label` + `checked` + `onToggle`) work unchanged; `label` only
  widened from required to optional.
- **Modified.** `aria-*` now forward to the switch primitive instead of the
  row div; row cursor reflects read-only; activation guards cover read-only
  (previously impossible to express).
- **Newly implemented.** Optional `label`; `description`; `leadingLabel` /
  `trailingLabel` with active-side emphasis; `readOnly`; `name` / `value` /
  `required` form passthrough; `track="bar"` (Slider's fused-bar treatment:
  46×28 track, grip thumb inset 3px with concentric radii, press scales the
  thumb to 0.85 instead of elongating — pill remains the default and is
  unchanged). Tests: 3 → 10. Docs rebuilt to §4.
- **Demonstrated, not built.** Settings Row (consumer flex + bare Switch).
  No `layout`/`labelPosition` prop: it would duplicate what one flex wrapper
  already composes.
- **Incomplete.** Controlled-only remains (no `defaultChecked`); radius is
  shape-context, not a prop — both deliberate, documented in the API table.
  A bare switch with neither `label` nor `aria-label` renders unnamed; the
  component cannot detect consumer intent, so the docs state the requirement
  and the tests pin the named path.
- **Issues discovered.** The `aria-*`-to-row-div forwarding bug above (a
  bare switch could not be named at all); no other consumers affected.

Verification: registry regenerated; `check:drift`, typecheck, oxlint on
touched files, full tests, `next build`, Switch smoke-install — results in
the pass report. Live viewport audit not run (dev server held by another
session); specimens use the shared responsive canvas.

## 7. Third pass: Button brand treatments

### 7.1 Audit (Stage A/B)

Button (`apps/site/components/ui/button.tsx`) is Extended: cva variants carry
text color only; fills live in `bgVariants` on the inset surface layer, with
the 1px press-collapse spread shadow, auto-derived loading variants, and a
forced-active map. `brand` resolves `--system-accent` → `--fluid-accent`
(fill) and `--system-accent-ink` → `--fluid-accent-ink` (text). No gradient,
soft-accent, or elevated variant existed; `--shadow-1..8` stacks and
`--shadow-color` were the only elevation tokens.

### 7.2 Proposal (Stage C)

1. **Purpose.** Hierarchy beyond flat brand: an accent secondary and two
   expressive primary surfaces.
2. **Admission.** Filipino builders' marketing/onboarding surfaces need a
   primary that reads as product, not admin chrome, and a soft accent action
   beside it — one component, every accent scope.
3. **Existing/upstream.** Extend in place; no new props, no new components.
4. **Anatomy.** `brand-soft`: translucent accent wash (destructive-pattern),
   ink = accent mixed 72% toward `--foreground` (raw accent fails text
   contrast on a 12% wash in light mode; the paired brand ink is invisible
   there). `brand-gradient`: linear-gradient of accent mixes (90%→white,
   accent, 92%→black), inset top highlight, ring on a solid `--btn-ring`
   mix (box-shadow cannot paint a gradient). `brand-raised`: same gradient +
   inset lower edge + elevation in `--shadow-color`; hover lifts, press
   drops, disabled/loading sheds.
5. **States.** Hover/active deepen stops like `brand` deepens its fill;
   loading holds rest (auto-derived map); forced-active entry per variant.
6. **Accessibility.** Native button unchanged; focus ring untouched and
   outside the surface layer; gradient stops stay within ~16% mixes of the
   accent the paired ink was already approved on.
7. **Responsive/shapes/sizes.** Fill layer inherits shape radius; all sizes
   and icon slots ride the existing code paths.
8. **Dependencies/risks.** None new. Risk: gradient stop contrast under
   exotic custom accents — bounded by keeping mixes ≤16% from the accent.
9. **Files.** `button.tsx`, `button.test.tsx`, docs page/demo, catalog,
   guidance, contracts, registry regenerated.
10. **Docs/tests.** Hierarchy-grouped variants showcase + brand-treatments
    specimen across default/cobalt scopes; tests pin native semantics,
    gradient/ring classes, raised elevation token, loading rest hold.

### 7.3 Implementation report (Stage E/F)

- **Existing retained.** Every prior variant, size/alias, icon slot, loading
  spinner, press collapse, shape/size contexts, link rendering.
- **New.** `brand-soft`, `brand-gradient`, `brand-raised` in all three
  variant maps (cva, `bgVariants`, `activeBgVariants`); loading derives
  automatically. No new tokens — gradient stops are mixes of the existing
  accent pair; elevation reuses `--shadow-color`.
- **Modified.** Nothing existing changed behavior; the accent expression is
  factored into local constants for the new entries only.
- **Incomplete.** Visual verification across all five accents × light/dark ×
  three shapes is by specimen (default + cobalt shown live; other scopes
  resolve through the identical token path) plus build prerender — no
  per-combination screenshot pass in this session. Custom accents that
  violate the ink-pair contract remain the consumer's responsibility, as
  with `brand` today.
- **Issues discovered.** None in existing code; the gradient-ring constraint
  (shadows can't paint gradients) shaped the `--btn-ring` split.
