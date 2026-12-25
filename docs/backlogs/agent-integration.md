# Agent integration architecture

Status: first implementation landed (2026-12-25). File-based, no marketplace/MCP distribution claimed.

## What landed

- `DESIGN.md` — agent-readable design authority grounded in existing foundations/docs.
- `SKILLS.md` — skill manifest (official vs external working resources).
- `AGENTS.md` — updated to point at `DESIGN.md` and `SKILLS.md`.
- Official task skills: `skills/design-review/SKILL.md`, `skills/documentation-authoring/SKILL.md` (root `SKILL.md` remains the canonical integration skill).
- Consumer adoption templates: `templates/agent-project/` (+ OP-PH example adaptation).
- Skills page redesigned (`apps/site/app/docs/resources/skills/page.tsx`) with metadata-driven catalog (`apps/site/lib/skills.ts`).
- Drift check extended to validate required agent docs, skill manifest references, skill frontmatter, and skills-page metadata references.

## Source-of-truth rules

- Registry + component source/catalog/guidance own component contracts and inventories.
- `globals.css` owns tokens/values. DESIGN.md references, does not duplicate.
- `SKILL.md` owns integration install/item-map workflow; it must stay drift-checked against registry.
- `SKILLS.md` owns the official-skill index; official skill files must carry frontmatter and be referenced by the manifest.
- Consumer templates are examples; project-specific identity/rules belong in the adopting project.

## Known limitations / next steps

- No automated skill installer/marketplace; adoption is copy/file-based.
- OP-PH validation is a template example in-repo, not a live test against the real OP-PH repo.
- Skill metadata exists in both `SKILLS.md` and `apps/site/lib/skills.ts` (page needs structured data). Drift check guards key references; a generated manifest would reduce duplication further.
- Only three official skills are published; add more only when a repeated workflow is proven.
- Consider adding a small script to smoke-test template instructions in a clean consumer project.