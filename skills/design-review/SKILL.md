---
name: pilipinas-interface-design-review
description: Review a Pilipinas Interface implementation for hierarchy, token use, component reuse, accessibility, states, and design integrity. Use when asked to review UI, audit a screen, check a PR for design consistency, or before declaring interface work complete.
metadata:
  status: official
  category: design-review
  depends-on: DESIGN.md, component-guidance, foundations
---

# Pilipinas Interface Design Review

Use this skill to review UI built with Pilipinas Interface. The goal is to find
concrete design and implementation issues, not to restyle by taste.

## When to use

- Before declaring UI work complete.
- When reviewing a screen, flow, component composition, or PR.
- When a generated interface "feels off" or looks inconsistent with the system.

## Required context

Read before reviewing:

- `DESIGN.md` (design priorities and anti-patterns).
- The relevant component docs/guidance for components used (`apps/site/lib/component-guidance.ts` or `/docs/components/*`).
- The relevant foundation docs when the issue involves color, type, spacing, motion, or accessibility.

## Workflow

1. **Identify the task.** What is the user trying to do on this screen? Name the
   primary action, primary content, and failure/recovery path.
2. **Inventory the system use.** List which `@pilipinas/*` components, tokens,
   and patterns are used. Note any custom UI that duplicates a registry item.
3. **Check hierarchy and composition.** Confirm the layout makes the task
   obvious: one primary action per region, clear grouping, readable density,
   intentional responsive behavior.
4. **Check visual consistency.** Look for raw values where tokens exist,
   variant misuse, restyled component internals, inconsistent radius/spacing,
   and color used outside semantic roles.
5. **Check states and interaction.** Verify default, hover, focus-visible,
   active, disabled, loading, empty, error, and success states where relevant.
   Confirm keyboard behavior for composite widgets.
6. **Check accessibility.** Confirm labels/descriptions/errors are wired,
   icon-only controls are named, status is not color-only, contrast is adequate
   on the actual surface, targets are usable, and reduced motion is respected.
7. **Check content and integrity.** Flag vague labels, placeholder-only
   instructions, invented Philippine data, fake claims, and dead-end flows.
8. **Report findings.** Order by severity. For each finding include: location,
   problem, why it matters, and the smallest fix aligned with the system.

## Output format

- **Findings first.** Severity (`high`, `medium`, `low`), file/component,
  evidence, fix.
- **Open questions.** Only when a decision needs product/context input.
- **What passed.** Brief note of checks that were clean.

## Constraints

- Do not invent new components during review unless the gap is real and
  recorded.
- Do not recommend decorative redesign when a token/component fix solves it.
- Do not claim accessibility or contrast passes without evidence.
- Prefer fixes that reuse existing registry items and documented patterns.