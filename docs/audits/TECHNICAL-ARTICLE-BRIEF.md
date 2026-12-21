# Pilipinas-Interface — Technical Article Brief

**Date:** 2026-12-19 · **Status:** brief only — *do not write the article until Demo 4 exists or is explicitly framed as future work* (see "Missing evidence").
**Provisional title:** *Beyond Components: Building a Design System for the Agentic Era* (the brief's alternative — *What Should a Design System Become When AI Can Build the Interface?* — is stronger; recommend the owner pick one before drafting.)

## Central thesis (one paragraph, defensible today)

AI agents make *generating* an interface cheap; they do not make it *belong* to a system. Pilipinas-Interface is an attempt to build the part agents can't invent on the spot — shared foundations with semantic rules, components with documented contracts, patterns grounded in Philippine service realities, and contextual systems that inherit rather than reskin — and to keep that knowledge drift-checked against the code it describes, so both a Filipino developer and their coding agent implement the same system. The article argues from the repo's actual mechanisms, not from AI-era generalities.

## Narrative (per Public-Readiness §08, evidence-mapped)

1. **Observation** — generation ≠ belonging. *(No repo evidence needed; framing.)*
2. **Problem** — agents lack: which components exist, which tokens are semantic, which patterns fit, what must not change, how to verify. *(Evidence: SKILL.md's rules list is literally this inventory — quote rules 1–6.)*
3. **Project** — independent, Philippines-first, copy-in registry. Audience decision D1 must be resolved first; the article cannot quote both CONTRIBUTING and the strategy.
4. **Architecture** — Foundations → Components → Patterns → Systems → Implementation → Agent context. *(Evidence: Get Started "Four layers" diagram; OP PH foundations pages show inheritance concretely — screenshot candidates.)*
5. **Philippine perspective** — PSGC no-fabrication (data consumer-injected, codes vs labels), per-ID validation, bilingual labels, budget-Android baseline. *(Evidence: location-selector pattern page; research 01–05. Cite quantity claims to research notes with their draft status, or omit numerals.)*
6. **Agentic approach** — SKILL.md drift-checked against registry; per-component agent briefs composed from the same catalog as docs; smoke-install as the acceptance test an agent must pass. *(Evidence: check-drift output "41 items, 41 skill names"; CI smoke job.)*
7. **Practical work** — scholarship flow (11 items, end-to-end), OP PH scenes, receipt pattern. *(Screenshots exist in-repo as live pages; capture at publish time, don't ship stale crops.)*
8. **Tradeoffs** — MCP deliberately not built (link the MCP page's reasoning); fonts/licensing caveats if resolved honestly; admission rule rejecting features; Coming-soon systems with no routes.
9. **Open question** — what should a design system become when implementation is automated? End here; the controlled experiment is the named next step, not a claimed result.

## Strongest supporting examples (ranked by proof value)

1. **CI smoke-installs every registry item in a fresh project** — `.github/workflows/ci.yml` smoke job. One paragraph + the job name is worth more than any adjective. *"A component is done when a clean project installs, type-checks, and builds it."* (SKILL.md:40)
2. **Drift guard** — `check-drift.mjs` binding shipped imports ↔ declared deps ↔ docs catalog ↔ SKILL.md inventory. The anti-slop mechanism; quote its pass line.
3. **Location-selector /** PSGC cascade — the clearest "Philippine context as engineering" artifact: codes/labels split, `DEMO-*` placeholders, "never invent PSGC cells" rule.
4. **OP PH entry + study** — worked example of foundations→system inheritance with explicit non-affiliation framing and source-linked scenes.
5. **Systems gating code** — `ACTIVE_SYSTEM_SLUGS` + href-less coming-soon cards: roadmap visibility without fake routes. Small, quotable, credible.
6. **MCP page** — the restraint story in the project's own words; the article should echo, not re-argue, it.

## Available evidence

- Build/test/CI transcript (2026-12-19): drift OK · tsc OK · oxlint advisory-only · 68 tests pass · `next build` pass · CI green incl. smoke-all.
- 41 registry items; 35 component doc pages; 12 foundation pages; 3 patterns; 2 implementation flows; 5 research notes; 1 active system (OP PH: entry + 7 foundation sub-pages + study).
- Decision record in-repo: `docs/backlogs/systems-architecture.md`, `lint-pilot.md`, tooling-enhancement series, `PIVOT-2026-11-16.md` — raw material for the tradeoffs section.

## Missing evidence (article must not fabricate these)

| Missing | Impact on article |
|---|---|
| **Controlled agent experiment (Demo 4)** — never run; no Condition A/B artifact anywhere | §6 must be framed as "how context is structured," with the experiment as stated future work. Running one representative task (e.g. scholarship-form slice, generic vs PH-INT-guided, scored on the strategy §12 table) before publication would transform the article — the brief recommends it as Roadmap P2-1, gated by owner appetite, *not* as a launch blocker. |
| External-builder validation (any) | No adoption/testimonial claims. |
| Accessibility audit results beyond interaction tests | Say "keyboard/interaction tests + documented expectations," not "WCAG compliant." |
| Primary citations for research quantitatives | Named percentages need sources or removal. |
| RA 12254 research | Mention only as "policy context worth studying," never as a compliance frame. |
| Adoption/install numbers | None exist publicly; do not imply. |

## Claims to qualify in print

- "Agent-native" → "structured for agent context (discoverable, drift-checked); agent *outcomes* unmeasured yet."
- "Design system for Filipino builders" → keep, but name the resolved primary audience (D1).
- OP PH → always "independent exploration/proposal," first mention and in every caption.
- "Open source"/MIT → only after visibility flip + §B inventory fix; until then the article describes intent, not fact.

## Diagrams/demonstrations to prepare at publish time

1. Four-layer architecture diagram (reuse/improve Get Started's `HowItWorks`).
2. Terminal capture: drift guard + one smoke-install. (Real output, 2026-12-19 above.)
3. OP PH inheritance visual: shared token → OP adaptation pair.
4. PSGC codes-vs-labels split (pattern page asset).

## Publication sequencing (recommendation)

Audit review (owner) → P0 fixes → visibility flip + tag → article. If the agent experiment runs, it slots into the article as §6's evidence and into the repo as `docs/` research — sequence it *before* writing §6, after launch if time is short. A smaller honest article ("here's the system and how its context stays true") beats a launch essay that outruns Demo 4.
