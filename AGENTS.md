# Agent guidance

Pilipinas Interface is a copy-in design system for Filipino builders. The files
below are authoritative; link to them rather than copying their rules into new
places.

## Authoritative sources

- Design authority: `DESIGN.md`. Use it for UI decisions; it points to
  canonical foundations instead of duplicating values.
- Agent skills: `SKILLS.md` is the manifest. `SKILL.md` is the canonical
  Pilipinas Interface integration skill; task-specific skills live under
  `skills/`.
- Tokens, themes and type: `apps/site/app/globals.css`. Semantic roles, the
  surface scale, the type ladder, dark mode and system themes all live there.
  The rendered guide is `/docs/foundations/colors`.
- Preferences: `apps/site/lib/preferences.ts`.
- Components: `apps/site/components/ui/`. Usage rules are in
  `apps/site/lib/component-guidance.ts`; copyable snippets and install commands
  are in `apps/site/lib/component-catalog.ts`.
- Documentation structure: `apps/site/lib/docs-nav.ts`. The sidebar, pager,
  overview and page titles all read from it.
- Patterns and research: `content/patterns/` and `content/research/`.
- Registry and acceptance: `apps/site/scripts/build-registry.mjs`,
  `apps/site/scripts/check-drift.mjs` and
  `apps/site/scripts/smoke-install.mjs`. See `SKILL.md` for the item map and
  `CONTRIBUTING.md` for the admission rule.

## Rules

1. Search the inventory before creating a component. If one exists, install or
   compose it instead of writing an equivalent. For UI work, read `DESIGN.md`
   and the relevant entry in `SKILLS.md` before implementing.
2. Prefer semantic tokens (`--background`, `--foreground`, `--surface-*`,
   `--fs-*`) over raw values. `--ph-*` national scales are reference-only.
3. Use existing variants and supported props. Do not rebuild a component's
   design through classes.
4. Respect component contracts: layout (`w-full`, `mt-4`, `shrink-0`) is the
   consumer's; visual identity (color, radius, padding) belongs to the component.
5. Avoid arbitrary Tailwind values when a system token or scale exists.
6. Do not add a token, variant or registry item without the one-sentence
   justification in `CONTRIBUTING.md`.
7. Preserve semantics, keyboard behavior and focus management. Touch
   accessibility only with a test to back the change.
8. After changes, regenerate the registry when source changed, then from
   `apps/site` run `npm run check:drift`, `npx tsc --noEmit`,
   `npx oxlint . --config ../../.oxlintrc.json`, `npx vitest run` and `npx next build`.
   Smoke-install any changed registry item. Design-rule lint warnings are
   advisory: fix the real ones, never disable a rule to silence a warning, and
   record exceptions and known findings in `docs/backlogs/lint-pilot.md`.
9. Fix violations at the source. Never disable a rule or add an unexplained
   exception; record intentional exceptions in the relevant doc or backlog file.
10. Never hand-edit `apps/site/public/r/*.json`. Regenerate them, and record
    architectural changes under `docs/backlogs/`.
