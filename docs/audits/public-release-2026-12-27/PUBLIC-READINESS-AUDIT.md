# Pilipinas Interface — Public Readiness Audit (2026-12-27)

**Mode:** Phase 01, read-only except this deliverable set. No source, license,
history, deployment, or visibility changes were made.
**Head:** `main` @ `7de1048` (PR #28 merged). Working tree is dirty: 6 modified
systems files, untracked `apps/site/app/systems/[slug]/components/`,
`apps/site/lib/systems/op-ph-components.ts`, and `research/`. None of that is
release state until reviewed and committed on purpose.
**Supersedes:** `docs/audits/PUBLIC-READINESS-AUDIT.md` (2026-12-19) where they
conflict. That audit's "CI all success" claim is no longer true (finding F-01).

## Verdict

Not ready to flip public today. The engineering core is strong — drift guard,
registry smoke-install of every item, tests, honest docs — but three things
block a responsible flip: CI is red on `main`, the live favicon is still the
flag-derived original, and the Timeless v1.3 election needs one provenance
confirmation. Everything else is P1/P2 polish, much of it already documented
in prior audits and now partially fixed.

## Strengths (Implemented, verified)

- Registry model: 46 items (`check-drift` re-run 2026-12-27: OK — 46 registry
  items, 39 component pages, 46 skill names, 3 official skill files).
- CI design is the right shape (`.github/workflows/ci.yml`): rebuilt-registry
  diff, tsc, oxlint, drift, vitest, `next build`, op-ph build, fresh-project
  smoke-install of all non-`core` items.
- Root docs exist and are real: `README.md`, `LICENSE` (MIT), `ATTRIBUTION.md`
  (Fluid Functionalism MIT upstream, Keyline MIT, `@daypicker/react`),
  `CONTRIBUTING.md` (one-sentence admission rule), `CODE_OF_CONDUCT.md`,
  `SECURITY.md` (copy-in model, private advisory path), `AGENTS.md`,
  `DESIGN.md`, `SKILLS.md`, `SKILL.md`, issue/PR templates in `.github/`.
- GitHub presentation improved since 2026-12-19: description, homepage
  (`pilipinas.harv.computer`), and 8 topics are set (`gh repo view`).
  Discussions/Wiki correctly off for a solo-maintained project.
- Canonical domain settled in code: `pilipinas.harv.computer` in
  `apps/site/app/layout.tsx` (`metadataBase`), package homepages, README.
- Systems honesty: only `op-ph` active; independent-exploration disclaimers;
  seal used only as contextual identification on the Systems index card
  (`docs/backlogs/systems-assets.md` governance).
- No tracked `.env`, secrets, or personal emails found. `git grep` for
  credential patterns returns only design-token identifiers and one vendor
  contact (`hello@timeless.co`, inside the Timeless license text).

## Findings

### F-01 — CI red on `main` since 2026-12-25 — P0, Implemented-failing
Last five `ci` runs all `failure`, including merge of PR #28
(`52062002456`, 2026-12-27). Site build itself completes (route table prints);
the job dies at the op-ph consumer guard in `.github/workflows/ci.yml:58`:
`grep -rn 'apps/site' apps/op-ph/...` matches a comment in
`apps/op-ph/app/globals.css:204`. Because the step runs under `bash -e`, the
op-ph build after it never executes, and the smoke job (needs: site) is
skipped. `CHANGELOG.md` already records this exact failure once ("OP PH
source comments no longer contain the literal `apps/site` path … CI passes
again") — it regressed. **Fix is one comment reword; but a red `main` must
not be the public face of the repo.**

### F-02 — Live favicon is still the flag-derived original — P0, Blocked (logo decision)
`apps/site/public/favicon.svg` (and derived `favicon.ico`, `favicon-96x96.png`,
`apple-touch-icon.png`, `web-app-manifest-*.png`, and `app/favicon.ico`):
black squircle, white triangle/play, blue-over-red bars, yellow sun disc and
three yellow stars. This is a recognizable Philippine-flag composition.
See `BRAND-IDENTITY-REVIEW.md` in this folder for the three candidates and
recommendation. **Do not flip public with this mark live.**

### F-03 — Timeless: v1.3 elected, provenance unconfirmed — P0 decision, Blocked
Status changed since the Dec 19 audit: commit `eebb080` replaced the v1.2 PDF
with a v1.3 `LICENSE.txt` electing the later version per v1.3 §8.4, and
`ATTRIBUTION.md` + `apps/site/app/layout.tsx:11-16` document it. Under v1.3
§5.3 a public repository distributing fonts as part of a work is expressly
permitted, and §5.5 is satisfied (contract travels with files). Residual
risk (unchanged from `TIMELESS-FONT-LICENSING-AUDIT.md` §6): the binaries in
tree were obtained under v1.2; whether §8.4's election covers pre-existing
copies is untested, and there is no checksum against a fresh timeless.co
download. §6 restrictions (no standalone redistribution, no rename/modify,
no AI training) still bind recipients. **Recommendation: maintainer confirms
(handwritten email to hello@timeless.co acceptable) or re-downloads under
v1.3 with checksum verification. No history rewrite, no untracking — untracking
alone changes nothing legally and breaks `next/font/local`.**

### F-04 — Git history carries the v1.2 era — P1, Blocked by same decision
All 15 Timeless binaries entered in `02f7fc8` under the v1.2 PDF, which banned
public-repo placement. Making the repo public exposes that history regardless
of the current tree. This is inseparable from F-03: if the v1.3 election is
confirmed valid for these files, history is a non-issue; if not, the honest
options are fresh-download replacement (still leaves old blobs in history) or
a history rewrite / fresh public repo — both maintainer decisions, neither
taken here.

### F-05 — OG/social surface incomplete on live site — P1, Incomplete
Live HTML (verified 2026-12-27): OG title/description/url present,
`twitter:card` is `summary` (auto-generated), **no `og:image`**, no
Twitter image, no `<link rel="canonical">` in the served head (only
`metadataBase`-derived `og:url`), **`/robots.txt` → 404, `/sitemap.xml` → 404**,
no `app/robots.ts`/`sitemap.ts`/`opengraph-image` in the repo. GitHub social
preview image: unverified from API. Fix at metadata layer only.

### F-06 — Repository hygiene — P1/P2, Incomplete
- `.gitignore` (8 lines) has no `.env*` pattern. No `.env` is tracked today;
  add the pattern before public, it's free insurance.
- Internal material is tracked and will become public verbatim:
  `docs/audits/demo4/` experiment code, `docs/systems/op-ph/reassessment/`
  (~36 screenshots of op-proper.gov.ph + inventories),
  `docs/backlogs/tooling-enhancement/*`, `docs/vision/*`, `plans/`.
  Some is a genuine asset (decision record); screenshots of a third-party
  government site need an explicit keep/redact call (see inventory).
- Duplicate binary: `op-ph-malacanang.webp` is the identical git blob in both
  `apps/site/public/systems/` and `apps/op-ph/public/systems/` — harmless,
  note only.
- No tags/releases (`git tag` empty) — correct pre-launch; do not invent a
  version to fill this.
- Orphan branches: 19 local/remote feature branches. Irrelevant to public
  flip (only default branch + reachable history matter publicly), but branch
  protection on `main` is recommended before opening contributions.

### F-07 — Documentation vs. reality — P1/P2, mostly Implemented
- README claims "46 registry items" — verified true today by drift guard.
- `README.md` Dev section verification set matches `CONTRIBUTING.md` and root
  `AGENTS.md`. Good.
- Research pages under `/research` still carry unsourced quantitative claims
  (flagged Dec 19, still open) — P2, honest-labelling exists ("internal field
  notes") but a public launch invites scrutiny the notes can't yet support.
- `content/patterns/*.mdx` drafts vs. hand-built TSX pattern pages: two
  sources of truth, still unresolved — P2.
- Skills page (`/docs/resources/skills`): improved since Dec 19 per
  CHANGELOG (three-layer explanation, WIP status). Verified in source, not
  re-surveyed visually this pass — Unverified at pixel level.

### F-08 — Security posture — Implemented, minor gaps P2
No secrets in tree or history name-scan; no submodules; no LFS
(`.gitattributes` marks binaries explicitly, `git lfs ls-files` empty);
`SECURITY.md` exists and matches the copy-in model. Gaps: no Dependabot
config, CI actions pinned by major version only (`@v4`), `pnpm audit` not in
CI. All P2 for a solo project; none blocks launch.

### F-09 — Dependencies — Unverified this pass, no stack upgrade advised
`package.json` files are pinned sensibly (pnpm 10.33.4 via `packageManager`,
Node >=22). Full `tsc`/vitest/`next build` re-run was not repeated locally
this session; CI's own run is the evidence and it currently fails at F-01
*after* tsc/lint/drift/tests/build pass (log shows 117 oxlint warnings,
0 errors; build route table complete). Fresh-clone install reproducibility:
Unverified until F-01 lands and CI is green end-to-end including smoke.

## Priority summary

| ID | Finding | Priority | State |
|---|---|---|---|
| F-01 | CI red on main (op-ph guard comment) | P0 | Implemented-failing |
| F-02 | Flag-derived favicon live | P0 | Blocked (logo decision) |
| F-03 | Timeless v1.3 election provenance | P0 | Blocked (maintainer/legal) |
| F-04 | v1.2-era history exposure | P1 | Blocked (same decision as F-03) |
| F-05 | og:image / robots / sitemap missing | P1 | Incomplete |
| F-06 | .gitignore .env, internal docs, branches | P1/P2 | Incomplete |
| F-07 | Research sourcing, pattern draft duplication | P2 | Incomplete |
| F-08 | Dependabot, action pinning, audit in CI | P2 | Incomplete |
| F-09 | End-to-end green verification | P1 | Unverified (blocked by F-01) |

Full sequencing in `PUBLIC-READINESS-PLAN.md`; per-item evidence in
`LICENSING-AND-ASSET-INVENTORY.md`. Nothing here was remediated — Phase 01
is read-only by design.
