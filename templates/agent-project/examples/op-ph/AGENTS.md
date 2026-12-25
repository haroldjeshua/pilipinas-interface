# AGENTS.md (OP-PH example)

## Project context

- **Project:** OP-PH Design Studio (example adoption)
- **What it is:** An experimental design studio for Philippine public-service interface explorations.
- **Stack:** TODO: confirm actual OP-PH stack before use.
- **Design system:** Pilipinas Interface (`@pilipinas/*`) as foundation; OP-PH keeps its own identity.

## Pilipinas Interface sources

- Read `DESIGN.md` in this project (OP-PH-specific authority layered on Pilipinas Interface).
- Read `SKILLS.md` and load the Integration skill before UI work.
- Use Pilipinas Interface docs/registry for component contracts and tokens.

## Required context loading

1. Read this file, `PROJECT.md`, and `DESIGN.md`.
2. Load the Pilipinas Interface Integration skill.
3. Inspect existing OP-PH components/tokens before adding new UI.
4. Reuse Pilipinas Interface registry items where they fit.

## Implementation principles

- OP-PH identity decisions live here; Pilipinas Interface system rules remain shared.
- Do not copy Pilipinas Interface docs-site styling by default.
- Prefer existing `@pilipinas/*` components and semantic tokens.
- Do not invent Philippine data, agency seals, or official claims.
- Record OP-PH-specific exceptions in `PROJECT.md`.

## Execution workflow

1. Understand the OP-PH task and user flow.
2. Map to Pilipinas Interface components/foundations/patterns.
3. Load relevant skills.
4. Implement the smallest coherent change.
5. Review with Design Review skill.
6. Verify typecheck/build/tests and key states.