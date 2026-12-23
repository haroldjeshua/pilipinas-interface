# Systems card imagery — sources and attribution

Status: implemented for the Phase 02 Systems entry redesign.

All assets are stored locally in `apps/site/public/systems/` as optimized WebP,
so the site has no runtime dependency on third-party image hosts.

| Asset | Subject | Source | License / basis | Notes |
|---|---|---|---|---|
| `op-ph-malacanang.webp` | Kalayaan Hall at the Malacañang Palace compound, showing the oxide-red roof | [Wikimedia Commons: Malacanang Palace (Kalayaan Hall) - left-side distant view (San Miguel, Manila)(2018-04-06).jpg](https://commons.wikimedia.org/wiki/File:Malacanang_Palace_(Kalayaan_Hall)_-_left-side_distant_view_(San_Miguel,_Manila)(2018-04-06).jpg) by Patrick Roque | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) — attribution to Patrick Roque, link to license, changes noted (cropped and resized to 1200px wide) | The red roof carries the OP PH Oxide marker `#8C2F2F` into the card's photographic media. Credited in this backlog and in the `/systems` page footnote. |
| `op-ph-seal.webp` | Seal of the Office of the President of the Philippines | [Wikimedia Commons: Seal of the Office of the President of the Philippines.svg](https://commons.wikimedia.org/wiki/File:Seal_of_the_Office_of_the_President_of_the_Philippines.svg), vectorized from op-proper.gov.ph | Public domain (expired Philippine copyright) | Rendered at 500px PNG, resized to 240px WebP; proportions preserved. Used as contextual institutional identification on the Systems card only, not inside the OP study or implementation stage and not as a Pilipinas Interface brand mark. |
| `official-gazette-page.webp` | First page of the Official Gazette, Vol. 115, No. 39, 30 September 2019 | [Wikimedia Commons: Official Gazette (Philippines) Vol. 115, No. 39, p. 1.jpg](https://commons.wikimedia.org/wiki/File:Official_Gazette_(Philippines)_Vol._115,_No._39,_p._1.jpg), from the National Printing Office digital library | Public domain (PD-PhilippinesGov) | Resized to 800px wide; no retouching. |
| `official-gazette-title.webp` | Official Gazette title masthead | [Wikimedia Commons: Official Gazette Philippines title.png](https://commons.wikimedia.org/wiki/File:Official_Gazette_Philippines_title.png), from officialgazette.gov.ph | Public domain (PD-PhilippinesGov) | Resized to 360px wide; proportions preserved. Distinct from the OP seal. |

## Rejected candidate

- `Malacañang Palace (local img).jpg` on English Wikipedia was considered for its
  full-frontal red-roof composition, but its file page states that the underlying
  architecture is believed non-free in the Philippines (architect Jorge Ramos,
  d. 2015) and that the Commons upload was deleted. It is free only under US
  freedom of panorama until 2066. It was therefore **not** used; the CC BY-SA 4.0
  Commons photograph above supplies the oxide roof with a clean license.

## Attribution shown in the interface

- The `/systems` footer carries a compact credit line linking this backlog for
  full image sources and license terms.

## Governance

- These are verified contextual references for an independent proposal. They do
  not imply affiliation, commission or endorsement by the Office of the President,
  the Official Gazette or the Republic of the Philippines.
- The OP PH study's anti-slop rule ("never use the presidential seal ... as ours")
  still governs `/systems/op-ph` and `/systems/op-ph/study`. The seal appears only
  on the Systems index card as institutional identification, with the page's
  standing independent-proposal disclaimer directly below the grid.
- Fallback behavior: if a photographic asset fails to load, the media region keeps
  its semantic `--surface-2` ground, nested radius and status badge; text and
  actions remain fully readable. Future entries without a vetted photograph keep
  their existing faux-window preview and system-derived gradient.
