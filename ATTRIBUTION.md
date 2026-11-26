# Attribution

Pilipinas Interface builds on the design and engineering of [Fluid Functionalism](https://www.fluidfunctionalism.com/), by Micka Touillaud, MIT License (c) 2026.

A substantial part of this repository's UI component source (`apps/site/components/ui/`) and shared runtime (`apps/site/lib/`, `apps/site/hooks/`) is adapted from Fluid Functionalism's published registry (`https://www.fluidfunctionalism.com/r/registry.json`). Icons are drawn from [HugeIcons](https://hugeicons.com/) (free icons set), wired through an icon-context slot map; the default HugeIcons mapping lives in `apps/site/lib/icons-hugeicons.tsx`.

Installing `@pilipinas/*` copies that source into your project. The source you receive is under this project's license — see `LICENSE` — and is itself built upon MIT-licensed work by its upstream authors. If you distribute a product built on this, the MIT conditions require preserving the upstream copyright notice; keeping this file or an equivalent copy in your repository satisfies that.

## Upstream registry

Anything shipped in the Fluid Functionalism registry but not re-published under `@pilipinas/*` can be installed directly with the same CLI:

```sh
npx shadcn@latest add https://www.fluidfunctionalism.com/r/<name>.json
```

The Calendar and Date Picker additionally compose the MIT-licensed `@daypicker/react` package. Its notice ships with the installed package.

## What is ours

- The `@pilipinas/*` registry names, the Pilipinas Interface docs site and its copy, and the PSGC-aware patterns (`location-selector`) layered on top.
- `lib/psgc-regions.ts` — regions list derived from the Philippine Standard Geographic Code (PSGC) master list published by the Philippine Statistics Authority.
- Research notes in `docs/` (e.g. note 04, PSGC structure).
