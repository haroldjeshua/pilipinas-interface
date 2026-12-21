# Demo 4 — Controlled Agent Experiment (2026-12-19)

**Question (§12):** does structured PH-INT context help an AI coding agent
produce a more consistent implementation than generic instructions alone?

**Method:** same task, two independent subagents, same day.
Task: "Scholarship intake slice" — full name with helper text, PSGC cascade
(Region 04 → Laguna → Santa Cruz → Poblacion II demo data), government-ID
type + per-type format hint with validation, submit with loading state.
Acceptance criteria identical for both. Condition A: generic React/Tailwind,
explicitly forbidden from reading the repo. Condition B: required to read
`SKILL.md` + component guidance + the address/gov-ID pattern pages, import
from `@/components/ui/*`, semantic tokens only.
Artifacts preserved in `docs/audits/demo4/` (A: 13.2 KB standalone file,
B: 6.4 KB consumer-style file).

## Scores

| Criterion (§12) | A — generic | B — PH-INT-guided |
|---|---|---|
| Component selection | Hand-rolled everything (nothing to reuse by design) | `Field`, `Input`, `LocationSelector`, `GovernmentIdInput`, `Button loading` — exact fits, per SKILL Rule 4 |
| Token usage | **Fail:** raw palette throughout (`gray-300/900`, `red-700`, `blue-700`…) | **Pass:** zero raw colors; semantic tokens only |
| Visual consistency | Generic Tailwind look | Inherits the system by construction |
| Accessibility | Strong: 22 aria references, errors wired, focus moves to first invalid | Strong: Field wiring, fieldset legend, `role="status"`; one weakness (below) |
| Responsive | Fluid `w-full` | Fluid `w-full max-w-xl` |
| Implementation correctness | **Pass standalone:** cascade works with the supplied data, resets children, validation blocks submit | **Fail on address step:** cascade silently never offers provinces — supplied demo data used short region code `"04"` as `parentCode`, but bundled regions use published 10-digit codes (`0400000000`), and no doc said this. Everything else correct |
| Human corrections needed | Restyle everything to tokens to belong in any system (large) | One-line data fix (use the 10-digit region code) + 2 docs gaps (below) |
| Completion time (self-reported) | ~1 min | ~5 min (including reading SKILL.md/guidance/pattern pages) |
| Context accuracy | n/a | Cited SKILL Rules 1, 3, 4 correctly; struggles clustered exactly where docs were missing |

## Findings (both directions, uncherry-picked)

**Where PH-INT context clearly helped:** token discipline (zero raw colors
vs pervasive palette use), reuse over reinvention, Field/error conventions,
PSGC no-invention rule, validation via the component's own exported
patterns. The output *belongs* to the system; A's output merely works.

**Where PH-INT context failed:**
1. **Code-shape trap (real bug-class):** bundled PSGC regions are 10-digit
   published codes; nothing in `SKILL.md` or the pattern docs warned that
   consumer `parentCode` values must match that shape exactly. B followed
   the supplied demo data faithfully and got a dead cascade with no error.
   → Fixed same-day: guidance entry for `location-selector` now states the
   10-digit contract and bans mixed shapes.
2. **Missing guidance entries:** `component-guidance.ts` had no entries for
   `input`, `location-selector`, or `government-id-input` — B had to read
   component source props instead. → Fixed same-day (entries added).
3. **Composition seams undocumented:** `GovernmentIdInput` has no
   disabled/validity slot, so B re-validated via exported
   `DEFAULT_GOVERNMENT_IDS` patterns and rendered its error outside a
   `Field` (unlinked). Noted in guidance; component API improvement is a
   backlog candidate, not docs debt.

**Honest bottom line:** PH-INT context made the agent's output
system-consistent — decisively on tokens, reuse, and conventions — at ~4
extra minutes of reading. It did **not** improve standalone functional
correctness on this task; the one functional failure came from an
undocumented data contract, which is precisely the class of failure
structured docs exist to prevent. Claim supported: "structured context
improves system consistency." Claim NOT supported: "agents with PH-INT
context build working features more reliably" — that needs the data
contract fixed (done) and a re-run to confirm. Re-running B with corrected
10-digit demo data is the recommended follow-up before any public claim.

Limitations of this experiment: single task, single run per condition,
self-reported times, both agents same model family; A was barred from repo
access while B was required to use it (the intended treatment contrast).
