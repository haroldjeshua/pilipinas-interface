# Pilipinas Interface Skills

Public raw manifest: https://pilipinas.harv.computer/skills.md

This file is the skill manifest for Pilipinas Interface. It tells an agent which
skills exist, when to activate them, and where the source instructions live.

Skills are task-oriented workflows. They do not replace `DESIGN.md`,
`AGENTS.md`, the registry, or component documentation.

## How to use this manifest

1. Read `AGENTS.md` for project operating rules.
2. Read `DESIGN.md` before implementing or reviewing UI.
3. Pick the smallest skill that matches the task.
4. Load the skill's `SKILL.md` before doing the work.
5. If no official skill matches, use the canonical docs and registry rather than
   inventing a workflow.

In this repository, official skill sources live under `skills/` and the root
`SKILL.md`. In a consumer project, copy the needed skill files into the agent
skill location your tool supports (for example a project `skills/` directory or
an agent-specific skills folder) and keep the manifest with them.

## Official skills

| Skill | Status | Activation | Load when | Depends on | Source |
|---|---|---|---|---|---|
| Pilipinas Interface Integration | Official, shipped | Mandatory for Pilipinas Interface work | Installing, selecting, composing, or verifying `@pilipinas/*` registry items; adopting the system in a project | `AGENTS.md`, `DESIGN.md`, registry, component docs | [`SKILL.md`](./SKILL.md) |
| Design Review | Official | Conditional | Reviewing UI for hierarchy, consistency, accessibility, states, content, and design integrity before calling work done | `DESIGN.md`, component guidance, foundations docs | [`skills/design-review/SKILL.md`](./skills/design-review/SKILL.md) |
| Documentation Authoring | Official | Conditional | Writing or updating docs, patterns, research notes, or component guidance in this system | `AGENTS.md`, `DESIGN.md`, `docs-nav.ts`, registry/docs conventions | [`skills/documentation-authoring/SKILL.md`](./skills/documentation-authoring/SKILL.md) |

## External / maintainer working skills

These are useful working resources, not official Pilipinas Interface skills.
They may influence how maintainers work, but Pilipinas Interface does not own,
version, or distribute them unless they are explicitly adopted into this
manifest.

| Skill | Category | Use | Status |
|---|---|---|---|
| `unslop` | Writing review | Remove AI-writing tells from copy | External, maintainer working resource |
| `slop-audit` | Design review | Audit generated-looking UI/code tells | External, maintainer working resource |
| `design-against-the-average` | Design critique | Challenge generic/default design decisions | External, maintainer working resource |
| `better-ui` | Interface craft | Polish UI details and micro-interactions | External, maintainer working resource |
| `better-typography` | Interface craft | Improve type choices and text styling | External, maintainer working resource |
| `layout-composition` | Interface craft | Improve layout, spacing and hierarchy | External, maintainer working resource |
| `surface-consistency` | Interface craft | Audit radii and surface treatment consistency | External, maintainer working resource |
| `animation-polish` | Motion | Refine motion quality and timing | External, maintainer working resource |
| `stageshow` | Illustration | Build product-demo style visuals | External, maintainer working resource |
| `anatomy` | Illustration | Build technical explanatory figures | External, maintainer working resource |

## Adding an official skill

A skill becomes official only when it has:

- a real `SKILL.md` with clear activation and workflow;
- an entry in this manifest;
- an accurate description on the Skills page;
- source-of-truth references (no duplicated inventories);
- validation that its references resolve.

Do not add a skill for a concern that is already covered by `DESIGN.md`,
`AGENTS.md`, component docs, or an existing skill.
