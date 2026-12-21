# Pilipinas-Interface — Prioritized Implementation Plan (Post-Audit)

**Date:** 2026-12-19 · **Gate:** nothing below starts until the owner reviews the five audits and approves this plan (Public-Readiness §11–12). Owner decisions are marked ◆.

## P0 — Required before public release (visibility flip)

### P0-1 Timeless fonts — investigated; Option A recommended (2026-12-19)
- **Problem:** Tracked license is v1.2 (bans public-repo placement); official current v1.3 expressly permits public-repo distribution as part of a work with the contract copy. Full evidence: `docs/audits/TIMELESS-FONT-LICENSING-AUDIT.md`.
- **Change (◆ owner approval of Option A):** re-download the family from timeless.co under v1.3, replace `LICENSE.pdf` (+ README if changed), add ATTRIBUTION line. No code/token changes. Option B (untrack+gitignore+conditional loading) is documented as fallback; untracking alone is insufficient (history since `02f7fc8`, build-time font requirement).
- **Verification:** license text in-repo reads v1.3; `npx next build` passes; live site typography unchanged.
- **Files:** `apps/site/assets/fonts/timeless/`, `ATTRIBUTION.md`.

### P0-2 Font license inventory completion
- **Problem:** Geist Mono, Geist Serif, Inter have no tracked license text; none of the 13 families appear in `ATTRIBUTION.md`.
- **Change:** Add license texts (from upstream family repos) + one inventory table in `ATTRIBUTION.md`.
- **Verification:** every `assets/fonts/*/` dir contains a license file; table covers all 13 + Google-loaded Newsreader/JetBrains Mono.
- **Files:** `ATTRIBUTION.md`, `apps/site/assets/fonts/{geist-mono,geist-serif,inter}/`.

### P0-3 ◆ Confirm license choice + copyright line
- **Problem:** MIT is already in place and detected by GitHub, but was never explicitly re-confirmed for public release; PSGC regions-list terms unverified.
- **Change:** Owner confirms MIT (or picks Apache-2.0/split per OPEN-SOURCE-READINESS §A) and PSA regions-list republication basis. Record the decision in `ATTRIBUTION.md`.
- **Files:** `LICENSE`, `ATTRIBUTION.md`, root + `apps/site/package.json`.

### P0-4 Repo identity + visibility flip
- **Problem:** Repo is private; description/topics empty; no tags; GitHub homepage points at vercel.app.
- **Change:** Set description (positioning one-liner), topics, homepage; add issue templates (bug + feature-with-admission-sentence) and ~6 labels; check branch protection requires CI; tag `v0.1.0`; flip to public; confirm first CI run + one external smoke-install against the public registry URL.
- **Verification:** `gh repo view` shows `isPrivate:false`, description/topics set; `npx shadcn@latest add @pilipinas/button` succeeds from a scratch project against the live URL.
- **Files:** GitHub settings, `.github/ISSUE_TEMPLATE/*`, `CHANGELOG.md` (head entry + fix stale test count 28→68).

### P0-5 `.editorconfig` + `.gitattributes` sanity
- **Problem:** No `.editorconfig`; CRLF is a Windows-repo hazard.
- **Change:** Add `.editorconfig` (utf-8, lf for code/md, 2-space); confirm `.gitattributes` covers `*.md *.tsx *.ts *.json *.css`.
- **Verification:** `git diff --check` clean after a touch-edit.

## P1 — Important before announcement (not before flip; flip can precede announcement by days)

### P1-1 ◆ Resolve admission-sentence audience (positioning D1)
- **Problem:** `CONTRIBUTING.md:9` gates on public-service need; strategy §5 primary audience is independent devs/small teams. Both can't be the gate.
- **Change:** Owner picks (recommendation: strategy's builder-first test, public-service as strongest example). Edit `CONTRIBUTING.md` + `SKILL.md` rule 6 + PR template hint in one commit.
- **Verification:** `npm run check:drift` (SKILL.md inventory unchanged, text-only); grep shows one test everywhere.

### P1-2 ◆ Canonical domain decision + sweep
- **Problem:** Strategy doc says `pilipinas.harv.computer`; all code/copy say `pilipinas-interface.vercel.app`. Both resolve today.
- **Change:** Owner picks one. If harv: sweep `README.md`, `SKILL.md`, `package.json`×2, get-started/registry/skills pages, add `metadataBase` + OG metadata in `app/layout.tsx`. Keep the other as redirect/alias at the DNS/Vercel level.
- **Verification:** `curl` both domains; registry add-command from a fresh project works against canonical.

### P1-3 Homepage + README alignment (positioning D2/D6)
- **Problem:** First screen reads as "another component library"; no audience, maturity, or architecture story.
- **Change:** Homepage: add audience line + reuse Get Started's layer diagram + status line ("Early · independent · MIT"). README: architecture overview (small), links to Patterns/Systems/Research, screenshot optional. Apply maturity vocabulary uniformly (kill "agent-native" lede on Skills page → Levels 1–3 language; fix "milestone M5" reference).
- **Verification:** `npx next build`; drift guard unaffected (copy-only); owner eyeballs first screen cold.

### P1-4 `DOCS_PAGER` completeness
- **Problem:** Skills/MCP pages are in sidebar groups but absent from `DOCS_PAGER`/`DOCS_TITLES` (`lib/docs-nav.ts:116-133`).
- **Change:** Append Skills → MCP to pager after Registry; add titles entries.
- **Files:** `apps/site/lib/docs-nav.ts`. **Verification:** pager renders on both pages; build passes.

### P1-5 Patterns source-of-truth cleanup
- **Problem:** `content/patterns/forms/*.mdx` (4 drafts, unwired) duplicate the TSX pattern pages; `content/experiments/.gitkeep` empty.
- **Change:** Declare MDX draft-source status in `content/patterns/README` (mirroring research's footer-credit convention) or remove; delete empty experiments scaffold per `docs/backlogs/initial-vision.md:68`.
- **Verification:** no live route changes; build passes.

### P1-6 Research claims hygiene
- **Problem:** Quantitative claims trace to draft notes, not primaries; RA 12254 absent while strategy promises it.
- **Change:** Either add primary citations (PSA/DICT/DataReportal) to the 5 research pages or soften numerals to ranges-with-source-note; add an RA 12254 research note *or* remove it from public roadmap copy. Owner chooses depth.
- **Files:** `apps/site/app/research/*/page.tsx`, `content/research/*.mdx`.

## P2 — Valuable follow-up (post-launch, pre-article ideally)

### P2-1 Controlled agent experiment (Demo 4)
- **Problem:** The agentic thesis (§12) is unmeasured; article §6 needs either evidence or an honest "future work" frame.
- **Change:** One representative task (suggested: scholarship intake slice) × 2 conditions (generic vs SKILL.md+docs), scored on strategy §12's table, published as a `docs/` research note — failures included.
- **Verification:** note exists with both artifacts + scores; claims updated to match outcomes.

### P2-2 External-builder smoke test
- **Problem:** Zero validation by anyone but the author (Risk 7).
- **Change:** 2–3 independent devs run Discover→Install→Implement from README alone; log every stumble as issues/doc fixes.
- **Verification:** session notes; P1-class doc fixes merged.

### P2-3 Accessibility automation
- **Problem:** A11y is taught (foundations page) and interaction-tested (~10 components) but not CI-enforced.
- **Change:** axe-core via vitest-axe on the tested components first; expand deliberately, not big-bang.

### P2-4 CI hardening (cheap)
- `pnpm audit` job; dependabot (weekly npm + actions); reconsider `@v4` pinning posture once.

### P2-5 `llms.txt` + machine-readable entry
- Small static file pointing agents at SKILL.md, registry.json, docs sitemap. Only after P1-3 copy settles (it quotes them).

### P2-6 PROJECT.md/PHILOSOPHY.md/PHASES.md reconciliation
- **Problem:** Brief §02 assumes these exist; they don't (role split across AGENTS/backlogs/vision).
- **Change:** Owner decides: create thin pointer-docs or formally retire the names from all briefs/templates. Low urgency, high confusion-reduction.

## Deferred (explicitly, with reasons)

| Item | Why deferred |
|---|---|
| MCP server | MCP page's own reasoning stands; no concrete need yet (strategy §6.6) |
| More Systems (PhilSys, PhilHealth, Pag-IBIG, LTO, DFA, DSWD profiles) | Profiles exist; building them pre-validation violates Risk 1 (breadth) — OP PH must prove the inheritance story first |
| Component-count expansion | Against §13 priorities; admission rule governs |
| npm package distribution | Copy-in is the product (§6.5); revisit only on demonstrated demand |
| `packages/themes` resurrection | Orphaned local `dist/` only; workspace correctly `apps/*`-only. Delete locally whenever; don't revive without a use case |
| Trademark filing/guidelines | Only if name misuse appears; MIT already withholds trademark rights by default |

## Suggested execution order for the owner

1. Review audits → decide ◆ items (P0-1 fonts, P0-3 license, P1-1 audience, P1-2 domain).
2. P0-2 + P0-5 (an hour) → P0-4 flip + tag (one sitting, with verification).
3. P1-3/P1-4/P1-1/P1-2 sweep (one PR) → announcement-ready.
4. P2-1 experiment (optional but transformative for the article) → write article from TECHNICAL-ARTICLE-BRIEF.
5. P2-2/P2-3/P2-4 in normal maintenance rhythm.

**Explicit non-goals for this tranche:** no new components, no MCP, no site redesign, no license change without P0-3's confirmation step, no claims beyond the evidence tables above.
