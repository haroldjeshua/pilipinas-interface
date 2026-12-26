# Contributing

Pilipinas Interface welcomes contributions, but this project grows by admission, not by catalog completeness. This page is the law of admission, in writing, so nobody has to guess.

## The one-sentence rule

Before any component, pattern, or expression is proposed, its author writes this sentence:

> Why would a Filipino builder's product need this in their next release?

If you cannot say it plainly; with a concrete use case, not a vibe; the change does not merge. "Fluid has it" is not a sentence. "Barangay transaction apps need an urgency badge" is. Philippine public-service and civic products are the strongest examples, not the only audience: independent developers and small teams shipping everyday products are the primary users this project exists for.

## What we accept

- A pattern grounded in a Philippine-service reality (PSGC, bilingual labels, government IDs, public-sector flow) with a matching research note.
- A component the current catalog is missing, with the sentence above and a live doc demo.
- Filipino builders need Avatar initials that follow national accents, cultural studies and sector themes without baking separate palettes into every identity mark.
- Bug fixes and typography/copy corrections anywhere.
- Documentation that shortens the path from install to working component.

## What we do not accept

- Bulk re-publishes of upstream items without a Philippine-context justification (see the one-sentence rule).
- Breaking the registry contract (`public/r/*.json` shape, `@pilipinas/*` names) without a migration plan.
- Claims in component docs that outrun reality (measured numbers you did not measure, benchmarks you did not run).

## Development setup

Use Node `>=22` and pnpm `10.33.4`, then:

```sh
pnpm install
pnpm dev
pnpm lint
```

Before opening a PR, run these from `apps/site`: `npm run check:drift`,
`npx tsc --noEmit`, `npx oxlint . --config ../../.oxlintrc.json`,
`npx vitest run` and `npx next build`. CI repeats them and additionally
smoke-installs every registry item.

## Opening a pull request

Describe the change, include the one-sentence admission rule when adding a
component, pattern or expression, and complete the checklist in the PR
template. Small, reviewable commits are preferred. Record intentional
exceptions and known findings in the relevant backlog instead of disabling a
lint rule.

## The acceptance check

Every component PR must pass a clean install into a fresh project:

```sh
npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json   # or a local registry URL
npx shadcn@latest add @pilipinas/<item>
npx tsc --noEmit && npx next build
```

Source for `@pilipinas/*` is generated, not edited: `apps/site/scripts/build-registry.mjs`. Fix the source under `apps/site/components|lib|hooks`, then run `node scripts/build-registry.mjs` from `apps/site`.

After any registry, docs inventory or `SKILL.md` change, run `npm run check:drift` from `apps/site`. It compares shipped source imports against declared dependencies, and the registry inventory against `SKILL.md` and the docs component catalog. A component that imports a package its item does not declare will fail a clean install, so the guard runs before a PR rather than after a consumer reports it.
