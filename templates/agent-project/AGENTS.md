# AGENTS.md

## Project context

- **Project:** TODO: project name
- **What it is:** TODO: one sentence on the product and audience
- **Stack:** TODO: framework, styling, package manager, test tools
- **Design system:** Pilipinas Interface (`@pilipinas/*` registry items, copy-in source)

## Pilipinas Interface sources

Read these before implementing or changing UI:

- `DESIGN.md` (this project's design authority)
- `SKILLS.md` (skill activation map)
- Public design context (raw Markdown): https://pilipinas.harv.computer/design.md
- Public skills manifest (raw Markdown): https://pilipinas.harv.computer/skills.md
- Pilipinas Interface docs: https://pilipinas.harv.computer
- Registry: https://pilipinas.harv.computer/docs/registry
- Canonical skill (integration): `SKILL.md` from the Pilipinas Interface repo

## Required context loading

1. Read this file and `DESIGN.md`.
2. Read `SKILLS.md` and load the skill(s) that match the task.
3. Inspect existing project code, components, tokens, and naming before editing.
4. Search for an existing Pilipinas Interface component/pattern before creating UI.

## Implementation principles

- Prefer existing Pilipinas Interface registry items over custom equivalents.
- Use semantic design tokens (`--background`, `--foreground`, `--surface-*`,
  `--fs-*`, status roles) instead of raw values.
- Keep component layout in consumer code; keep visual identity in component
  variants/props.
- Preserve project architecture and naming conventions.
- Keep UI accessible: labels, focus, keyboard behavior, contrast, responsive
  layout, reduced motion.
- Do not invent Philippine data (IDs, PSGC codes, agency names, dates, rates).
- Record intentional exceptions in TODO: location (e.g. docs/decisions.md).

## Execution workflow

1. **Understand.** Inspect the task, affected screens, and existing code.
2. **Map.** Identify relevant Pilipinas Interface components, foundations, and
   patterns.
3. **Load skills.** Use the skills named in `SKILLS.md` for the task.
4. **Plan.** State the smallest change that solves the problem.
5. **Implement.** Reuse/install/compose first; create custom code only when needed.
6. **Verify.** Run typecheck/build/tests and manually check key states.
7. **Report.** Summarize changes, verification, assumptions, and unresolved issues.

## Project-specific rules

TODO: Add rules that are unique to this product.
- TODO: voice/content rules
- TODO: route/data/domain constraints
- TODO: visual identity decisions allowed on top of Pilipinas Interface
- TODO: verification commands (`npm run typecheck`, `npm run build`, etc.)
