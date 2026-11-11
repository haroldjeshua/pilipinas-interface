# COMPONENT-CONVENTIONS.md — Component Architecture

**Status:** Specification (Phase 04). Binding for all PH-INT components.
Implements DESIGN-SYSTEM.md §Component Hierarchy. Distribution per D-010.

## 1. Boundaries

| Layer                        | Responsibility                            | Examples                                    |
| ---------------------------- | ----------------------------------------- | ------------------------------------------- |
| Ecosystem primitives         | Unstyled/headless interaction + a11y      | Base UI, Radix, shadcn/ui — **not rebuilt** |
| PH-INT contextual components | PH-context interface problems             | AddressField, AlertBanner (when justified)  |
| Patterns                     | Documented solutions composing components | multi-step service flow                     |
| Site demos                   | Live specimens in docs                    | `apps/site/components/*`                    |

PH-INT does not ship `Button`, `Input`, `Dialog` etc. as value; those are
the consumer's choice. PH-INT components exist when a Filipino-context
interface problem has no adequate existing answer.

## 2. Anatomy and File Placement

```text
apps/site/components/            ← live demo + MDX-registered components
apps/site/components/patterns/   ← pattern demo components (copy-and-adapt quality)
apps/site/components/ui/         ← local UI primitives (Button only today)
packages/themes/                 ← tokens + provider ONLY (no components in the package)
```

A component earns `packages/*` promotion only through D-010 maturity
(stable contract + verified usage). None qualify today — deliberately.

File layout per component: `ComponentName.tsx` + `ComponentName.test.tsx`
colocated in the owning folder (or `patterns/__tests__/` for pattern demos,
matching existing layout).

## 3. API Design

- Explicit props; `interface ComponentNameProps` exported.
- Composition over configuration; `children` where children make sense.
- Controlled and uncontrolled forms supported identically; state ownership documented.
- Variants (`variant`) and sizes (`size`) are string enums with defaults —
  no boolean proliferation (`isLarge`) or raw class strings in public API.
- Events: `on<Action>` (`onChange`, `onSubmit`); never `handle<Action>`.
- No `any`; union types over `string`; `ref` forwarded where focus semantics
  exist (inputs, buttons, overlays).
- Defaults are the most common case; everything else is explicit.

## 4. Styling Contract

- Tokens only: `var(--ph-*)` or Tailwind utilities bound via `theme.css`.
  No raw hex/oklch/font values; no `color: #...` in components.
- Class composition via `cn()` (`apps/site/lib/utils.ts`); variants via
  `class-variance-authority` when there are ≥2 axes; otherwise plain conditionals.
- No `!important`; no stylesheets per component (CSS only via tokens module).
- Interactive states are mandatory: `hover`, `focus-visible`, `active`,
  `disabled` (TOKEN-SPEC / MOTION-SPEC).
- Dark mode: components must not branch on mode; tokens carry both modes.

## 5. Accessibility Contract

Semantic HTML first; explicit roles only for gaps. Every component defines:
accessible name strategy, keyboard model, focus behavior, `aria-*` usage,
and reduced-motion behavior (ACCESSIBILITY-SPEC.md). Bilingual fragments
carry `lang`; status never color-only.

## 6. Testing Contract

- Behavior tests (Testing Library + jsdom): renders, variants, interaction,
  state transitions, keyboard flow.
- A11y tests: label association, `aria-describedby` wiring, `aria-invalid`,
  error visibility — pattern set by `bilingual-field-labels-demo.test.tsx`
  (8 tests; the standard to match).
- Token integrity lives in `packages/themes/src/__tests__/tokens.test.ts`.
- No component merges with failing tests; edge cases (empty, long,
  code-switched) are tested, not just the happy path.

## 7. Documentation Contract

Every component/pattern ships: problem statement, audience, when/when-not,
anatomy, token usage, accessibility notes, responsive behavior, maturity
status (`draft`/`validated`/`stable`), limitations. MDX embedding or
reference code — never prose-only.

## 8. Definition of Done (component)

✓ Purpose documented ✓ API typed ✓ semantic HTML/ARIA ✓ tokens only
✓ states complete ✓ keyboard ✓ responsive ✓ examples ✓ tests ✓ maturity honest
"Visually complete" is not done. "Tested in the rendered docs page" is closer —
Phase 05 makes that systematic.
