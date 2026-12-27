# Attribution

Pilipinas Interface builds on the design and engineering of [Fluid Functionalism](https://www.fluidfunctionalism.com/), by Micka Touillaud, MIT License (c) 2026.

A substantial part of this repository's UI component source (`apps/site/components/ui/`) and shared runtime (`apps/site/lib/`, `apps/site/hooks/`) is adapted from Fluid Functionalism's published registry (`https://www.fluidfunctionalism.com/r/registry.json`). Icons are drawn from [Keyline](https://keylineicons.com/) (MIT License), wired through an icon-context slot map; the default Keyline mapping lives in `apps/site/lib/icons-keyline.tsx`.

Installing `@pilipinas/*` copies that source into your project. The source you receive is under this project's license — see `LICENSE` — and is itself built upon MIT-licensed work by its upstream authors. If you distribute a product built on this, the MIT conditions require preserving the upstream copyright notice; keeping this file or an equivalent copy in your repository satisfies that.

## Upstream registry

Anything shipped in the Fluid Functionalism registry but not re-published under `@pilipinas/*` can be installed directly with the same CLI:

```sh
npx shadcn@latest add https://www.fluidfunctionalism.com/r/<name>.json
```

The Calendar and Date Picker additionally compose the MIT-licensed `@daypicker/react` package. Its notice ships with the installed package.

## Fonts

The docs site bundles these typefaces under `apps/site/assets/fonts/`; each directory carries its license text. They ship only as part of this site — registry installs do not include them.

| Family | License |
|---|---|
| Geist, Geist Mono, Geist Serif | SIL OFL 1.1 (see each directory's `OFL.txt`) |
| Inter, Inter Display | SIL OFL 1.1 (see each directory's `LICENSE.txt` / `OFL.txt`) |
| Allo, Cormorant Garamond, Helix Mono, Paper Mono, Redaction | SIL OFL 1.1 (per-directory `OFL.txt`) |
| Timeless Sans / Serif | Timeless Free Font License **v1.3** (elected per §8.4; see `apps/site/assets/fonts/timeless/LICENSE.txt`, which travels with the files per §5.5. Files re-obtained from timeless.co on 2026-12-27 and verified byte-identical by SHA-256, see `apps/site/assets/fonts/timeless/SOURCE.txt`. Note the mailed bundle ships a v1.2 PDF; the v1.3 election governs.) Get the fonts from [timeless.co](https://timeless.co) |
| Newsreader, JetBrains Mono | SIL OFL 1.1, loaded from Google Fonts at build time (not vendored) |

## Systems imagery

Contextual images on the Systems pages (`apps/site/public/systems/`, full sourcing in `docs/backlogs/systems-assets.md`):

- `op-ph-malacanang.webp` — Kalayaan Hall, Malacañang Palace, by Patrick Roque via Wikimedia Commons, CC BY-SA 4.0 (cropped/resized). Attribution required wherever the image is used.
- `op-ph-seal.webp` — Seal of the Office of the President of the Philippines, via Wikimedia Commons; public domain (expired Philippine copyright). Used only as contextual identification on the Systems index card, never as a Pilipinas Interface brand mark.
- `official-gazette-page.webp`, `official-gazette-title.webp` — Official Gazette pages/masthead via Wikimedia Commons; public domain (PD-PhilippinesGov).

These images imply no affiliation with, or endorsement by, the Office of the President, the Official Gazette, or the Republic of the Philippines.

The OP PH standalone app (`apps/op-ph/public/systems/home-hero-flag.png`, hero background) is "Flag of Philippines" by Mara Rivera via [Unsplash](https://unsplash.com/photos/flag-of-philippines-oXKiJzsCYJs), under the Unsplash License. Attribution is not required; credited here by courtesy. Identified by the maintainer on 2026-12-27.

## Demo photography

- `apps/site/public/images/avatar-demo-filipina.jpg` is a local copy of ["Filipino Woman in Traditional Dress Outdoors"](https://www.pexels.com/photo/filipino-woman-in-traditional-dress-outdoors-34621091/) by Kenna Evangelista-Ruzol, used under the [Pexels License](https://www.pexels.com/license/). Pexels allows free use without attribution; this credit is included by courtesy. It is a sample portrait and does not imply the subject endorses Pilipinas Interface.

## What is ours

- The `@pilipinas/*` registry names, the Pilipinas Interface docs site and its copy, and the PSGC-aware patterns (`location-selector`) layered on top.
- `lib/psgc-regions.ts` — regions list derived from the Philippine Standard Geographic Code (PSGC) master list published by the Philippine Statistics Authority.
- Research notes in `docs/` (e.g. note 04, PSGC structure).
