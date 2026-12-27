# Pilipinas Interface — Initial Public Release Notes (DRAFT)

> Draft for maintainer review. Do not publish, tag, or announce from this
> file without maintainer approval. No version number is claimed: the
> project describes itself as early/experimental, and the registry contract
> should be tagged only when the maintainer is ready to promise stability.

## What this is

Pilipinas Interface is a Philippines-first design and implementation system
for Filipino builders and small teams shipping React products. It is not a
component library you depend on: components are installed with the shadcn
CLI into your own codebase, where the source stays yours to modify.

```sh
npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json
npx shadcn@latest add @pilipinas/button
```

## What's included

- **Foundations** — semantic tokens, type, spacing, motion, and
  accessibility rules documented under `/docs/foundations`.
- **Components** — 46 registry items (verified by the drift guard,
  2026-12-27), each with a docs page, variants/states, and an
  agent-readable brief. Includes a PSGC cascading address input
  (`@pilipinas/location-selector`).
- **Patterns** — researched compositions for recurring Philippine-context
  interface problems: PSGC address, government ID input, bilingual field
  labels, official receipt, multi-step service flows.
- **Systems** — contextual interface studies built from the same
  foundations. OP PH (Office of the President) is an independent,
  clearly-labelled exploration — not an official government system.
- **Implementation** — worked flows composed only from registry items.
- **Agent resources** — `SKILL.md`, `DESIGN.md`, `SKILLS.md`, and per-page
  component guidance so coding agents implement against the same rules
  humans do.

Every registry item is smoke-installed into a fresh project in CI before
it ships.

## Principles

- Copy-in, never a dependency. No npm packages unless real use justifies one.
- Filipino builders first; Philippine public-service context is a consumer
  of the system, not its skin.
- Claims are measured or labelled. Experimental work says so.

## Licensing

Project source: MIT (see `LICENSE`). Built on the MIT-licensed Fluid
Functionalism system; full credits in `ATTRIBUTION.md`. Fonts bundled with
the docs site carry their own licenses (SIL OFL families; Timeless under
the Timeless Free Font License v1.3 — see `ATTRIBUTION.md`). The MIT license
does not extend to the project name or logo.

## Status & known limitations

- Early and independently maintained by one person; expect breaking changes
  between minor versions until a stable release is declared.
- No CLI of our own (installation uses the shadcn CLI), no MCP server
  (under evaluation — see `/docs/resources/mcp`).
- Research notes are internal field notes, not community consensus.
- Older system profiles on `/systems` are honest "coming soon" cards.

## Contributing

See `CONTRIBUTING.md`: the admission rule is one sentence — *why would a
Filipino builder's product need this in their next release?* — plus a
clean-install acceptance check for every component.

Documentation: https://pilipinas.harv.computer
