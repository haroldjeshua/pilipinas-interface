# Pilipinas Interface

An open-source design system for Filipino builders: accessible React components, shared tokens and docs, installed with the shadcn CLI and yours to own.

```sh
npx shadcn@latest registry add @pilipinas https://pilipinas-interface.vercel.app/r/{name}.json
npx shadcn@latest add @pilipinas/button
```

That is it. The source lands in your repo and stays there.

## Status

Early. `@pilipinas/*` ships registry items (components + `core` runtime) including a PSGC cascading address input at `@pilipinas/location-selector`. Usage and install instructions live at [pilipinas-interface.vercel.app](https://pilipinas-interface.vercel.app).

## Principles

- Copy-in, never a dependency. Registry/source hybrid; no npm packages unless real use justifies one.
- Filipino builders first; Philippine public-service context is a consumer, not the project's skin.
- Built on [Fluid Functionalism](https://www.fluidfunctionalism.com/) (MIT, Micka Touillaud); see [ATTRIBUTION.md](./ATTRIBUTION.md).

## Working files

- [SKILL.md](./SKILL.md); the same instinct as this README, packaged for agents: registry install commands, the item map, the fixed rules, and how to verify a component actually ships.
- [CONTRIBUTING.md](./CONTRIBUTING.md); the one-sentence admission rule and the smoke-install acceptance check.

## License

[MIT](./LICENSE) (see [ATTRIBUTION.md](./ATTRIBUTION.md) for upstream terms).
