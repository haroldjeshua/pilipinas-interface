# Pilipinas Interface Architecture

## Purpose

This document answers: how is the system organized, and where does each kind
of work belong?

## System Shape

Pilipinas Interface is a pnpm and Turborepo monorepo with two active
workspaces:

- `apps/site` publishes documentation, research, experiments, live examples,
  and copy-and-adapt patterns.
- `packages/themes` builds the installable `@pilipinas/themes` foundation.

The dependency direction is:

```text
Research -> Tokens -> Patterns -> Adoption evidence -> Stable packages/templates
```

The site may consume packages. Packages must not depend on the site.

## Source-of-Truth Boundaries

- Project identity and scope: `.agents/docs/PROJECT.md`
- Decision principles: `.agents/docs/PHILOSOPHY.md`
- Current phase and sequencing: `.agents/docs/PHASES.md`
- Technical and content boundaries: `.agents/docs/ARCHITECTURE.md`
- Significant decisions: `.agents/docs/DECISIONS.md`
- Agent operating rules: `AGENTS.md`
- Public site content: `apps/site/content/`
- Installable theme source: `packages/themes/src/`

The root `content/` directory is legacy Phase 1-2 material. It is not the
authoritative content source and must not receive new content. Consolidating
or removing it requires a separate, reviewed migration so links and history
are preserved.

Documents in `.agents/docs/` provide ecosystem vision and positioning context.
They inform the core documents but do not override them.

## Content Architecture

`apps/site/content/` contains four public content families:

- `docs/`: product documentation, foundations, patterns, and reference guides
- `research/`: evidence and constraints behind design decisions
- `experiments/`: exploratory work with no pattern commitment
- `contributing/`: contribution paths and review expectations

Patterns are documented implementations, not exported generic primitives.
Their reference code should be usable independently of the documentation site.

## Package Boundary

Create or expand an installable package only when real use demonstrates that a
versioned dependency is more useful than copy-and-adapt code. Package exports
are public contracts and must be tested from a packed artifact in a clean
consumer before release.

`@pilipinas/themes` currently owns primitive and semantic tokens. No separate
tokens or typography package is planned without adoption evidence that the
existing boundary is insufficient.

## Runtime Boundary

The project publishes foundations and static knowledge. It does not operate
live civic services, own production data feeds, or require a backend to remain
useful. Reference applications demonstrate composition but do not become
maintained public services.

## Verification

Repository changes should preserve these checks:

```bash
pnpm run format:check
pnpm run lint
pnpm exec tsc --noEmit -C apps/site
pnpm exec tsc --noEmit -C packages/themes
pnpm run test
pnpm run test:package
pnpm run build
```
