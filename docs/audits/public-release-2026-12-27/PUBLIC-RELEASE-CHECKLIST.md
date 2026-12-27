# Public Release Checklist — Pilipinas Interface (2026-12-27)

Legend: `[x]` verified complete with evidence · `[ ]` not started ·
`[!]` blocked / requires maintainer approval. Evidence date 2026-12-27
unless noted. Repo remains **private**; flipping visibility is a
maintainer-only final step.

## P0 blockers

- [ ] CI green on `main` incl. smoke-install job — guard fixed locally 2026-12-27 (`apps/op-ph/app/globals.css` comment reworded; grep now clean); full green requires push + CI run.
- [x] Timeless provenance verified 2026-12-27: maintainer re-obtained Timeless-Type-Family-1.094 from timeless.co; all 15 tracked woff2 files are SHA-256-identical to the fresh download (see `apps/site/assets/fonts/timeless/SOURCE.txt`). Governing terms remain the v1.3 election (§8.4), since the mailed bundle ships a v1.2 PDF. No email sent; re-download route chosen and completed.
- [x] Logo candidate A (monochrome chevron) approved by maintainer 2026-12-27; favicon family regenerated from it (svg redrawn + PNG/ICO regenerated). Deployed site updates on next deploy.
- [!] Working tree committed intentionally (6 modified + 3 untracked paths pending).

## Licensing & assets

- [x] Root MIT `LICENSE` present; GitHub detects MIT.
- [x] `ATTRIBUTION.md` covers Fluid Functionalism (MIT), Keyline (MIT), `@daypicker/react`.
- [x] OFL license texts present for every vendored OFL family (site + op-ph).
- [x] Timeless v1.3 `LICENSE.txt` travels with font files in-tree.
- [x] Pexels avatar credited (`ATTRIBUTION.md:33`).
- [x] Systems-image credits promoted into `ATTRIBUTION.md` (2026-12-27; CC BY-SA Patrick Roque, PD seal/gazette).
- [x] `home-hero-flag.png` identified by maintainer 2026-12-27 as Mara Rivera via Unsplash (Unsplash License); credited in `ATTRIBUTION.md`.
- [x] OP research screenshots purged 2026-12-27: 27 captures relocated to maintainer local archive (`C:\vaults\harv\Research\op-ph-original-website-screenshots`), references updated, history rewritten via filter-repo in a mirror clone and force-pushed (all 16 remote branches). Verified zero `screenshots/` paths in full history and in a fresh clone; CI green on rewritten main. Local stale feature branches still hold old objects locally until pruned.
- [ ] (Optional) Runtime-dep license lines added to `ATTRIBUTION.md`.

## Repository & GitHub

- [x] Description, homepage, 8 topics set (`gh repo view`, 2026-12-27).
- [x] Issue templates, PR template, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md` present.
- [x] No tracked `.env`/secrets/emails (name-scan + git grep, 2026-12-27).
- [x] No submodules; no Git LFS.
- [x] `.env*` added to `.gitignore` (2026-12-27).
- [ ] Branch protection on `main`.
- [ ] GitHub social-preview image uploaded (from approved mark).
- [ ] Discussions/Wiki intentionally remain off (verified off — no action).

## Website

- [x] Canonical domain `pilipinas.harv.computer` consistent in code/README (live 200, 2026-12-27).
- [x] Title/description/OG title+url present in live HTML.
- [x] `og:image` + Twitter image in source (`layout.tsx` + `public/og-image.png`, build-verified; live after deploy).
- [x] `/robots.txt` and `/sitemap.xml` built (`app/robots.ts`, `app/sitemap.ts`; static in `next build` 2026-12-27; live after deploy).
- [x] Canonical added in source (`alternates.canonical`); verify in served head after deploy.
- [x] Favicon references point to new mark (asset swap; live after deploy).

## Verification (re-run after P0 fixes, record here)

- [ ] `pnpm install --frozen-lockfile` on clean checkout.
- [ ] `npm run check:drift` (passed locally 2026-12-27: 46 items / 39 pages / 46 skills).
- [x] `npx tsc --noEmit` (2026-12-27, clean).
- [ ] `npx oxlint . --config ../../.oxlintrc.json` (CI: 117 warnings, 0 errors).
- [ ] `npx vitest run`.
- [x] `npx next build` (2026-12-27 locally, exit 0, `/robots.txt` + `/sitemap.xml` static).
- [ ] Registry rebuild-diff clean.
- [ ] Smoke-install all items in fresh project (CI smoke job).
- [ ] Build output contains no restricted standalone font distribution (fonts serve as embedded site assets only — verified pattern Dec 19, unchanged).

## Release

- [ ] `RELEASE-NOTES.md` reviewed by maintainer (draft in this folder).
- [ ] Tag/version decided by maintainer (none exists; none invented).
- [!] **Maintainer flips repository visibility** — final step, not taken in this workstream.
