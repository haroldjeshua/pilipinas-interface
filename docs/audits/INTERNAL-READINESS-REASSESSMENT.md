# Pilipinas-Interface — Internal Readiness Reassessment

**Date:** 2026-12-19 · **Basis:** *Product Positioning & Critical Review* §§6, 10–14 vs repo state at `4d30d9e` (+ uncommitted public-prep changes, **parked**)
**Correction recorded:** the previous session jumped to public-release prep (P0/P1 roadmap). Per owner direction, publicizing is deferred. The public-prep diff stays uncommitted in the working tree; the flip happens only after the internal gates in §5 below pass. Order of work is now: **align → scaffold → fix → iterate internally**, then publicize.

## 1. First-milestone acceptance (§14) — verdict per criterion

| Criterion | Verdict | Evidence / gap |
|---|---|---|
| Clearly defined product identity | **Partial** | Strategy doc is precise; public copy was aligned in the parked diff. Internally settled (builder-first, MIT, harv domain) — but the identity still narrows in places (see §3). |
| Usable Foundations section | **Met** | 12 pages, semantic tokens in `globals.css`, single IA source (`docs-nav.ts`). Weakest pages: Accessibility (taught, never audited) and Expressions (mixes foundation doctrine with the PH-GOV theme item). |
| Coherent implemented + documented components | **Partial** | 41 registry items / 35 doc pages, drift-guarded. But 25 of 41 UI files have **no tests** — including the flagship pattern components `location-selector`, `government-id-input`, `field`, `input`, `dialog`, `sheet`. Documentation is dependable; validation is uneven. |
| At least one meaningful pattern | **Met** (with a boundary blur) | `ph-address-input` is exemplary: live example, anatomy, research-grounded decisions, failure/recovery, output contract, when-to-use/not, composition. But: receipt is composition-only (no registry item), and two drafted patterns (`bilingual-field-labels`, `multi-step-service-flow` in `content/patterns/forms/`) never shipped — drafts float unwired beside live pages. |
| One contextual System demonstrating inheritance + adaptation | **Partial** | OP PH has a complete spec pair (`docs/systems/op-ph/SYSTEM.md` + `DESIGN.md`), a field study, 5 scenes + archive register on the entry page, and 7 foundation-delta pages. Gaps: scenes are set pieces on one page, not a navigable experience; inheritance is *scattered* (profile + DESIGN.md + delta pages) with no single inherited/adapted/exception table a builder or agent can lift; delta values are self-labelled "study values, not ratified." The Systems backlog also lists a "Paper direction approval" gate before its Phase 4 (agent-readable spec) — unresolved in-repo. |
| Working installation / adoption path | **Met** | Registry + CI smoke-installs every item in a fresh project. Strongest criterion. |
| Basic implementation + accessibility validation | **Partial** | Build/tests/smoke strong for ~16 components. No accessibility automation anywhere; a11y is documented behaviour, not checked behaviour. |
| Agent-readable guidance for a representative workflow | **Partial** | `SKILL.md` + per-page context + guidance/contracts exist and are drift-checked. No evidence any agent has *used* them successfully (Demo 4 never run). |
| Documented limitations and known gaps | **Missing** | No limitations register exists (one stray mention in a vision proposal). Backlogs scatter known issues; nothing consolidates them. This is the cheapest criterion to close and §14 requires it explicitly. |

**Score: 2 met, 5 partial, 1 met-with-blur, 1 missing.** The architecture (§6) is real; the *proof* layer (§11) is what's unfinished.

## 2. Five demonstrations (§11) — evidence status

| Demo | Status |
|---|---|
| 1. Foundations → Components | **Demonstrable today** — semantic tokens drive components; needs one written evidence pass (token→component mapping already implicit in guidance/contracts). |
| 2. Components → Patterns | **Demonstrable** for PSGC + gov-ID (registry items + pattern pages + research). Receipt pattern shows composition but has no copyable artifact. |
| 3. Foundations → Systems (OP) | **Partially demonstrable** — deltas + scenes exist; blocked on the single inheritance/exception table and the Paper-direction decision. |
| 4. Documentation → Agent implementation | **Not attempted.** The controlled experiment (§12) is the single largest evidence hole in the project. |
| 5. Implementation → Validation | **Partial** — CI build/test/smoke is real; accessibility validation is asserted, not measured. |

## 3. Cross-cutting alignment issues found

1. **Components↔Patterns relationship** is defined pattern-by-pattern (each page has Composition/Output-contract sections) but never stated once, system-wide. Get Started's "Four layers" is the closest thing. §13 Priority 1 asks for this definition explicitly.
2. **Flagship ≠ best-tested.** The components carrying the Philippine-context thesis (location-selector, government-id-input, field/input) are precisely the untested ones. Test priority should follow thesis-criticality, not component count.
3. **Draft/live duplication** in patterns (MDX drafts unwired; a parked-diff README now declares their status — keep that) and research (app pages credit drafts). Acceptable if declared; currently declared only for research.
4. **Breadth already incurred:** 7 system profiles + PhilSys foundation data exist behind the routing gate. Correctly gated, but it's sunk breadth §10-Risk 1 warns about — freeze it; no new profiles until OP PH passes Demo 3.
5. **Scholarship implementation honesty:** page says "Nothing here is a prototype mock" while also documenting a fake submit. Both true-ish (real components, fake backend) — but §14's "Implement" step wants a representative *working* interface; the copy should stop overclaiming until the flow does something end-to-end (even client-only with a clear seam).

## 4. What to implement first — internal sequence

Ordered by §13 priorities. Each phase ends with its exit evidence; no phase starts on public-facing work.

**Phase I0 — Align (docs only, days).** Close the two cheapest §14 gaps.
- OP PH inheritance table: inherited / adapted / exception per foundation, one page, sourced from `op-ph.ts` + `DESIGN.md` + delta pages. Resolves the Paper-direction gate question in writing (approve, amend, or explicitly defer with reason).
- Limitations register: one maintained page/doc listing every known gap above (untested flagships, draft patterns, scenes-not-routes, fake submit, unaudited a11y, uncited research figures).
- Components↔Patterns rule stated once (in Get Started / foundations terms): patterns own problems + output contracts; components own behaviour; systems own expression.
- *Exit:* three artifacts exist; Demo 3 becomes writable from the table alone.

**Phase I1 — Fix validation where the thesis lives (§13 P1/P3).**
- Interaction tests for `location-selector`, `government-id-input`, `field`/`input`/`textarea` wiring, and `dialog`/`sheet` focus contracts — in that order.
- One accessibility pass with teeth: axe-core over the tested components' docs demos, results recorded in the limitations register (fixes or accepted findings, not silence).
- *Exit:* Demo 5 demonstrable for the flagship set; §14 "accessibility validation" moves partial → met (scoped honestly).

**Phase I2 — Complete the pattern set (§13 P1).**
- Ship or formally park the two drafted patterns. Recommended: ship `multi-step-service-flow` (stepper/status-tracker already exist — closes research 05's loop) and `bilingual-field-labels` (no new components needed). Receipt: give it a copyable worked example or reclassify as composition guidance.
- *Exit:* every live pattern has problem/anatomy/decisions/failure/output-contract/when-not sections (ph-address-input is the template); no unwired drafts remain ambiguous.

**Phase I3 — Finish OP PH as the Demon-3 proof (§13 P2).**
- Decide and document: entry-page dossier *is* the coherent representative experience (then say so, with the table from I0 as its backbone), or promote article/document scenes to navigable routes. Either is defensible; drifting between them is not.
- Agent-readable spec per the Systems backlog Phase 4, once its Paper gate is resolved in I0.
- *Exit:* a stranger can answer "which foundations did OP inherit, adapt, break — and why" from one page. Scholarship copy corrected to match its actual seam (fake submit stated plainly).

**Phase I4 — Prove the workflow (§13 P4/P5, §11 Demo 4, §12).**
- Controlled agent experiment: one representative slice (suggested: scholarship intake form), Condition A generic vs Condition B PH-INT-guided, scored on §12's table, published internally with failures intact.
- Fresh-eyes internal run of Discover→Validate (someone other than the author-codepath; an agent counts, a second human is better) — fix what it exposes, iterate once.
- *Exit:* Demo 4 attempted with evidence either way; agent claims in all copy rewritten to match the result.

**Phase I5 — External validation, then publicize (§13 P5).**
- 2–3 independent Filipino builders run the workflow unaided; stumbles become issues/fixes.
- Only now: revisit the parked public-prep diff, commit, tag `v0.1.0`, flip visibility, run post-flip verification, and write the article from the accumulated evidence (Demo 4 + I0–I5 artifacts).

## 5. Gate to public release (all must hold)

§14 checklist all *met* or *partial-with-limitations-register-entry*; Demos 1–5 each attempted and written up; flagship components tested; OP inheritance table exists; agent claims match experiment results. The parked P0/P1 public-prep work then merges without rework — it was sequenced early, which is fine; what changes is that it no longer *leads*.

## Explicitly deferred (per §13, unchanged)

New systems beyond OP PH, component-count expansion, MCP, npm distribution, AI-generator features. The two pattern completions in I2 reuse existing components — they close research loops, they don't widen the catalog.
