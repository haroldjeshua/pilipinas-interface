<p align="left"><img src="./apps/site/public/favicon.svg" width="88" height="88" alt="Pilipinas Interface logo"></p>

# Pilipinas Interface

A Philippines-first design and implementation system for Filipino builders and small teams. It has shared foundations, accessible React components, researched patterns, and contextual system studies. You install components with the shadcn CLI. The source then lives in your repo and you can change it.

It is an independent project. It is not an official government design system, and experimental work says so on the page.

```sh
npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json
npx shadcn@latest add @pilipinas/button
```

`{name}` is a literal template. Paste it as written and the CLI expands it per item. Start from a project that already has shadcn set up. Full instructions live at [pilipinas.harv.computer](https://pilipinas.harv.computer).

## Who it is for

Independent developers and small product teams building React products, above all Filipino builders. Philippine public-service work is the hardest test case we have, and it shaped the patterns here. It is not the whole audience. A barangay transaction app, a school payments flow, and a small business dashboard all hit the same problems: a Philippine address, a valid government ID, a receipt someone can trust.

Components alone do not solve those problems. You also need the tokens underneath them, the pattern that composes them for a local case, and a written record of why the choices were made. This repo keeps all four layers in one place so they stay consistent with each other.

## Status

Early, independent, and maintained by one person. `@pilipinas/*` ships registry items, meaning components plus a shared `core` runtime. One of them is `@pilipinas/location-selector`, a cascading Philippine address input built on PSGC data. Expect changes between releases. Nothing here promises a stable API yet.

## Architecture

**Foundations.** Semantic tokens, type, spacing, motion, and accessibility rules. Source is `apps/site/app/globals.css`. Documentation sits under `/docs/foundations`.

**Components.** 46 registry items under `apps/site/components/ui/`. Each one has a docs page covering variants and states, plus a short brief written for coding agents.

**Patterns.** Compositions for recurring Philippine interface problems: PSGC addresses, government ID input, official receipts. They live under `/patterns` with working demos.

**Systems.** Larger interface studies built from the same foundations. OP PH, an independent exploration of an Office of the President site, is the first. See `/systems`.

**Implementation.** Worked flows built only from registry items, under `/implementation`. CI smoke-installs every registry item into a fresh project before it ships.

**Agent context.** [`SKILL.md`](./SKILL.md) gives coding agents the install commands, the item map, and the fixed rules. A drift check keeps it in sync with what the registry actually ships.

Research notes behind the Philippine-context decisions live under `/research`.

## Principles

Copy-in, never a dependency. We publish source through a registry and a repo, and we add an npm package only when a real use case asks for one.

Filipino builders first. Public-service context is a consumer of this system, not a coat of paint on it.

Built on an upstream MIT-licensed component system. [ATTRIBUTION.md](./ATTRIBUTION.md) has the full notice, including font licenses.

## Development

This section is for people working in this repo. Consumers only need the acceptance check in [`CONTRIBUTING.md`](./CONTRIBUTING.md).

Requires Node `>=22` and pnpm `10.33.4`. Both are pinned in `package.json`.

```sh
pnpm install
pnpm dev              # docs site at apps/site
pnpm lint             # Oxlint from the repo root
pnpm build            # Turbo build
```

From `apps/site`, run the full verification set before opening a pull request:

```sh
npm run check:drift
npx tsc --noEmit
npx oxlint . --config ../../.oxlintrc.json
npx vitest run
npx next build
```

Registry source lives in `apps/site/components`, `lib`, and `hooks`. After you change source, run `node scripts/build-registry.mjs` from `apps/site` to regenerate `public/r/*.json`. Never hand-edit those files. Then smoke-install the changed item into a fresh project. CI repeats the build and the smoke install on every pull request.

## Contributing

Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) first. It states the admission rule in one sentence. Every component, pattern, or expression you propose has to answer it: why would a Filipino builder's product need this in their next release? The same file has the setup steps, the pull request checklist, and the clean-install acceptance check.

To report a bug, open an issue or use the templates in `.github/ISSUE_TEMPLATE/`. To report a security problem, follow [`SECURITY.md`](./SECURITY.md). Do not open a public issue for an unfixed vulnerability.

## Files worth reading

[`SKILL.md`](./SKILL.md) covers registry installs, the item map, and how to confirm a component actually ships. [`DESIGN.md`](./DESIGN.md) records the visual rules. [`SKILLS.md`](./SKILLS.md) explains the project skills and when to use them. [`AGENTS.md`](./AGENTS.md) tells coding agents where the sources of truth live.

## License

Project source is [MIT](./LICENSE). The upstream notice and third-party terms are in [ATTRIBUTION.md](./ATTRIBUTION.md).

Fonts bundled with the docs site keep their own licenses. Most families use the SIL Open Font License. Timeless Sans and Serif use the Timeless Free Font License v1.3, which permits distribution inside a work such as this site, with the license text kept beside the files. Registry installs do not include these fonts.

The MIT license covers the source code. It does not grant rights in the Pilipinas Interface name or logo.
