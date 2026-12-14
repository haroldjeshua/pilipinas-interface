# Phase 01D — Color Picker pilot proposal

Status: **deferred; not authorized.** No component, page or dependency was created.
Research date 2026-12-14. Depends on [03 assessment](03-ui-sdk-integration-assessment.md).

Question: **can UI SDK deliver a Color Picker experiment without taking
ownership of PH-INT's visual language, tokens or component API?**

## 1. Why this component

There is no Color Picker in `SKILL.md`'s component inventory or in
`scripts/build-registry.mjs`'s `UI_ITEMS` list. The nearest existing pieces are:

- `@pilipinas/popover` — anchored surface; Base UI owns positioning, outside
  press and dismissal; PH-INT adds `Elevated`, shape and popup motion
  (`components/ui/popover.tsx:17-21,91-133`);
- `@pilipinas/combobox` — type-to-filter, `aria-activedescendant` highlight,
  keyboard highlight with fluid-hover overlays (`components/ui/combobox.tsx:49-64`);
- `@pilipinas/slider` — bounded numeric choice with pips/scrubber, steps and
  range mode, backed by Base UI plus Motion (`components/ui/slider.tsx:30-38`);
- `@pilipinas/field` — `aria-describedby` wiring for labels/descriptions/errors
  (`components/ui/field.tsx:118-146`);
- `@pilipinas/button`, `@pilipinas/tooltip` — trigger and hint affordances.

None of these own color math, gamut handling or a 2D selection area. A Color
Picker is therefore a genuine **net-new interaction**, which makes it a better
pilot than any catalog item that already has an owner.

Candidate admission sentence (to be validated by the owner, not asserted as
fact): *"A Philippine local-government form builder needs a controlled accent
color field so staff can set a citizen-facing notice color without entering raw
hex values."* If the owner cannot make this concrete, the pilot is rejected
under `CONTRIBUTING.md:5-11`.

## 2. What UI SDK actually provides (official Color Picker docs, 2026-12-14)

The React API is `@ui-sdk/react/color-picker` plus `@ui-sdk/react/color` helpers.
Composition (every part optional):

```
ColorPicker
├── ColorPickerArea → ColorPickerAreaCanvas, ColorPickerAreaThumb
├── ColorPickerSlider (channel) → ColorPickerSliderThumb
├── ColorPickerSwatch
├── ColorPickerInput
├── ColorPickerChannelInput
├── ColorPickerEyeDropper
└── ColorPickerSwatches → ColorPickerSwatchItem
```

Confirmed behaviors and responsibilities:

| Concern | UI SDK owns | Evidence from docs |
|---|---|---|
| Color model | `space`: `hsv`, `hsl`, `srgb`, `oklch`; `format`: hex/RGB/HSL/OKLCH; `gamut`: sRGB default, `p3`, or `false` | "Spaces and Channels", "OKLCH"; out-of-gamut drag clamps value and moves thumb on commit; `data-out-of-gamut` |
| 2-channel area + drag | `ColorPickerArea` with x/y channels, `ColorPickerAreaCanvas` for non-gradient spaces, thumb with `position: absolute` + percent coordinates | "Composition", "Styling" |
| Channel sliders | `ColorPickerSlider channel="hue|alpha|..."`, `orientation`, thumbs, `--color-slider-background` | "API Reference", "Styling" |
| Text entry | `ColorPickerInput` parses **any CSS color** on Enter/blur; invalid text reverts; `ColorPickerChannelInput` per channel | "Presets and Channel Inputs", "Controlled" |
| Presets | `ColorPickerSwatches` + `SwatchItem`; **one tab stop**, arrow keys move between presets; `data-selected` by perceptual match | "Presets and Channel Inputs", "Data Attributes" |
| Popup | UI SDK `Popover` can live inside the picker; picker keeps value while Popover handles open/placement/dismissal; change reasons forwarded | "Popover", createPopup "Compose Ours" |
| State/lifecycle | `value`/`defaultValue`, `onValueChange` (every drag step, with `details.cancel()`), `onValueCommit` (once), `createColorPickerController()` | "Controlled", "Controller" |
| Form | hidden input submits value under `name`; disabled picker submits nothing; reset returns to `defaultValue` | "Form" |
| Focus management | area press focuses the thumb; slider thumbs follow WAI-ARIA slider pattern; Escape restores input text; focus returns on popup close | "Accessibility", "Keyboard" |
| Keyboard | arrows (Shift ×10), Page Up/Down, Home/End, Enter, Escape; each key commits | "Keyboard" |
| A11y naming | picker is a group; area thumb names both channels ("Saturation 76%, Brightness 96%"); swatches follow listbox pattern and are named by color ("vivid red") | "Accessibility", "Tested Behavior" |
| Test kit | automated tests for value, keyboard, forms and gamut in React/Vue/web components | "Tested Behavior" |

### 2.1 What UI SDK does **not** provide

- **No visual design.** Parts are unstyled; we supply every color, radius,
  spacing, elevation, focus ring and motion decision.
- **No PH-INT token mapping.** `--color-picker-color`,
  `--color-area-background`, `--color-slider-background`, `--area-x/--area-y`
  and `--color-slider-thumb-position` are component-local values. The chosen
  color is user data and cannot become a semantic role; only the **chrome**
  around it (swatch border, field, popup surface, focus ring) should use
  `--border`, `--surface-*`, `--focus-ring`, `--fs-*` etc.
- **No name search / fuzzy typeahead over presets or semantic color roles.**
  `ColorPickerInput` accepts CSS color syntax, not "cobalt" or "brand accent"
  lookup. `createTypeahead` exists in core but is **not wired into the ready
  ColorPicker**. If PH-INT wants Filipino-first semantic color names, that is
  our implementation work on top.
- **No English-free labels.** Thumb values and color names are English by
  default; docs say pass `aria-label` and a computed `aria-valuetext` for other
  languages. Filipino/Sector copy and its accessibility text remain ours.
- **No reduced-motion policy** for the popup; `lib/springs.ts` and
  `<MotionConfig reducedMotion="user">` remain the project's standard.

## 3. Responsibility split (the ownership test)

| Responsibility | Owner in the pilot |
|---|---|
| Color math, channels, gamut, CSS parsing, form value | UI SDK |
| Area/slider drag and keyboard stepping, thumb focus | UI SDK |
| Preset listbox behavior and selection | UI SDK |
| Popup open state, placement, dismissal, focus return | **PH-INT `Popover`** (Base UI) if composition is proven; otherwise UI SDK `Popover`, recorded as a deviation |
| Surface, elevation, radius, shape, size, focus ring, motion | PH-INT (`Elevated`, `usePopupShape`, `useSize`, `lib/springs.ts`, semantic tokens) |
| Field label/description/error wiring | PH-INT `Field` (our API, our copy) |
| Filipino-first labels and `aria-valuetext` | PH-INT |
| Semantic-role constraints (e.g. "accent only", no status hues) | PH-INT — the picker must not redefine `--ph-*` or status tokens |
| Registry item, docs page, demo, catalog/guidance/contract, SKILL line, drift, smoke install | PH-INT — only if promoted after approval |

This split passes the key architectural test: UI SDK would be an interaction
engine beneath a PH-INT component whose visible identity and public API remain
ours.

## 4. Compatibility risks specific to the pilot

1. **Two popup/behavior systems.** Base UI `Popover` and UI SDK `Popover` both
   manage focus and dismissal. Do not nest them blindly. The UI SDK docs'
   "Compose Ours" pattern (outer picker owns `open`; forwards
   `reason`/`event`/`source` into the popup) is the model to test. If PH-INT
   `Popover` cannot host UI SDK parts without double focus management, fall
   back to UI SDK `Popover` styled with PH-INT tokens and record why.
2. **React 19 requirement is met** (`19.2.7`, `@types/react 19.2.17`) — but
   `@ui-sdk/*` is beta `0.1.0-beta.25`; pin an exact version in the spike and
   expect API drift before GA.
3. **Field wiring.** UI SDK has its own `Field`; do not import it. Use
   `@pilipinas/field` and verify its DOM-slot query still finds the color input.
4. **Tests.** Current tests are Vitest + Testing Library in jsdom
   (`vitest.config.mts`). UI SDK's own test kit is not automatically available
   here; write keyboard/ARIA tests in the repo's existing style. Pointer drag
   on a 2D area is not reliably testable in jsdom — cover it with keyboard and
   value tests, and manual browser verification.
5. **No icon duplication.** The eye-dropper example imports `lucide-react`.
   PH-INT's rule is one icon set behind `icon-context` (`SKILL.md:95`). Use a
   Keyline slot or omit the eye-dropper; never add a second icon library.
6. **Registry policy.** A site-only spike does not touch the registry. Promotion
   would add a runtime dependency to a copy-in item and must change
   `build-registry.mjs`, pass `check:drift` and pass `smoke-install` — and
   requires the owner's explicit policy decision.

## 5. Pilot design (future work, not authorized here)

- Scope: one site-only demo under `apps/site` (a demo file plus a research or
  docs-adjacent page), with `@ui-sdk/react` and `@ui-sdk/core` installed in
  `apps/site` only. No `components/ui/` file, no registry entry, no `SKILL.md`
  change.
- Public API of the experiment: a thin `ColorField` wrapper that accepts
  `value`, `defaultValue`, `onValueChange`, `label`, `description`, `error`,
  `size`, and `accentOnly?: boolean` — never more than six core props without
  review, following the Stepper spike's interface discipline
  (`plans/001-stepper-spike.md:118-145`).
- Presets: consumer-injected list; no invented agency palette, no `--ph-*`
  values below region-level facts.
- Verification gates: `tsc --noEmit`, `vitest run`, `next build`,
  `pnpm lint`, `check:drift` unchanged, plus a manual keyboard-only
  pass (Tab into field, arrows in area and sliders, Enter in input, arrow keys
  in presets, Escape, focus return) and a reduced-motion check.
- Success criteria: keyboard-only selection works; ARIA names read correctly;
  no second icon library; all chrome uses semantic tokens; the wrapper API is
  PH-INT-shaped; no existing component was modified.
- Kill criteria: double focus management cannot be resolved; the dependency
  cannot be typechecked/build-clean; API churn forces rewrites during the pilot;
  or the admission sentence cannot be made concrete.

## 6. Recommendation

**Proceed with the pilot only after the owner approves this proposal**, and keep
it deliberately small: one site-only experiment, one exact beta version, no
registry item. Treat it as answering two questions — (a) does UI SDK's behavior
actually save work over Base UI + our own code, and (b) can our visual identity
stay intact above it? A "no" on either ends the experiment. Do not generalize
the outcome to other components without a separate decision.

## 7. Open questions

- Should the pilot use UI SDK's Popover or PH-INT's Popover? (Recommendation:
  try PH-INT first, record the focus/dismissal result, fall back only if proven.)
- Is "accent only" a real requirement, or should arbitrary colors be allowed?
- What Filipino-first names, if any, should the preset list expose?
- If promotion is proposed later, does the project accept runtime dependencies
  inside copy-in registry items?
