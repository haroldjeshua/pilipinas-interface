# Public Readiness Plan — Pilipinas Interface (2026-12-27)

Sequenced per brief §15. Phase 01 (audit) is this folder. No item below was
executed in Phase 01 except writing these documents. Effort: S ≤1h, M ≤½ day,
L >½ day, excluding maintainer decision latency.

## P0 — Release blockers

| # | Task | Depends on | Decision needed | Effort |
|---|---|---|---|---|
| P0-1 | Fix CI: reword `apps/op-ph/app/globals.css:204` comment (drop literal `apps/site`), re-run CI to green incl. smoke-install job. Consider narrowing the grep to code files so comments can't re-trigger it — maintainer's call on guard strictness. | — | No | S |
| P0-2 | Timeless confirmation: email hello@timeless.co re v1.3 §8.4 election scope for v1.2-obtained files; and/or fresh download + checksum record. Record outcome in `docs/audits/TIMELESS-FONT-LICENSING-AUDIT.md` addendum + `ATTRIBUTION.md`. | — | **Maintainer** (send email / approve download) | S |
| P0-3 | Logo: approve candidate (recommendation: A, see `BRAND-IDENTITY-REVIEW.md`), optional geometry refinement, regenerate favicon family + manifest icons, swap assets, verify header/404 rendering. | P0-3 decision | **Maintainer** | M |
| P0-4 | Decide working-tree state: the 6 modified systems files + untracked `components/` + `research/` must be committed intentionally or set aside before any release tag. | — | **Maintainer** | S |

## P1 — Required before public launch

| # | Task | Decision needed | Effort |
|---|---|---|---|
| P1-1 | Metadata surface: `og:image` + Twitter image (from approved mark), `app/robots.ts`, `app/sitemap.ts`, canonical links. GitHub social-preview upload (Settings UI). | No | M |
| P1-2 | `.gitignore`: add `.env*` (+ keep existing). One line. | No | S |
| P1-3 | Promote systems-image credits (CC BY-SA Patrick Roque, PD seal/gazette) from `docs/backlogs/systems-assets.md` into `ATTRIBUTION.md`. | No | S |
| P1-4 | Resolve `apps/op-ph/public/systems/home-hero-flag.png` provenance: document source/license or replace/remove. | **Maintainer** if replacing | S–M |
| P1-5 | OP research screenshots (`docs/systems/op-ph/reassessment/research/original-website/screenshots/`): publish / trim / exclude decision; if excluding, do it before flip (post-flip removal still leaves blobs in history). | **Maintainer** | S |
| P1-6 | Full verification on a clean checkout: `pnpm install --frozen-lockfile`, drift, tsc, oxlint, vitest, `next build`, registry rebuild-diff, smoke-install. Record results in `PUBLIC-RELEASE-CHECKLIST.md`. | No | M |
| P1-7 | If Candidate C chosen instead of A: NHCP inquiry draft sent before adopting (see brand review). | **Maintainer** | S (send) |
| P1-8 | Branch protection on `main` (require CI) once P0-1 green; ensure no release/deploy workflow exists that could publish unfinished content (none today — keep it that way). | **Maintainer** (GitHub settings) | S |

## P2 — Important improvements (can trail launch by days)

- Dependabot config (npm + github-actions), pin CI actions by SHA.
- `pnpm audit` step in CI (prod deps already clean per CHANGELOG).
- Runtime-dependency license lines in `ATTRIBUTION.md`.
- Research-notes sourcing pass (quantitative claims) or stronger draft labelling.
- Resolve `content/patterns/*.mdx` vs TSX duplication (single source).
- Trademark/confusion search for chosen mark (IPOPHL database + app-icon field).
- README: add one sentence distinguishing MIT (code) from name/logo rights.

## P3 — Post-launch enhancements

- Discussions enablement once issue volume justifies it (currently off — correct).
- `llms.txt` / MCP server (docs already honestly say "under evaluation").
- Dedicated domain (`pilipinas-interface.com`) per Dec 19 decision.
- First tagged release (`v0.1.0` suggested) with `CHANGELOG.md` head entry —
  only when maintainer judges the registry contract stable enough to promise.
- Human-builder validation round (owner-recruited, per I4–I5 notes).

## Explicitly out of scope (brief §13)

No framework swaps, no CLI, no Systems redesign, no component rework, no
history rewrite, no visibility flip, no announcement. P0-4 is about
committing-or-setting-aside existing work, not new Systems development.
