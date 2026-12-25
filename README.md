# Pilipinas Interface

A Philippines-first design and implementation system for Filipino builders and small teams: shared foundations, accessible React components, patterns and contextual systems, installed with the shadcn CLI and yours to own. It is an independent project — not an official government design system — and experimental work is labelled as such.

```sh
npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json
npx shadcn@latest add @pilipinas/button
```

That is it. The source lands in your repo and stays there. (`{name}` is a literal template the CLI expands per item — paste verbatim. Start from a project already initialized with shadcn.)

## Status

Early and independent. `@pilipinas/*` ships registry items (components + `core` runtime) including a PSGC cascading address input at `@pilipinas/location-selector`. Usage and install instructions live at [pilipinas.harv.computer](https://pilipinas.harv.computer).

## Architecture

- **Foundations** — semantic tokens, type, spacing, motion and accessibility rules (`apps/site/app/globals.css`, documented under `/docs/foundations`).
- **Components** — 46 registry items under `apps/site/components/ui/`, each documented with variants, states and an agent-readable brief.
- **Patterns** — researched compositions for recurring Filipino interface problems (PSGC address, government ID, official receipt) under `/patterns`.
- **Systems** — contextual expressions of the same foundations; OP PH (Office of the President, independent exploration) is the first, under `/systems`.
- **Implementation** — worked flows built only from the registry under `/implementation`; every item is smoke-installed in a fresh project by CI before it ships.
- **Agent context** — [`SKILL.md`](./SKILL.md) teaches coding agents the item map and fixed rules, and is drift-checked against the registry it describes.

Research notes behind the Philippine-context decisions live under `/research`.

## Principles

- Copy-in, never a dependency. Registry/source hybrid; no npm packages unless real use justifies one.
- Filipino builders first; Philippine public-service context is a consumer, not the project's skin.
- Built on an upstream MIT-licensed component system; see [ATTRIBUTION.md](./ATTRIBUTION.md) for the full notice.

## Development

Maintainers, in this repo (consumers only need the acceptance check in `CONTRIBUTING.md`). Requires Node `>=22` and pnpm `10.33.4` (see `package.json`).

```sh
pnpm install
pnpm dev              # docs site at apps/site
pnpm lint             # Oxlint from the repo root
pnpm build            # Turbo build
```

From `apps/site`, the full verification set is:

```sh
npm run check:drift
npx tsc --noEmit
npx oxlint . --config ../../.oxlintrc.json
npx vitest run
npx next build
```

Registry source lives in `apps/site/components`, `lib` and `hooks`. After a
source change, run `node scripts/build-registry.mjs` from `apps/site` (never
hand-edit `public/r/*.json`) and smoke-install the changed item into a fresh
project. CI now runs the production build and smoke-installs every registry
item; see `CONTRIBUTING.md` for the admission rule.

## Working files

- [SKILL.md](./SKILL.md); the same instinct as this README, packaged for agents: registry install commands, the item map, the fixed rules, and how to verify a component actually ships.
- [CONTRIBUTING.md](./CONTRIBUTING.md); the one-sentence admission rule and the smoke-install acceptance check.

## License

[MIT](./LICENSE) (see [ATTRIBUTION.md](./ATTRIBUTION.md) for upstream terms).
