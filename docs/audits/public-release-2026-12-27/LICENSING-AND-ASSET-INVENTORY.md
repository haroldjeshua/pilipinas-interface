# Licensing & Asset Inventory — Pilipinas Interface (2026-12-27)

Audit method: `git ls-files` (697 tracked), per-directory license files,
`ATTRIBUTION.md`, `docs/backlogs/systems-assets.md`, git history for the
Timeless directory. Status tags: **OK** = verified permissible ·
**Flag** = decision/confirmation needed · **Unknown** = provenance not in repo.

## Project license

| Item | Finding |
|---|---|
| Root `LICENSE` | MIT, © 2026 Pilipinas Interface contributors. GitHub detects MIT. |
| Scope caveat | MIT covers project source. It does **not** cover Timeless fonts (own license), OFL fonts (own terms), the OP seal/gazette imagery (public domain / CC, see below), or grant trademark rights in "Pilipinas Interface" or the logo. This distinction is stated in `ATTRIBUTION.md` and must stay stated. |
| Docs license | No separate docs license. Options for maintainer: keep MIT for everything (simplest, consistent with copy-in registry), or split docs to CC BY 4.0. **Recommendation: keep single MIT** — splitting adds friction for the agent-context files (`SKILL.md`, `DESIGN.md`) which are meant to be copied into consumer projects. Decision, not blocker. |
| Contributions | No CLA; inbound = outbound under MIT is implied by `CONTRIBUTING.md`. Fine at this scale. |

## Fonts (all tracked `.woff2`, each directory carries its license text)

Site: `apps/site/assets/fonts/`. OP PH app duplicates 5 families under
`apps/op-ph/assets/fonts/` (allo, cormorant-garamond, inter, paper-mono,
redaction — all OFL, license texts present in both copies).

| Family | License | Where | Status |
|---|---|---|---|
| Geist, Geist Mono, Geist Serif | SIL OFL 1.1 | `geist* /OFL.txt` | OK |
| Inter, Inter Display | SIL OFL 1.1 | `inter*/LICENSE.txt` | OK |
| Allo, Cormorant Garamond, Helix Mono, Paper Mono, Redaction | SIL OFL 1.1 | per-dir `OFL.txt` | OK |
| Newsreader, JetBrains Mono | SIL OFL 1.1 via Google Fonts | `app/layout.tsx`, not vendored | OK |

### Timeless Sans / Serif — the one restricted family (Flag)

- 15 binaries + `README.txt` in `apps/site/assets/fonts/timeless/`, loaded via
  `next/font/local` in `apps/site/app/layout.tsx:17-75`; not referenced in
  `public/`, registry JSON, or `components.json` (verified Dec 19 audit,
  unchanged). Registry installs (`@pilipinas/*`) do not ship these fonts.
- Current terms: Timeless Free Font License **v1.3**, `LICENSE.txt` in-tree,
  elected per §8.4 in commit `eebb080`; summarized in `ATTRIBUTION.md`.
  v1.3 §5.3 expressly permits distribution in a public repository as part of
  a work with the contract included (§5.5) — satisfied.
- Still prohibited (§6): standalone redistribution, modification/rename,
  AI training use. Recipients inherit these terms.
- **Open question (the blocker):** binaries were first obtained under v1.2
  (commit `02f7fc8`, PDF since removed). v1.3 §8.4 lets a holder "choose to
  follow a later version **instead**" — whether that retroactively covers
  files downloaded under v1.2 is untested, and no checksum proves the tracked
  files are unmodified official files.
- **Proposed resolution (maintainer decision):** (a) email hello@timeless.co
  requesting confirmation of election scope — one paragraph, removes doubt;
  and/or (b) fresh download from timeless.co, replace binaries, record
  checksums. Either makes the public repo compliant under v1.3 §5.3.
  Explicitly **not** proposed: untracking (breaks build, history retains
  blobs from `02f7fc8`), history rewrite, or removing Timeless from the
  live site (embedding is permitted under both versions).
- Fallback-token note ( Dec 19, still true): `--font-sans/display/serif`
  stacks already fall back to system faces, so a future forced swap degrades
  gracefully at runtime; only `next/font/local` hard-requires files at build.

## Third-party code

| Component | License | Evidence |
|---|---|---|
| Fluid Functionalism (upstream design + much of `components/ui`, `lib`, `hooks`) | MIT, © 2026 Micka Touillaud | `ATTRIBUTION.md:3-7` |
| Keyline icons (`@keyline-icons/react`) | MIT | `ATTRIBUTION.md:5`, `apps/site/lib/icons-keyline.tsx` |
| `@daypicker/react` (Calendar, Date Picker) | MIT | `ATTRIBUTION.md:17` |
| Base UI, Motion, CVA, clsx, tailwind-merge, sugar-high, pele | MIT-family (per package) | not individually inventoried in repo — **Unknown-minor**: recommend one-line `ATTRIBUTION.md` addendum listing runtime deps with license, or rely on node_modules notices. P2. |
| shadcn CLI (consumer-side, not bundled) | MIT | install docs |

## Images & media

| Asset | Source / license | Status |
|---|---|---|
| `apps/site/public/systems/op-ph-malacanang.webp` | Wikimedia Commons, Patrick Roque, **CC BY-SA 4.0** (cropped/resized) | OK with attribution — credited in `docs/backlogs/systems-assets.md` + `/systems` footer. **Flag-minor:** SA obligations attach to the image, not the repo; keep credit wherever the image travels. Is this file in `ATTRIBUTION.md`? No — it lives only in the backlog. Recommend promoting the four systems-image credits into `ATTRIBUTION.md` before launch (P1). |
| `apps/site/public/systems/op-ph-seal.webp` | Wikimedia Commons SVG ex op-proper.gov.ph, public domain (expired PH copyright) | OK as contextual identification only; not a brand mark. Governance in `systems-assets.md`. |
| `apps/site/public/systems/official-gazette-{page,title}.webp` | Wikimedia Commons, PD-PhilippinesGov | OK |
| `apps/op-ph/public/systems/home-hero-flag.png` | **No source record found in repo** (used as hero background, `apps/op-ph/app/page.tsx:199`) | **Unknown — Flag.** Establish source/license before public; if it's a photographed flag or a grabbed asset, replace or document. P1. |
| `apps/op-ph/public/systems/op-ph-malacanang.webp` | Identical blob to site copy (CC BY-SA) | OK, same credit duty; duplicate noted in audit F-06. |
| `apps/site/public/images/avatar-demo-filipina.jpg` | Pexels, Kenna Evangelista-Ruzol, Pexels License | OK, credited in `ATTRIBUTION.md:33` |
| `docs/systems/op-ph/reassessment/research/original-website/screenshots/**` (≈36 files) | Captures of op-proper.gov.ph made for internal redesign research | **Flag.** Screenshots of a third-party government site: fine as internal research, questionable as public redistribution. Recommend: keep the inventories/CSVs, remove or `.gitignore`-exclude the screenshot binaries from the public tree, or record an explicit research-publication rationale. Maintainer call, P1. |
| Favicon family (`favicon.svg/.ico`, `-96x96`, apple-touch, manifest icons) | Original project art (RealFaviconGenerator metadata in svg) | License-clean as project art; **content** is the problem — see `BRAND-IDENTITY-REVIEW.md`. |

## Trademarks & brand

- No trademark registration claimed anywhere in repo. "Pilipinas Interface"
  name/logo: MIT does not license them; normal OSS posture (nominative use
  OK, impersonation not) should be stated in README if maintainer wants the
  sentence. Optional.
- National-symbol exposure is concentrated in the favicon (F-02) — assessed
  in `BRAND-IDENTITY-REVIEW.md`. No legal clearance is claimed in either doc.

## Unresolved questions for maintainer

1. Timeless: send confirmation email and/or re-download with checksums? (F-03)
2. `home-hero-flag.png`: source? keep, replace, or remove?
3. OP research screenshots: publish as-is, trim, or exclude?
4. Promote systems-image credits (CC BY-SA etc.) into `ATTRIBUTION.md`? (recommended yes)
5. Single MIT for docs+code, or split docs license? (recommendation: single MIT)
