# Pilipinas-Interface — Repository Audit

**Date:** 2026-12-19 · **Branch:** `main` @ `4d30d9e` · **Mode:** read-only audit (this file set is the only write)
**Strategic reference:** *Product Positioning & Critical Review* v1.0 · *Public Readiness & Open-Source Preparation*
**Method:** file inspection, `git ls-files` (471 tracked), `gh repo view`, live-domain probes, and the full local verification set.

## Verdict in one line

The engineering core is unusually ready for public inspection; the public surface (positioning, canonical domain, repository identity, license inventory completeness) is not yet aligned with the strategy documents.

## What was verified by execution (2026-12-19, this machine)

| Check | Result |
|---|---|
| `npm run check:drift` (`apps/site`) | Pass — 41 registry items, 35 component pages, 41 skill names |
| `npx tsc --noEmit` | Pass |
| `npx oxlint . --config ../../.oxlintrc.json` | Pass with advisory design-rule warnings only (recorded pilot; see `docs/backlogs/lint-pilot.md`) |
| `npx vitest run` | Pass — 19 files / 68 tests |
| `npx next build` | Pass — incl. `/systems/op-ph` SSG, patterns, research |
| CI (GitHub, last 3 runs on `main`/PRs) | All success; includes rebuilt-registry diff check + fresh-project smoke-install of **every** registry item (`.github/workflows/ci.yml`) |
| Live domains | `https://pilipinas-interface.vercel.app` → 200; `https://pilipinas.harv.computer` → 200 |

## Architecture as-is

```
pilipinas-interface/ (pnpm + turbo, node>=22, pnpm 10.33.4 pinned)
├─ apps/site/                 Next.js 16 docs site AND registry source of truth
│  ├─ app/                    routes: / · /docs (foundations+components+resources)
│  │                          /systems · /patterns · /implementation · /research
│  ├─ components/ui/          41 component sources (+19 test files overall)
│  ├─ components/systems/     OP PH entry/scenes, SystemTheme, gallery
│  ├─ lib/                    docs-nav, component-catalog/guidance/contracts,
│  │                          preferences, psgc-regions, systems/ (8 profiles)
│  ├─ hooks/                  shared runtime shipped via @pilipinas/core
│  ├─ scripts/                build-registry.mjs · check-drift.mjs · smoke-install.mjs
│  ├─ public/r/               41 generated registry JSONs (never hand-edited)
│  └─ assets/fonts/           13 font families, per-family license files/none
├─ content/                   research + pattern MDX drafts (status: draft, source-not-rendered)
├─ docs/                      backlogs/, systems/op-ph/, vision/ (decision record)
├─ SKILL.md                   agent skill (root; drift-checked against registry)
└─ .github/workflows/ci.yml   registry-sync + lint/types/tests/build + smoke-install-all
```

Findings:

- **Foundations** — 12 pages under `app/docs/foundations/` (get-started, colors, typography, icons, spacing, layout, radius, shadows, accessibility, states, motion, expressions) driven by `lib/docs-nav.ts` as single IA source. Semantic tokens live in `app/globals.css` per `AGENTS.md`. This is the strongest layer.
- **Components** — 35 documented pages for 41 registry items (some items are patterns/themes/core, not component pages — drift guard knows the difference). Per-page guidance/contracts feed agent context (`lib/component-guidance.ts`, `component-contracts.ts`, `page-context.ts`).
- **Patterns** — 3 live routes (`ph-address-input`, `government-id-input`, `official-receipt`); 2 are registry items, receipt is a composition (Card+Table+Badge). `content/patterns/forms/*.mdx` (4 files) are unwired draft sources — the app versions are hand-built TSX demos. Two sources of truth. (P1)
- **Systems** — routing is correctly gated: only `op-ph` is in `ACTIVE_SYSTEM_SLUGS` (`lib/systems/index.ts`); the other 6 profiles render as href-less coming-soon cards. OP PH entry page carries "Independent exploration" + "In progress" badges and sources every external claim (`components/systems/op-ph-entry.tsx`); the study page (`app/systems/[slug]/study/page.tsx`) explicitly disclaims affiliation/endorsement/seals. This layer matches the strategy well.
- **Implementation** — 2 real flows (scholarship-application = 11 registry items; pilipinas-gov, badge "Under construction") + 2 honestly-labelled "Soon" non-clickable cards (`app/implementation/page.tsx`).
- **Research** — 5 notes under `app/research/`, re-authored from `content/research/*.mdx` drafts (each app page credits its draft source). Labelled "Internal field notes, not community consensus" — good honesty. Weakness: quantitative claims (device shares, bandwidth) trace to a draft note, not to cited primary sources; no RA 12254 / E-Governance Act treatment anywhere in repo (grep: zero hits in `content/` and `app/`). (P1/P2)
- **Agent layer** — `SKILL.md` (root) is real and drift-checked; Skills page claims "agent-native by design" (overclaim vs strategy §7); MCP page is exemplary honest ("Under evaluation… Do not plan around a server"). No `llms.txt`, no MCP server, no controlled agent experiment anywhere (grep-confirmed).

## Website review (per section)

| Section | Evidence | Gap |
|---|---|---|
| Homepage (`app/page.tsx`, 42 lines) | Name + 1-sentence description + Get started / Browse components CTAs | No audience, no why-PH-first, no foundations→systems story, no maturity/experimental labelling, no agent distinction. Undersells the actual architecture. |
| Docs | Strong IA (`docs-nav.ts`), working install commands, pager/sidebar from one map | `DOCS_PAGER` omits Skills/MCP pages (they're in sidebar groups but not pager/titles lookup) |
| Systems | Correct gating + disclaimers | None material |
| Patterns | Real demos, research-first copy | Draft MDX vs TSX duplication |
| Implementation | Honest Soon cards | "11 registry items" claim is hand-written copy — drift guard does not check it |
| Research | Honest framing | Unsourced quantitative claims; RA 12254 absent |
| Root metadata (`app/layout.tsx`) | Title/description/icons/manifest set | No `metadataBase`; no OG/Twitter cards; description ≠ strategy positioning; canonical domain unresolved (below) |

## Repository hygiene

- `.gitignore` is correct: `node_modules/`, `.next/`, `dist/`, `.turbo/`, `*.tsbuildinfo`, `*.log` — the stray `apps/site/dev-server.*.log`, `tsconfig.tsbuildinfo`, and orphaned `packages/themes/dist/**` (no `src/`, no `package.json`; workspace is `apps/*`-only since the glob cleanup in CHANGELOG) are **untracked local debris, not repo defects**. Safe to delete locally; nothing to fix in git.
- Generated `public/r/*.json` are committed **and** CI-verified rebuilt-equal — correct for a registry that must install from a static host.
- Absent (repo-wide): `.editorconfig`, `.npmrc`, `CODEOWNERS`, dependabot config, issue templates, `vercel.json` (deploy config lives, unverified, in the Vercel dashboard).
- `CHANGELOG.md` is stale in one load-bearing place: claims "11 files / 28 tests" — actual is 19 files / 68 tests. Also latest entry is dated 2026-12-13 while work continued to 12-18.
- `PROJECT.md`, `PHILOSOPHY.md`, `PHASES.md` (named in the Public-Readiness brief §02) **do not exist** in this repo. Their role is currently split across `AGENTS.md`, `SKILL.md`, `docs/backlogs/initial-vision.md`, `docs/vision/*`, `docs/PIVOT-2026-11-16.md`. Not a defect per se — but the brief's reading list should not be quoted publicly until resolved. (P2 decision)

## Readiness scoring (brief §09 labels)

| Category | Label | Basis |
|---|---|---|
| Product identity | **Incomplete** | Strategy doc is clear; public copy (README/homepage/layout) still says "component library flavour" — see PRODUCT-POSITIONING-AUDIT |
| Homepage | **Needs refinement** | Accurate but minimal; misses audience/why/maturity |
| Documentation | **Ready** (minor: pager gap) | 12 foundation + 35 component pages, drift-guarded |
| Architecture | **Ready** | Foundations/Components/Patterns/Systems/Implementation separation is real in code |
| Implementation/adoption | **Ready** | Registry + smoke-install-all in CI is the strongest asset |
| Repository hygiene | **Needs refinement** | Clean tree; missing issue templates/CODEOWNERS/editorconfig; stale CHANGELOG test count |
| Licensing | **Needs refinement** | MIT present + upstream attribution good; font inventory incomplete — see OPEN-SOURCE-READINESS |
| Attribution | **Needs refinement** | Fluid/Keyline/@daypicker covered; fonts (Geist Mono/Serif, Inter, Timeless, Google-loaded Newsreader/JetBrains Mono) not inventoried |
| Contributions | **Ready** (narrow) | CONTRIBUTING + PR template are real and enforced by CI; admission rule contradicts strategy audience (positioning audit) |
| Security | **Ready** | `SECURITY.md` specific to copy-in model; advisory-reporting path |
| Agent readiness | **Needs refinement** | SKILL.md + per-page context = solid L1–L3; "agent-native" copy overclaims; no L4–L5 experiment evidence |
| Evidence | **Needs refinement** | Demos 1–3, 5 demonstrable; Demo 4 (agent experiment) does not exist |
| Public communication | **Incomplete** | Repo is private; GitHub description/topics empty; canonical domain split |

## Blocker-grade facts (for the roadmap)

1. **The GitHub repository is private** (`gh repo view`: `"isPrivate":true`, description `""`, topics `null`, homepage = vercel.app). Nothing about "open-source publication" has happened yet at the platform level. Owner decision + flip, after P0 license/inventory items.
2. **Canonical domain is split**: strategy doc says `pilipinas.harv.computer`; every code/docs/README/package reference says `pilipinas-interface.vercel.app`. Both resolve 200 today (presumably both pointed at the same Vercel project). Registry URLs are hardcoded in docs copy + `SKILL.md`; picking the canonical domain post-launch means editing the public install command everywhere. Decide before announcement. (Owner decision, P1-before-announcement but cheap now.)
3. **No tags/releases** (`git tag` empty) — fine pre-launch; first public version should get a tag + CHANGELOG head entry.
