# SKILLS.md

Use this file to decide which skills an agent should load for a task.

## Available skills

| Skill | Status | When to load | Source |
|---|---|---|---|
| Pilipinas Interface Integration | Official (Pilipinas Interface) | Any task that installs, selects, composes, or verifies `@pilipinas/*` components | Copy `SKILL.md` from the Pilipinas Interface repo |
| Design Review | Official (Pilipinas Interface) | Before finalizing UI, or when reviewing visual/interaction quality | Copy `skills/design-review/SKILL.md` from the Pilipinas Interface repo |
| Documentation Authoring | Official (Pilipinas Interface) | When writing or updating project docs/design-system notes | Copy `skills/documentation-authoring/SKILL.md` from the Pilipinas Interface repo |

## Public context

- Skills manifest (raw Markdown): https://pilipinas.harv.computer/skills.md
- Skills page (human-readable): https://pilipinas.harv.computer/docs/resources/skills
- Design context (raw Markdown): https://pilipinas.harv.computer/design.md

## Project rule

- Load **Pilipinas Interface Integration** for any Pilipinas Interface UI implementation task.
- Load **Design Review** before marking UI work done.
- Load additional skills only when they are relevant.

## Notes

TODO: Add the skill-loading method used by your agent/tooling.
Example: "Place skill folders under `.agents/skills/` and instruct the agent to read the matching `SKILL.md` before work."
