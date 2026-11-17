# initial-vision — adoption ledger

Frozen source: branch `initial-vision`, commit `d8297c1` (2026-06-19 production tip of the pre-pivot site).
Nothing on `initial-vision` is copied wholesale into main. Each item below records disposition, destination, and status on **main**.

Dispositions: **Line now** (ported/shipped), **Ledger** (backlog for a later milestone), **Reference** (kept for reading; not ported), **Retired** (explicitly not adopting).

## Patterns (forms)

| Source (`content/patterns/forms/`) | Destination on main | Status |
|---|---|---|
| `ph-address-input.mdx` | `apps/site/components/ui/location-selector.tsx`; `apps/site/app/docs/patterns/ph-address-input/page.tsx` | **Line now** — `@pilipinas/location-selector` ships it; pattern doc live |
| `government-id-input.mdx` | `apps/site/app/docs/patterns/government-id-input/` | Ledger — M-patterns queue |
| `bilingual-field-labels.mdx` | `apps/site/app/docs/patterns/bilingual-field-labels/` | Ledger — M-patterns queue |
| `multi-step-service-flow.mdx` | `apps/site/app/docs/patterns/multi-step-service-flow/` | Ledger — feeds M4 implementation showcase |

Note: the old branch carried every pattern in two locations (`content/patterns/forms/*.mdx` and `apps/site/content/docs/patterns/*.mdx`). Main keeps **one** authoring source — the component plus its docs page — and the fumadocs copies are retired.

## Research notes (`content/research/`)

| Source | Disposition | Notes |
|---|---|---|
| `01-filipino-digital-context.mdx` | Ledger | Audience credibility; port during M6 |
| `02-color-contrast-outdoor.mdx` | Ledger | Citation backbone for urgency tokens and PH-GOV expression |
| `03-typography-filipino-english.mdx` | Ledger | Supports Inter/opsz choice; informs PH-GOV expression type pairs |
| `04-ph-address-structure.mdx` | Line now | Location Selector design + citations |
| `05-service-flow-ux.mdx` | Ledger | Supports multi-step-service-flow pattern |

## Themes (`packages/themes/`)

| Source | Disposition | Notes |
|---|---|---|
| Primitive palettes (Bughaw / Pula / Ginto) | Ledger | M3 — PH-GOV expression, opt-in only; never the default skin |
| Semantic `status`, `trust`, `urgency` | Ledger | M3 — PH-GOV expression; urgency cites research 02 |
| `sectors/agriculture`, `sectors/education`, `sectors/healthcare` | Ledger | M3 — opt-in sibling files for named sectors |
| `default-theme`, `theme.css`, brand provider | Reference | Do not adopt — Fluid is the default interaction skin; PH-GOV stays opt-in |
| Cultural themes (`baybayin` direction) | Reference | Values never implemented; 5 guardrail questions are the admission bar for any expression |
| `token-explorer.tsx`, `theme-showcase.tsx` | Reference | Port only if interactive expression preview is worth it (M3+) |
| `packages/themes` package boundary | Retired | Distribution stays hybrid registry/source, per pivot decision #5 |

## Future (`apps/site/content/docs/future/`)

| Source | Disposition | Notes |
|---|---|---|
| `open-ideas.mdx` | Ledger | Port selectively into `/docs/resources` (or a Roadmap & ideas page) when it opens |
| `wishlist.mdx` | Ledger | Unread line-by-line in this pass; read during M3 |
| `potential-packages.mdx` | Ledger | Package candidates; all subject to registry-first decision #5 |
| `rfcs.mdx` | Reference | Adopt process only when first external PR arrives |

## Root docs

| Source | Disposition | Notes |
|---|---|---|
| `BACKLOG.md` (companion ideas: tipong-pinoy, arkibo, gawa; sector patterns; research stubs) | Ledger | Its tagging convention ([companion]/[pattern]/[research] × [parked]/[watching]/[someday]) is worth reusing verbatim |
| `OPEN_IDEAS.md` | Retired | Redirect stub on main already; canonical lives in docs |
| `COMPASS.md` | Reference | Do not port literally (stale stack claims); the aims-keep-steering shape is agreed |
| `PROJECT.md`, `PHILOSOPHY.md`, `PHASES.md`, `THEMES_PHASE.MD` | Reference | Superseded by `docs/PIVOT-2026-11-16.md`; read only for intent |

## Contribution paths (`apps/site/content/contributing/`)

| Source | Disposition | Notes |
|---|---|---|
| `overview.mdx` + child pages (themes, patterns, research, localization, experiments, ideas-and-backlog) | Ledger | Port in M-patterns; ethos is "research and localization first — no code required" |
| `localization.mdx` | Ledger | Filipino regional languages; on-brand with the Filipino-builders lede |

## Experiments

`content/experiments/` and `apps/site/content/experiments/` on `initial-vision` are **empty scaffolds** — nothing was ever built. Retired. If experiment work ever starts, it will be `apps/site/app/docs/experiments/` with real content or nothing.

## Duplicated reality note

`content/` (authoring copies) vs `apps/site/content/` (fumadocs rendering copies) carried the partners/research duplicated with frontmatter added and prose drifted apart between them. On main, one source per artifact — no fumadocs copies.

## Personal additions (user-thrown, not committed yet)

- Custom skills and MCPs for agent distribution (M5 — registry + smoke harness are the foundation).
- ui-sdk / agent-native as a Phase-3 research question, not a build. Decision #2 stands: behavioral reference, not runtime dependency.
