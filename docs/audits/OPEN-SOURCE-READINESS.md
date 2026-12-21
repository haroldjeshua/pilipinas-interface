# Pilipinas-Interface — Open-Source Readiness Checklist

**Date:** 2026-12-19 · **Rule:** this document inventories and recommends; the license decision belongs to the repo owner. Nothing here was changed in the repo during the audit.

## A. License assessment — current state

| Fact | Evidence |
|---|---|
| A license **already exists**: MIT, `LICENSE` at root, "Copyright (c) 2026 Pilipinas Interface contributors" | `LICENSE`, `package.json:5`, `apps/site/package.json:5` |
| GitHub detects it | `gh repo view` → `licenseInfo.key: mit` |
| Upstream terms preserved | `ATTRIBUTION.md`: Fluid Functionalism (MIT ©2026 Micka Touillaud) for `components/ui/` + shared `lib/`/`hooks/`; Keyline icons (MIT) via slot map; `@daypicker/react` (MIT) ships with its own notice |
| Grants | Use, copy, modify, merge, publish, distribute, sublicense, sell — incl. commercial use and redistribution (code + registry copies) |
| Obligations | Include copyright + permission notice in copies/substantial portions — `ATTRIBUTION.md:7` correctly tells downstream users to preserve the upstream notice |
| Patent grant | **None** — MIT has no express patent license (Apache-2.0 would add one). Not a blocker; a tradeoff to record |
| Trademark | **None** — MIT grants no rights to the name/logo "Pilipinas Interface". If the owner cares, that's a separate trademark guideline, not a LICENSE edit |
| Docs/design-assets split | Single MIT covers everything in-repo by default. No separate docs license (cf. CC-BY for docs) — acceptable if intended; decide explicitly |

**Options for the owner (recommendation first, decision theirs):**

1. **Keep MIT (recommended).** Matches upstream Fluid/Keyline/`@daypicker` (no compatibility friction), matches the copy-in model (recipients already receive source + notices), maximally permissive for the stated audience. Action needed is *confirmation*, not change: confirm the copyright line and that all in-repo assets are the owner's to license (see §B gaps first).
2. **Apache-2.0.** Adds express patent grant + NOTICE file mechanics. Better if institutional adoption (agencies/enterprises) becomes a goal; worse fit with the MIT upstream chain and copy-in simplicity. Switching would also require re-noticing every adapted file's provenance.
3. **Split licensing** (MIT code / CC-BY-4.0 docs+research / assets as-is). Cleaner for research reuse; adds contributor friction and per-directory notice complexity. Only if research is meant to be quoted/republished freely.

**Not a lawyer; not legal advice.** If agency/enterprise adoption becomes a real goal, a one-hour IP review is the right spend before release, not after.

## B. Attribution & provenance inventory — gaps found

| Asset | License file in repo? | In `ATTRIBUTION.md`? | Action |
|---|---|---|---|
| Fluid Functionalism source | n/a (upstream) | ✅ full notice | None |
| Keyline icons (`@keyline-icons/react`) | ships with npm pkg | ✅ named MIT | None |
| `@daypicker/react` | ships with npm pkg | ✅ named | None |
| Base UI, Motion, CVA, clsx, tailwind-merge, sugar-high, Next, React | ships with npm pkgs | ❌ (normal — npm notices suffice) | Optional THIRD-PARTY note |
| **Geist** (geist/) | ✅ `OFL.txt` | ❌ | Add to inventory |
| **Geist Mono** (geist-mono/) | ❌ **none tracked** | ❌ | Locate OFL text (same family license) and add |
| **Geist Serif** (geist-serif/) | ❌ **none tracked** | ❌ | Same |
| **Inter** (inter/) | ❌ **none tracked** | ❌ | Add OFL |
| Inter Display, Allo, Cormorant, Helix Mono, Paper Mono, Redaction, Cormorant | ✅ per-family OFL/LICENSE.txt | ❌ | Inventory line each |
| **Timeless** (layout default faces!) | ✅ `LICENSE.pdf` read 2026-12-19; official v1.3 compared — see `docs/audits/TIMELESS-FONT-LICENSING-AUDIT.md` | ❌ | Tracked v1.2 bans public-repo placement; official **v1.3 expressly permits** distribution in a public repository as part of a work (with contract copy). Recommended: re-obtain files under v1.3 + replace license text. Untracking alone doesn't help (history + build) |
| Newsreader, JetBrains Mono | loaded via `next/font/google` at build (not vendored) | ❌ | Inventory line (SIL OFL for both, verify) |
| PSGC data (`lib/psgc-regions.ts`) | n/a — consumer-injected PSA data, only region list bundled | ✅ credited to PSA master list | Confirm PSA republication terms for the regions list |
| OP PH imagery/content | No seals/stock (by design, entry page) | links to op-proper.gov.ph | Keep "no official branding" rule; fine |

Also: `ATTRIBUTION.md` says icon work is MIT — verify Keyline's current terms match that claim at release time (owner check, 5 min).

## C. Repository platform state (GitHub)

| Item | State | Needed |
|---|---|---|
| Visibility | 🔴 **private** | Owner flip to public — after §B Timeless check |
| Description | empty | 1 line (positioning audit's recommended sentence) |
| Topics | null | e.g. `design-system, react, shadcn, registry, philippines, accessibility, tailwindcss` |
| Homepage URL | vercel.app | Align with canonical-domain decision |
| Releases/tags | none | Tag `v0.1.0` (or owner's versioning) at public flip; CHANGELOG head entry |
| Issue templates | ❌ none (only PR template) | Bug + feature/admission-sentence templates — the admission sentence makes a *great* feature template |
| Labels | GitHub defaults only | Add ~6 project labels (component, pattern, docs, accessibility, agent-context, good-first-issue fits admission model) |
| CODEOWNERS | ❌ | Optional at this size; skip unless contributors appear |
| Discussions | unverified in audit | Enable or not — decide; don't leave ambiguous |
| Branch protection on `main` | unverified in audit | Owner checks Settings → should require CI (it exists and is fast, ~3 min) |

## D. Contribution / conduct / security — current state

- `CONTRIBUTING.md` ✅ real (admission rule, setup, PR checklist, smoke-install acceptance). **One fix:** admission sentence audience (positioning D1). Also add: how to run the *full* verification set from a clean clone (currently split between README/CONTRIBUTING/PR template), expected review turnaround honesty ("best effort, single maintainer" if true).
- `CODE_OF_CONDUCT.md` ✅ exists, short, enforceable-sounding without inventing a foundation. Reporting path says "privately to the repository maintainer through GitHub" — name an actual contact route (GitHub username is implicit; fine, but say it). Acceptable as-is for v0.1.
- `SECURITY.md` ✅ specific and correct for copy-in model (fix on `main` → regenerate → consumers re-add). Private reporting via GitHub advisories URL. Supported versions: "latest on main" — honest. Keep.
- PR template ✅ references the real checklist. Keep.

## E. Dev-setup reproducibility

Verified locally 2026-12-19: clean commands all pass (drift/tsc/oxlint/vitest/next build — see PUBLIC-READINESS-AUDIT). Gaps for a stranger:

1. `pnpm dev` at root runs turbo but only `apps/site` exists as a workspace app — works, but README should say the site is the app.
2. No `.editorconfig` — trivial add, prevents CRLF churn (repo already has `.gitattributes`; check its contents cover `*.md`/`*.tsx`).
3. Node/pnpm versions are pinned in root `package.json` (`engines`, `packageManager`) ✅ — a stranger with corepack gets the right toolchain. Say so in README (one clause).
4. Circa-fix: `docs/audits/*` (this set) is new — verify no lint rule breaks on markdown (oxlint targets code; fine).

## F. CI / quality gates — baseline assessment

Current CI (`.github/workflows/ci.yml`) is **above** the needed baseline: registry-rebuild diff check, tsc, oxlint, drift, vitest, next build, then full smoke-install. Gaps worth naming (all P2):

- No `pnpm audit` job (CHANGELOG says audit was clean once — make it continuous, cheap).
- No accessibility automation (axe/pa11y) — foundations page teaches a11y but nothing enforces it in CI. The honest v0.1 position: tests cover keyboard/interaction for ~10 interactive components; full a11y CI is roadmap.
- No dependabot — version pins are exact in places; monthly dependabot PRs would fit the single-maintainer reality better than silence.
- Actions pinned by major version (`@v4`) — acceptable; note supply-chain posture in one line if the owner cares.

## G. Pre-publication checklist (owner-executable order)

1. Read Timeless `LICENSE.pdf`; confirm public redistribution. If no → swap default faces or exclude+fetch-at-build. **Blocker.**
2. Add missing font license texts (Geist Mono, Geist Serif, Inter) + one `ATTRIBUTION.md` inventory table covering all §B rows.
3. Confirm MIT (or choose §A option 2/3) + copyright line + PSGC regions-list terms.
4. Decide canonical domain (`pilipinas.harv.computer` vs `vercel.app`) — if harv: sweep README/SKILL/docs copy/package homepage/metadataBase in one PR.
5. Decide admission-sentence audience (positioning D1) — edit CONTRIBUTING + SKILL rule 6 together.
6. GitHub: description, topics, homepage, issue templates, labels; check branch protection + Discussions setting.
7. Tag `v0.1.0`, CHANGELOG head entry ("Initial public release"), fix stale test count.
8. Flip visibility. Switch repo → watch first CI run + one external smoke-install from the public URL.
