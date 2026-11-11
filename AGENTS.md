# Agent Instructions

Pilipinas Interface follows the Harv Project Standard (HPS) for project
alignment and the Harv Design Framework (HDF) for design and delivery.

## Read First

Before substantial work, read in this order:

1. `.agents/docs/PROJECT.md`
2. `.agents/docs/PHILOSOPHY.md`
3. `.agents/docs/PHASES.md`
4. `.agents/docs/ARCHITECTURE.md`
5. `.agents/docs/DECISIONS.md`

Use the remaining `.agents/docs/` files for extended ecosystem context after
reading the core documents.

## Current Focus

The project is in Phase 4: Reduction and Product Clarity. The current HDF loop
is:

```text
Freeze -> Reduce -> Restyle -> Clarify -> Audit
```

Keep the public documentation to Overview, How to use, Themes, and Project.
Research, experiments, and patterns remain non-routed source material until the
core documentation and current package are clear and trustworthy. Do not add a
public route until a mature artifact gives it a clear job. Registry, template,
CLI, reference application, new package, and pattern expansion remain deferred
until `.agents/docs/PHASES.md` is updated through discussion.

## Decision Check

Before proposing or implementing work, confirm:

1. It serves builders rather than becoming an end-user product.
2. It remains useful without live data or a backend.
3. It belongs in this repository rather than a companion project.
4. It belongs in the current phase.
5. Its Philippine-context reason is documented.
6. It is the smallest useful increment.

Escalate uncertainty instead of inventing product or architectural decisions.
Record accepted significant decisions in `.agents/docs/DECISIONS.md`.

## Content and Code Boundaries

- Add public content only under `apps/site/content/`.
- Do not add new material to root `content/`; it is legacy pending migration.
- Treat pattern reference code as copy-and-adapt output, not a generic library.
- Test public package behavior from a packed artifact, not only through
  workspace linking.
- Keep documentation synchronized with implementation and phase status.

## Quality

Apply accessibility from the start. Prefer semantic HTML, keyboard support,
clear content, sufficient contrast, responsive behavior, and low-cost runtime
behavior. Use design critique, accessibility review, and design QA where the
risk warrants them.

Run the relevant repository checks before completing work. Do not modify or
revert unrelated worktree changes.
