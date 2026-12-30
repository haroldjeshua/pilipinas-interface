# Pilipinas Interface agent project template

Use these files to give a builder agent the context it needs when working on a
project that adopts Pilipinas Interface.

## Files

- `AGENTS.md` — project operating instructions for the agent.
- `DESIGN.md` — project design authority: Pilipinas Interface foundations plus
  your product-specific decisions.
- `SKILLS.md` — which skills to load and when.

## How to adopt

1. Copy this folder's files into your project root (or adapt them into your
   existing agent-instruction setup).
2. Fill every `TODO:` marker with your project's real details.
3. Install Pilipinas Interface registry items you need:
   ```sh
   npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json
   npx shadcn@latest add @pilipinas/button
   ```
4. Give the agent portable Pilipinas Interface context:
   - Design context (raw Markdown): `https://pilipinas.harv.computer/design.md`
   - Skills manifest (raw Markdown): `https://pilipinas.harv.computer/skills.md`
   - Human-readable docs: `https://pilipinas.harv.computer/docs`
5. Make sure your agent can load skills from files. Copy the official skills you
   use into your project's skill location:
   - `SKILL.md` (Pilipinas Interface integration) from the Pilipinas Interface repo.
   - Optional: `skills/design-review/SKILL.md`.
   - Optional: `skills/documentation-authoring/SKILL.md` (mainly for docs work).
6. Keep project-specific rules in these files. Keep Pilipinas Interface system
   rules referenced, not duplicated.

## Minimum guardrails

- Use Pilipinas Interface components/tokens before custom UI.
- Run your project's typecheck/build/tests after UI changes.
- Smoke-test installed registry items in a clean project when changing shared component source in this repo.
- If you use Oxlint/shadcn linting, start with warnings and fix real violations at the source (do not disable rules to silence drift).

## Boundaries

- **Shared system rules** come from Pilipinas Interface: tokens, component
  contracts, accessibility baselines, registry usage, and design philosophy.
- **Project rules** belong to you: product identity, voice, domain constraints,
  framework choices, routes, data, and exceptions.

Do not make your product look like the Pilipinas Interface docs site unless that
is an intentional decision. Use the system to make your product coherent and
usable.
