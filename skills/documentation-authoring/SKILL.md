---
name: pilipinas-interface-documentation-authoring
description: Write or update Pilipinas Interface documentation, patterns, or research notes using the project's existing structure and source-of-truth rules. Use when creating/editing docs pages, pattern notes, research notes, or component guidance.
metadata:
  status: official
  category: documentation
  depends-on: AGENTS.md, DESIGN.md, docs-nav.ts, registry
---

# Pilipinas Interface Documentation Authoring

Use this skill when writing documentation for Pilipinas Interface. Documentation
must describe what exists, point to canonical sources, and help a builder make a
correct decision.

## When to use

- Adding or editing a docs page under `apps/site/app/docs/`.
- Updating component guidance, catalog copy, or pattern/research content.
- Writing adoption instructions for agent skills or registry usage.

## Required context

Read before writing:

- `AGENTS.md` and `CONTRIBUTING.md`.
- `apps/site/lib/docs-nav.ts` for docs IA.
- The relevant source file(s): component source, `component-catalog.ts`,
  `component-guidance.ts`, `globals.css`, or registry script.
- A nearby existing doc page for tone and structure.

## Workflow

1. **Confirm the source of truth.** Identify where the fact lives (code, token,
   registry, script, research note). Link or reference it; do not fork values.
2. **Choose the right doc type.**
   - Foundation: explains a system decision and points to canonical tokens/rules.
   - Component: shows what it is for, how to install/use it, states, and constraints.
   - Pattern: explains a recurring Philippine-context composition.
   - Research: records evidence, sources, and implications.
   - Resource: explains workflow/tooling/status honestly.
3. **Place it correctly.** Add the page under the right route and register it in
   `apps/site/lib/docs-nav.ts` when it is part of docs navigation.
4. **Write for use.** Lead with the job and constraint. Include install/usage
   examples only when they match the real API. State limits and non-goals.
5. **Keep claims honest.** Mark work as in progress, planned, or shipped based
   on evidence. Do not advertise unpublished distribution or untested behavior.
6. **Verify.** Check links, names, install commands, and registry references.
   Run the repo verification commands when code/docs infrastructure changed.

## Style constraints

- Clear, direct, neutral tone. No marketing filler.
- Prefer concrete examples over abstract claims.
- Use Filipino-context examples where relevant, but do not invent data.
- Keep accessibility and verification notes where they affect usage.
- Do not duplicate token tables or component inventories that are generated or
  maintained elsewhere.

## Done when

- The page is in the correct location and nav (if applicable).
- Names/commands/routes match the real implementation.
- The doc says what is shipped, partial, or planned.
- Verification passes for the touched area.