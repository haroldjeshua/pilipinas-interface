# Known limitations register

The consolidated gaps list required by the Positioning doc §14 ("Documented
limitations and known gaps"). Update this file whenever a limitation is
fixed, accepted, or newly found — do not scatter new ones only into
backlogs. Last reviewed: 2026-12-19 (internal-readiness reassessment).

## Components & validation

- **22 of 41 UI components have no tests.** Thesis-critical `field`, `government-id-input` and `location-selector` gained tests 2026-12-19 (aria wiring, format validation, cascade gating). Still untested among the critical set:
  `location-selector`, `government-id-input`, `field`, `input`, `textarea`,
  `dialog`, `sheet`. Interaction/a11y behaviour there is documented, not
  verified. (Phase I1 in `docs/audits/INTERNAL-READINESS-REASSESSMENT.md`.)
- **No accessibility automation** (no axe/pa11y in CI or tests). Keyboard and
  focus behaviour is tested for ~16 components; the rest rely on documented
  contracts. The Accessibility foundations page teaches rules nothing enforces.
- Oxlint design-rule warnings are advisory and numerous (recorded in
  `lint-pilot.md`); several point at real arbitrary values in `card`, `button`.

## Patterns & research

- Bilingual-labels and multi-step-service-flow patterns **shipped**
  2026-12-19 (`/patterns/bilingual-field-labels`,
  `/patterns/multi-step-service-flow`) from their `content/patterns/forms/`
  drafts, which `content/patterns/README.md` declares as draft sources.
  Receipt pattern remains composition-only (no copyable artifact).
- Research figures (device tiers, bandwidth, screen shares) synthesize
  internal draft notes, not primary citations; the research index now
  labels them planning estimates. RA 12254 (E-Governance Act) research has
  not been done — no compliance or policy claims are made anywhere.
- Official-receipt pattern is composition guidance without a copyable
  registry artifact.

## Systems

- OP PH delta token values are **study values, not ratified** tokens;
  Paper direction approved as study direction 2026-12-19
  (`docs/systems/op-ph/INHERITANCE.md`). Scenes are entry-page set pieces,
  not navigable routes — accepted scoping decision, documented there.
- Six further system profiles (PhilSys, PhilHealth, Pag-IBIG, LTO, DFA,
  DSWD) exist as data behind the routing gate. Frozen until OP PH passes
  its demonstration; do not build routes for them speculatively.

## Implementations

- Scholarship application is a read-only walkthrough: real registry
  components, fake submit (no server action). Copy corrected 2026-12-19 to
  state the seam plainly.
- Pilipinas-gov implementation is "Under construction" by label.

- `location-selector` and `government-id-input` have no dedicated
  component docs pages (pattern-classified). Their props live in SKILL.md,
  guidance entries, and pattern pages; the Combobox page now points to
  `LocationSelector`. Full pages are a P2 decision.
- **No real external-builder validation yet.** Fresh-eyes + two
  simulated-builder runs (2026-12-19, `docs/audits/I4-I5-VALIDATION.md`)
  found and fixed doc friction, but agents-as-actors cannot prove human
  adoption. Owner recruiting 2–3 Filipino devs remains open.

## Agent layer

- Demo 4 ran 2026-12-19 (`docs/audits/DEMO4-AGENT-EXPERIMENT.md`): guided
  output was decisively more system-consistent (tokens/reuse/conventions)
  but failed the address cascade on an undocumented PSGC code-shape
  contract. Guidance entries for `input`, `location-selector`,
  `government-id-input` added same-day. Re-run 2026-12-19 with corrected
  10-digit data: cascade fixed, output compile-verified against real
  components (`docs/audits/I4-I5-VALIDATION.md`). Still n=1 per condition —
  reliability at scale unproven.
- No first-party MCP server (standing decision, MCP page). No `llms.txt` yet.

## Platform / public surface (parked until internal gates pass)

- GitHub repo still private; description/topics/homepage prepared.
  Public-prep diff (domain sweep, copy alignment, issue templates) is
  implemented but uncommitted pending the internal sequence.
- No tags/releases yet; `CHANGELOG.md` is the running record.
- `PROJECT.md` / `PHILOSOPHY.md` / `PHASES.md` do not exist; their role is
  split across `AGENTS.md`, `SKILL.md`, `docs/backlogs/`, `docs/vision/`.
