# DESIGN.md

## Design authority

This project uses Pilipinas Interface as its design-system foundation.

- Pilipinas Interface docs: https://pilipinas.harv.computer
- Public design context (raw Markdown): https://pilipinas.harv.computer/design.md
- Foundations: https://pilipinas.harv.computer/docs
- Components: https://pilipinas.harv.computer/docs/components
- Patterns: https://pilipinas.harv.computer/patterns

This file adds project-specific decisions. It does not replace Pilipinas
Interface foundations or component contracts.

## 1. Project identity

- **Product:** TODO: product name
- **Audience:** TODO: who uses it
- **Context:** TODO: where/when it is used (office, mobile, field, public service, internal tool)
- **Brand character:** TODO: 3-5 words (e.g. calm, official, practical)

## 2. Design priorities

1. User need and task clarity
2. Functional correctness
3. Accessibility and inclusive interaction
4. Pilipinas Interface consistency
5. Visual hierarchy and composition
6. Interaction quality and feedback
7. Performance and implementation quality

## 3. Foundations (Pilipinas Interface)

Use Pilipinas Interface semantic tokens and foundations:

- Colors/surfaces: use `--background`, `--foreground`, `--surface-*`,
  `--border`, status roles, accent roles. Do not use raw hex values when a role exists.
- Typography: use the `--fs-*` ladder and documented text roles.
- Spacing/layout: use system spacing and layout patterns; keep rhythm consistent.
- Radius/shadows: use existing tokens and component defaults.
- Motion: purposeful only; respect reduced motion.
- Accessibility: visible focus, semantic markup, labels/errors, non-color status,
  usable targets.

Reference: https://pilipinas.harv.computer/docs/foundations/colors

## 4. Component usage

- Search Pilipinas Interface before building custom UI.
- Install components with the shadcn CLI using the `@pilipinas` registry.
- Use documented variants/props. Do not restyle component internals with ad-hoc classes.
- Compose components before creating new ones.
- If a gap is real, document it and follow the project's component decision process.

## 5. Project-specific visual decisions

TODO: Define only the decisions this project needs.
- **Accent usage:** TODO
- **Density:** TODO (compact/default/spacious, where)
- **Content language:** TODO (Filipino, English, bilingual rules)
- **Imagery/illustration:** TODO
- **Data display conventions:** TODO (dates, currency, IDs, reference numbers)

## 6. Content and trust

- Use plain language and specific labels.
- Show format hints before errors.
- Do not invent Philippine data or official claims.
- For high-stakes flows, show what happened, what is needed next, and a reference
  number when available.

## 7. Accessibility and quality bar

Before shipping UI:

- Primary action is clear.
- Existing components/tokens are reused where appropriate.
- Focus, keyboard, labels, errors, and responsive behavior work.
- Contrast and non-color status are acceptable.
- Loading/empty/error/success states are handled.
- Copy is clear and factual.
