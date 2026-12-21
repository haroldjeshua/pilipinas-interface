# Timeless Font Licensing — Audit Report

**Date:** 2026-12-19 · **Mode:** read-only investigation (this report is the only write; no files removed, history untouched, live site untouched)
**Question:** can the Timeless `.woff2` files tracked in this repo remain there when the repository becomes public — without redistributing fonts outside their license?

## Bottom line

**Yes, conditionally — but not under the license version currently in the repo.** The tracked copy carries **v1.2**, which bans public-repository placement. The current official license is **v1.3**, which expressly permits exactly this use (fonts distributed as part of a work, including in its public repository, with a copy of the contract). The compliant path is to **re-obtain the files from timeless.co under v1.3 and replace the license text** — not to untrack the files (untracking alone fixes nothing: build breaks without them, and git history still contains them). Details and the fallback plan for the untrack approach are below for the owner's review.

## 1. Current font assets and locations

All Timeless assets live in one directory; there are no other tracked copies anywhere in the repo (verified by `git ls-files`):

`apps/site/assets/fonts/timeless/` — 17 tracked files, ~1.24 MB:

| Kind | Files |
|---|---|
| License | `LICENSE.pdf` (Timeless Free Font License **v1.2**, 18 Sep 2026), `README.txt` ("Timeless 1.094") |
| WOFF2 binaries (15) | `TimelessSansVF.woff2`; 12 × `TimelessSans-Sans{Light,Regular,Medium,Semibold,Bold,Black}{,Italic}.woff2`; `TimelessSerifVF.woff2`, `TimelessSerifItalicVF.woff2` |

- **Formats:** WOFF2 only — no OTF/TTF/WOFF tracked, no converted variants elsewhere.
- **Use:** every file is referenced exactly once, all from `apps/site/app/layout.tsx` (`timelessSans` statics, `timelessSerifVF`, `timelessSansVF` via `next/font/local`). No dead font files.
- **No leakage paths:** no references in `apps/site/public/`, `components.json`, `next.config.ts`, registry JSONs, or build scripts (`git grep` — empty). The registry (`@pilipinas/*`) does not ship these fonts.
- **Tokens:** `--font-sans/display/serif` in `app/globals.css` `@theme` already stack `var(--font-timeless-*), "Timeless Sans/Serif", ui-sans-serif/ui-serif, system-ui`. Runtime fallback exists today; only *build-time* loading (next/font/local) hard-requires the files.

## 2. Applicable license version — v1.2 (in repo) vs v1.3 (official)

Official source compared: https://www.timeless.co/type/license (fetched 2026-12-19) — **v1.3 · 24 October 2026**. The repo's PDF is **v1.2 · 18 September 2026**. Per both versions' §8.4, the version that came with a copy governs that copy; **v1.3 adds**: *"…unless you choose to follow a later version instead."* v1.2 contains no such election clause. So v1.3 does **not automatically** apply to the already-obtained files — but a fresh download from timeless.co obtains them under v1.3 directly, which removes the question entirely.

| Term | v1.2 (tracked) | v1.3 (official) |
|---|---|---|
| Embed in website/app | ✅ §5.3 (files delivered only as part of the work) | ✅ §5.3 |
| Distribute in a **public git repository** as part of a work | 🔴 §6 bans "public repository" outright | ✅ §5.3 explicitly: "such as in its code repository (**public or private**), a template or theme, or an npm package" |
| Condition | — | §5.5: include a copy of the contract wherever font files are passed on |
| Redistribute fonts on their own (font service, collection, download site) | 🔴 | 🔴 (still banned; repo whose *sole purpose* is distributing them included) |
| Sell / modify / rename / AI-train | 🔴 | 🔴 (unchanged) |

Our situation matches v1.3's permitted case precisely: the fonts are part of a work (the docs site), the repository's purpose is the design system (not font distribution), and the contract already travels with the files.

## 3. Recommended repository changes (for owner approval — none made)

**Option A — Re-obtain under v1.3, keep tracked (recommended).**
1. Download the Timeless family fresh from timeless.co (current release; confirm filenames match the 15 tracked `.woff2`).
2. Replace `LICENSE.pdf` with the v1.3 contract text (keep it beside the fonts — §5.5 requires the copy to accompany them) and update `README.txt` if the new bundle differs.
3. One-line entry in `ATTRIBUTION.md`: Timeless (Timeless Free Font License v1.3, © Timeless Ventures Pvt Ltd) — fonts included as part of the site work; get them from timeless.co.
4. No code, token, or build changes. Typography preserved 100%; contributors build out of the box.

**Option B — Untrack + gitignore (evaluated; not recommended alone).**
`git rm --cached apps/site/assets/fonts/timeless/*.woff2` + `.gitignore` entries would stop *future* redistribution, but: (a) git history from commit `02f7fc8` still contains all 15 binaries — a public flip exposes them anyway, and true removal requires history rewrite (excluded without approval); (b) `next/font/local` fails the build when files are absent, so it additionally requires conditional font loading in `app/layout.tsx` (exists-check → fall back to the already-vendored OFL Inter/Geist faces) and a deployment-side file injection for Vercel. It preserves token *names* but degrades every contributor/CI build that lacks local files. Documented here as the contingency if the owner prefers maximal caution **and** approves history cleanup.

Either way: **do not remove Timeless from the live website.** Embedding as part of the deployed work is permitted under both versions; the live site serves the fonts from `_next/static/media` (verified 2026-12-19), which is embedding, not standalone distribution.

## 4. Required local developer setup

- **Option A:** none. Files + contract are tracked; clone → build works.
- **Option B (if chosen):** download from timeless.co, place the `.woff2` files in `apps/site/assets/fonts/timeless/` (gitignored), keep a copy of the license locally; builds without them fall back per §3B. README/CONTRIBUTING would need a "Fonts (optional, local)" section saying exactly this, with the timeless.co link.

## 5. Git history and deployment cleanup (reported separately; no action taken)

- **History:** all 17 files entered in a single commit — `02f7fc8 feat(typography): Editorial set…` (2026-12-12). Never present in `public/` or `dist/` in any commit (checked `--all --name-only`). No other branches touch the directory.
- **Implication:** untracking (Option B) does **not** purge history. If that route is chosen, cleanup means a history rewrite (e.g. git-filter-repo) or a fresh public repo — both need explicit owner approval and are out of scope here.
- **Deployment assets:** none tracked. `.next/` build output (which embeds hashed font copies) is gitignored and local-only; the Vercel deployment serves fonts as embedded site assets (permitted). Nothing to clean.

## 6. Remaining uncertainties

1. **Provenance of current binaries:** filenames/sizes match the official woff2 set in `README.txt`, but there is no checksum from timeless.co in-repo to prove the tracked files are unmodified official files vs. embedding conversions. Option A's fresh download resolves this.
2. **Election scope:** whether v1.3's "choose a later version" clause retroactively blesses the existing v1.2-obtained files is untested. Option A sidesteps it; a one-line confirmation email to hello@timeless.co would remove all doubt (recommended as belt-and-braces, not a blocker if re-downloaded).
3. **§5.5 mechanics:** v1.3 requires the contract copy to accompany forwarded files — satisfied by keeping `LICENSE.pdf` in the same directory and in `ATTRIBUTION.md`. Whether GitHub's license detection needs the text in a root-adjacent location is cosmetic, not legal.
4. **AI-training clause (§6, both versions):** recipients are bound by the same terms when they receive fonts via the repo; nothing further for us to do, noted for completeness.
5. Governing law is India (Chennai courts) in both versions — noted, not actionable here. This report is an engineering audit, not legal advice.

## Decision recorded alongside this audit (2026-12-19)

- **License:** keep **MIT** for the project (owner-confirmed).
- **Admission audience:** **builder-first** (amend CONTRIBUTING + SKILL.md; public-service as strongest example).
- **Canonical domain:** **pilipinas.harv.computer** for launch; a dedicated domain (e.g. pilipinas-interface.com) planned later.

**Next step:** owner approves Option A (or B) → implementation is a small, isolated change set (font files + license text + ATTRIBUTION line, then the usual drift/tsc/build verification).
