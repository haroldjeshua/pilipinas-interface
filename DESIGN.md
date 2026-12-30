# Pilipinas Interface Design Authority

Public raw context: https://pilipinas.harv.computer/design.md

This document is the agent-readable design authority for Pilipinas Interface. It
translates the project's design philosophy and foundations into decisions an
agent can apply. Human-readable explanations, component demos and canonical
values live in the documentation and source files linked below; this file points
to them instead of copying them.

## 1. Design identity

Pilipinas Interface is a Philippines-first, globally extensible design and
implementation system for Filipino builders and small teams. It provides shared
foundations, accessible React components, researched patterns and contextual
systems that can be installed, read and owned.

Character: practical, refined, modern, familiar, and considered. The system
should feel useful before it feels expressive. It should respect Filipino
digital contexts (public-service flows, bilingual labels, mixed devices,
variable connectivity, shared devices, outdoor readability) without turning
every product into a government-looking surface.

Audience: independent developers, small teams, and builder agents working on
Filipino-facing products, including but not limited to civic and public-service
software.

Read first: `README.md`, `docs/introduction/*` (rendered under
`/docs/introduction/*`), and `ATTRIBUTION.md`.

## 2. Design priorities

When decisions conflict, resolve them in this order:

1. **User need and task clarity.** The reader must understand what to do next.
2. **Functional correctness.** States, data, validation and recovery work.
3. **Accessibility and inclusive interaction.** Keyboard, focus, semantics,
   contrast, targets, reduced motion and clear language.
4. **Design-system consistency.** Reuse existing tokens, components and rules.
5. **Visual hierarchy and composition.** Spacing, alignment and grouping make
   the interface legible.
6. **Interaction quality and feedback.** Motion and feedback support meaning.
7. **Performance and implementation quality.** Ship what installs, builds and
   runs cleanly.

Practicality and refinement will argue. Record the reason for a tradeoff in the
relevant doc, backlog or PR rather than inventing a silent exception.

## 3. Foundations

Use semantic roles and documented foundations. Do not duplicate raw values when
a token or scale exists.

- **Colors and surfaces.** `apps/site/app/globals.css` is the canonical source.
  Use semantic roles (`--background`, `--foreground`, `--muted-foreground`,
  `--border`, `--surface-*`, status roles, accent pairs). `--ph-*` ramps are
  reference values; map them into roles, do not build components on the ramp.
  Docs: `/docs/foundations/colors`.
- **Typography.** Use the type ladder (`--fs-*`) and documented roles. Body is
  readable first; headings create scan structure; mono is for codes and IDs.
  Docs: `/docs/foundations/typography`.
- **Spacing and layout.** Use the spacing scale and layout rules; keep rhythm
  consistent and responsive. Docs: `/docs/foundations/spacing`,
  `/docs/foundations/layout`.
- **Radius and shadows.** Use system radius/elevation tokens and existing
  component contracts. Docs: `/docs/foundations/radius`,
  `/docs/foundations/shadows`.
- **Icons.** One icon set behind slots (`icon-context` / Keyline defaults). Do
  not add a second icon library in registry items. Docs:
  `/docs/foundations/icons`.
- **Motion.** Motion supports feedback and orientation. Honor reduced motion;
  do not add decorative animation. Docs: `/docs/foundations/motion`.
- **States and feedback.** Make loading, empty, error, success, disabled and
  focus states explicit. Docs: `/docs/foundations/states`.
- **Accessibility.** WCAG-aligned floors, visible focus, semantic structure,
  text labels for status, and touch/mouse-appropriate targets. Docs:
  `/docs/foundations/accessibility`, `content/research/02-color-contrast-outdoor.mdx`.

## 4. Component usage

Registry-first implementation is the default.

1. Search the inventory before creating UI: `apps/site/components/ui/`,
   `apps/site/lib/component-catalog.ts`, `apps/site/lib/component-guidance.ts`,
   and `/docs/components`.
2. Install or compose existing registry items. Do not rebuild an equivalent
   button, field, dialog, table, picker, stepper or pattern.
3. Use supported props and variants. Check the component source and docs before
   styling around it.
4. Respect component contracts: layout (`className`, width, margin, placement)
   belongs to the consumer; visual identity (color, radius, padding, internal
   structure) belongs to the component unless a documented variant/prop exists.
5. Extend by composition first (wrappers, slots, adjacent layout). Create a new
   component only when a real repeated gap exists and the admission rule in
   `CONTRIBUTING.md` is satisfied.

## 5. Composition and layout

- Start with content and task order, not with a card grid.
- Give every screen one clear primary action per region.
- Use spacing to show grouping; avoid borders and boxes as the default separator.
- Keep forms linear and forgiving. Group related fields; explain requirements
  before validation fails.
- Prefer dense-but-readable admin layouts over marketing whitespace; prefer
  touch-safe spacing for public/mobile flows.
- Make responsive behavior intentional: reflow, collapse, or switch composition
  at breakpoints rather than shrinking controls below usable sizes.
- Do not prescribe one universal layout. A barangay intake form, a ledger, and
  a documentation page have different density needs.

## 6. Typography and content

- Use the documented type ladder and semantic text roles.
- Keep headings short and structural. Do not skip levels for visual effect.
- Write labels and help text in plain language. For Filipino-facing flows,
  prefer Filipino-first labels when the context calls for it and keep language
  switching intentional (see `content/patterns/forms/bilingual-field-labels.mdx`).
- Show format hints before errors (IDs, dates, phone numbers, reference codes).
- Use `tabular-nums` for codes, amounts and columns that compare.
- Avoid placeholder-only instructions, vague button labels, and decorative copy.

## 7. Interaction and behavior

- Preserve native semantics first: real `button`, `input`, `a`, `label`.
- Every interactive element must have a visible focus state and keyboard path.
- Do not use color alone to communicate state; pair it with text/iconography.
- Provide feedback for submit, loading, success, failure and empty results.
- Motion should clarify cause/effect or state change. Keep durations/easing
  consistent with `apps/site/lib/springs.ts` and motion docs.
- Respect reduced motion. Do not make reduced motion mean broken or hidden
  information.
- For Philippine public-service patterns, preserve trust and recovery: clear
  next steps, reference numbers, save/resume where appropriate, and no invented
  data.

## 8. Accessibility

Minimum expectations for shipped UI work:

- Text contrast meets WCAG 2.2 floors (normal text 4.5:1, large text 3:1,
  UI/focus parts 3:1) against the surface it appears on.
- Focus is visible and not removed without replacement.
- Touch targets are at least 24px minimum; use 36px/44px steps for touch-first
  layouts as documented.
- Forms expose labels, descriptions and errors through proper associations.
- Icon-only controls have accessible names.
- Status is announced by text/semantics, not color alone.
- Keyboard order follows visual order; composite widgets implement the expected
  arrow-key/dialog/menu behavior.
- Motion respects `prefers-reduced-motion`.

Use component docs for widget-specific keyboard contracts and the
Accessibility foundation for system-wide rules.

## 9. Design integrity and anti-patterns

The goal is not to force minimalism. The goal is to avoid generic,
context-blind defaults.

Avoid:
- Inventing a component that already exists in the registry.
- Raw hex/rgb/hsl values, arbitrary spacing/type values, or ad-hoc radii when
  a token/scale exists.
- Re-styling component internals with utility classes instead of using variants.
- Generic AI-dashboard composition: gratuitous cards, nested boxes, decorative
  gradients, noisy badges, or fake charts/stats.
- Color-only status, placeholder labels, disabled controls without explanation,
  or motion that blocks reading.
- Invented Philippine data (PSGC codes, IDs, agency names, rates, dates) when a
  value is unknown; use verified data or explicit placeholders.
- Claims that outrun reality (accessibility, performance, coverage, "official"
  status) without evidence.

## 10. Quality review

Before declaring UI work complete, verify:

- **Reuse:** existing components/tokens were used where appropriate.
- **Hierarchy:** the primary task, action and status are obvious.
- **Consistency:** typography, spacing, radius, color and component variants
  follow the system.
- **States:** default, hover, focus, active, disabled, loading, empty, error
  and success are handled where relevant.
- **Responsiveness:** layout works at narrow and wide sizes without clipping or
  hidden actions.
- **Accessibility:** semantics, labels, contrast, keyboard/focus and reduced
  motion are intact.
- **Content:** copy is clear, specific, and free of invented facts.
- **Integrity:** no dead links, fake claims, or undocumented exceptions.

For code changes in this repo, also follow the verification commands in
`AGENTS.md` and `CONTRIBUTING.md`. For consumer projects, run the project's own
typecheck/build/tests and smoke-test any changed Pilipinas Interface install.
