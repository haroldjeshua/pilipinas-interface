# Pilipinas-Interface — Product Positioning Audit

**Date:** 2026-12-19 · **Against:** *Product Positioning & Critical Review* v1.0 (2026-12-19)
**Question:** does the public surface say what the strategy says the product is — and can the repo prove it?

## Current public positioning (what a stranger reads today)

| Surface | Claim |
|---|---|
| Homepage (`apps/site/app/page.tsx:22-25`) | "an open-source design system for Filipino builders: accessible React components, shared tokens and docs, installed with the shadcn CLI and yours to own" |
| README | Same sentence + "Early" status; differentiator = copy-in registry + PSGC location-selector |
| Root metadata (`app/layout.tsx:144`) | "Foundations, components, and patterns for the Philippines, installed with the shadcn CLI" |
| Skills page (`app/docs/resources/skills/page.tsx:12`) | "agent-native by design" |
| Expressions page | PH-GOV palette "not an official government palette" (correct) |
| Systems index | "Independent proposals… No agency affiliation or endorsement implied" (correct) |
| `CONTRIBUTING.md:9` | Admission test: "Why would a **Philippine public-service or civic-flavored** Filipino product need this…?" |

## Alignment with the strategy — where they agree (preserve these)

1. **Independent, not official.** OP PH entry, study page, Systems index, and expressions pages all disclaim affiliation. Matches strategy §6.4/§10-Risk 6. Stronger than most concept projects.
2. **Copy-in over dependency.** README, Get Started, SKILL.md all teach "install source, own it" — matches hybrid adoption (§6.5) and is enforced by smoke-install CI.
3. **Foundations-first semantics.** Semantic tokens (`--surface-*`, `--fs-*`) are the documented contract; `--ph-*` scales are reference-only. Matches §6.1.
4. **MCP restraint.** The MCP page ("no server today… do not plan around one") is a model of strategy §6.6/§7 honesty — publishable as-is.
5. **Honest incompleteness in Systems/Implementation.** Coming-soon has no route; Soon cards are non-clickable. Matches §6.4 "do not create empty routes."

## Discrepancies (strategy vs repo — reported, not papered over)

### D1. Primary audience contradiction — the load-bearing one

- **Strategy §5:** primary = *independent developers and small product teams* (SaaS, marketing sites, internal tools, client projects). Public-service/civic = *secondary* (civic-tech builders).
- **Repo (`CONTRIBUTING.md`, `SKILL.md` rule 6):** admission is gated on *Philippine public-service or civic-flavored* need. A SaaS dashboard component arguably fails the repo's own admission sentence while being the strategy's primary audience.

One of these must win. Recommendation: **amend the admission sentence** to the strategy's test ("why would a Filipino builder's next release need this?"), keeping public-service as the strongest example, not the gate. This is an owner decision (style of the project's identity), flagged as P1-1 in the roadmap. Until decided, do not quote either version publicly as settled.

### D2. "Another UI library" framing persists publicly

Homepage/README/metadata lead with components+tokens. The strategy's central claim — *foundations → components → patterns → systems → implementation → agent context as one system* (§6, §18) — is demonstrable in the repo but invisible on the homepage and README. A visitor cannot distinguish PH-INT from a shadcn fork in the first screen. The architecture story exists only inside Get Started's "Four layers" diagram and Systems pages.

### D3. "Agent-native" overclaim (Skills page) contradicts the strategy's own maturity model

Strategy §7 defines agent-readiness as a 6-level progression to be *earned*, and §10-Risk 4 warns against marketing agent features. The Skills page lede claims the endpoint ("agent-native by design") while two clicks away the MCP page carefully denies it. Fix the lede to the defensible claim: structured, drift-checked context (SKILL.md + per-page agent briefs + smoke-verified installs) — Levels 1–3 demonstrable, 4–5 unproven.

### D4. Philippine relevance: real but unevenly evidenced

- **Proven in code:** PSGC cascade with consumer-injected PSA data and no-fabrication rule (SKILL.md rule 3; Combobox page: "no official API… never bundled"); government-ID pattern with per-type validation; bilingual label pattern; research notes on device/contrast/typography that visibly drove token decisions.
- **Asserted without primary citation:** research-page quantitatives (40–50% budget tier, bandwidth ranges, screen-size shares) trace to internal draft MDX (`content/research/*`, `status: draft`), not to PSA/DICT/DataReportal/etc. sources. Strategy §8/§10-Risk 2 requires documented findings — drafts don't meet that bar publicly yet.
- **Absent:** RA 12254 (E-Governance Act) and its IRR — the strategy's policy anchor (§8) — appear nowhere in the repo. Either research them into a note (with counsel-grade care: reference, not compliance claim) or drop them from public copy. Currently the strategy doc promises a research direction the repo hasn't started. (P2)

### D5. OP PH: strategy says "first system implementation"; repo says "in active design / five scenes / no live data"

These are compatible, but public copy must use the repo's honest version, not the strategy's aspirational one. The entry page already does this. Keep it that way in the article (see TECHNICAL-ARTICLE-BRIEF).

### D6. Maturity language is inconsistent

README: "Early." Homepage: no status. Systems: "In progress." Skills: "agent-native." Strategy §15 wants implemented-vs-experimental made visible. A single maturity vocabulary (e.g. the strategy's agent levels + per-surface status badges, which already exist as components) should be applied uniformly. (P1)

## Strongest defensible arguments (in evidence order)

1. **"A component is done when a clean project installs, type-checks, and builds it."** CI smoke-installs all 41 registry items into a fresh project on every push. Plus drift guard binding registry ↔ docs catalog ↔ SKILL.md. This is rare, real, and directly serves the strategy's Demo 5 (Implementation → Validation). Lead with this.
2. **Foundations→Systems without reskinning.** OP PH inherits shared foundations and adapts (type voices, register, scenes) with documented exceptions, disclaimer-forward. Demo 3 is showable today.
3. **Philippine context as engineering constraints, not theming.** PSGC no-fabrication + consumer-injected data; per-ID validation (never a uniform guess); bilingual labels; budget-Android baseline in research. Demo 2 (Components→Patterns) is showable.
4. **Agent context that is maintained like code.** SKILL.md is drift-checked against the registry it describes; per-component agent briefs are composed from the same catalog the docs render. This supports "structured context" (Levels 1–3) — and *only* that, until the controlled experiment runs.
5. **Copy-in ownership with per-item declared dependencies.** The adoption mechanic itself is the differentiator vs npm libraries for the stated audience.

## Unsupported / must-qualify claims

| Claim | Where | Status |
|---|---|---|
| "agent-native by design" | Skills page lede | Downgrade to §7 Levels 1–3 language |
| Research quantitatives | `app/research/*` | Cite primary sources or label as field estimates |
| "milestone M5" skills/MCP distribution | Skills page "What comes next" | No M5 exists in repo docs — remove or define |
| "11 registry items" (scholarship) | Implementation index | Hand-written; verify before republishing |
| CHANGELOG "28 tests" | `CHANGELOG.md:34` | Stale; actual 68 |

## Recommended public messaging (post-decision D1)

- **One-liner:** strategy §2's — "A Philippines-first design and implementation system for the next generation of digital builders." (Keep README's install sentence as the second line; it's technically excellent.)
- **Homepage adds (one screen):** audience ("for independent Filipino builders and small teams"), the four-layer diagram already built for Get Started, and a status line ("Early, independent, MIT — what's experimental is labelled").
- **Never claim:** official/endorsed/national-standard; "first agent-native"; production-proven; RA 12254 compliance. The repo currently claims none of these except the agent one — good baseline.
