# Component candidates review — navbar, mega menu, text fields

**Date:** 2026-12-21 · **Source:** master-context candidate list, checked against the
repo inventory on this date. **Status:** review only — nothing here is admitted yet.
Admission still follows `CONTRIBUTING.md`: one sentence naming a Filipino builder's
next release that needs the piece, then the clean-install acceptance check.

Every candidate is judged on the same three tests:

- **Expandable** — new items, groups or add-ons join without breaking the API or
  forking the component.
- **Scalable** — the size/density ladder, responsive behaviour and long lists
  (tens of links, long forms) hold up without layout hacks by the consumer.
- **Customizable** — through the existing contracts only: semantic tokens
  (`--surface-*`, `--fs-*`, `--focus-ring`), `SizeProvider`/`ShapeProvider`
  contexts, and consumer-owned layout. Visual identity stays with the component
  (`AGENTS.md` rule 4); a candidate that needs class-surgery to fit a System is
  not customizable, it is unfinished.

## Inventory at review time

| Candidate | In the registry today | Site / system copies today |
|---|---|---|
| Navbar | No | `SiteNav` (pill, auto-hide), `EntrySystemNav` (system left nav), `OpShell` header (`apps/op-ph`) |
| Mega menu | No | None. Closest is `MainMenu`, a flat dialog panel |
| Input / Textarea | Yes — `@pilipinas/input`, `@pilipinas/textarea` | Used inside Field compositions (Pilipinas search, foundation showcase) |
| Text field (Field) | Yes — `@pilipinas/field`, documented as "Text Field" | Same; OP PH adapts via theme scope, not a fork |

## 1. Navbar

Three hand-built navbars exist and none is data-driven: `SiteNav` and `MainMenu`
each hard-code the same six sections as separate consts, `EntrySystemNav` builds
its groups inline, and `OpShell` (`apps/op-ph`) hard-codes four links. That is the
evidence for the candidate — and the warning. A registry navbar copied from any
one of these bakes one site's IA into a public contract.

| Test | Current copies | What a registry version must prove |
|---|---|---|
| Expandable | Fail: adding a section means editing component source in three places | Items as data (`label`, `href`, optional group), brand and actions as slots |
| Scalable | Partial: `SiteNav` hides below `md`, overflows with scrollbars hidden, auto-hides on scroll — a docs-site answer, not a product answer | A defined small-screen behaviour (menu slot, not hidden links) and no overflow tricks at 10+ items |
| Customizable | Fail: neutral hard-coded, global `layoutId` active pill breaks if two navbars share a page | Semantic tokens + size context; active indicator scoped per instance |

**Verdict: not yet a component. Promote the contract, not the copy.**
Spike condition: extract a data-driven shell (brand slot, item list, actions
slot, mobile-menu slot reusing the `MainMenu` dialog focus contract) when a
second consumer outside this site needs it — `apps/op-ph` is the likeliest one.
Admission sentence to beat: *"An independent Filipino builder shipping a
multi-section product needs a navbar whose sections, active state and mobile
menu are data, not source edits, in their next release."*

## 2. Mega menu

Nothing like it exists. `MainMenu` is a single-column dialog with six flat
links — good focus trap, Escape handling and focus return, but no grouping.

The case for a mega menu here is not visual; it is the OP PH study evidence
(`docs/backlogs/systems-architecture.md`): the real OP site's off-canvas nav
carries 205 links, 50 of them dead. A grouped, provenance-carrying menu over a
document register is a Philippine institutional problem, not a generic header
decoration. That makes it a **pattern first**: grouped columns (institution /
communication / issuances), an optional featured-document slot, each link
carrying the same provenance the OP tiles carry.

| Test | Requirement the spike must meet |
|---|---|
| Expandable | Groups and columns are data; a group joins without touching the panel; featured slot optional, never required |
| Scalable | Keyboard model defined before visuals (arrows across groups, Escape closes and returns focus — reuse the `MainMenu` contract); mobile falls back to stacked groups, not a shrunk mega panel |
| Customizable | Semantic tokens inside a System theme scope (OP PH's oxide marker, no elevation — per `INHERITANCE.md`); density from the size ladder |

**Verdict: pattern spike on OP PH / Pilipinas, not a registry component.**
Promote to a component only after two real uses differ in structure. Building a
generic "navigation menu" now would violate the admission rule and the Roadmap's
explicit non-goal (no component-count expansion ahead of validation).

## 3. Input, Textarea, Text Field

These already ship and are the strongest of the three candidates — the review is
about what they cannot yet express, measured against actual system usage:

- `Field` composes any control (Input, Textarea, Select, Combobox) and links
  label, description and error via `aria-describedby`; orientation
  vertical/horizontal/responsive is built in. **Expandable: pass.**
- `Input` and `Textarea` run on the size ladder (default/compact) and
  `ShapeProvider` (pill/rounded/sharp, with the pill stepping down on
  multi-line); Textarea auto-grows 3→10 lines then scrolls. **Scalable: pass**
  on the axes that exist today.
- Focus, invalid and disabled states are token-driven and consistent across
  Input/Textarea/Select; OP PH and Pilipinas adapt them through theme scope,
  never forks. **Customizable: pass** within the contract.

Real gaps, in the order consumers will hit them:

1. **No adornment slot.** Search fields in the Pilipinas dossier and the OP PH
   register are bare `Input`s — no leading icon, clear button or shortcut hint,
   because `Input` only grows a wrapper for `file`/`number`. A search field is
   the single most reused text-field shape in these systems. Candidate:
   `InputGroup` (leading/trailing adornments) **or** a documented Search Field
   pattern composing `Input` + icon + clear. Pattern first; promote only if the
   anatomy repeats unchanged.
2. **No character/count affordance** for Textarea compositions. No current
   consumer asks for one — do not build it ahead of a named use.
3. **Docs shape.** Input and Textarea have no component pages of their own; the
   Field page carries them. Acceptable while they stay one contract, but an
   `InputGroup` would need its own page, variants and agent brief to ship.

**Verdict: keep the core; the next admitted expansion is the search/adornment
spike, with the OP PH register search as its live demo.**
Admission sentence to beat: *"A Filipino builder's document register or service
search needs a labelled search field with icon, clear and shortcut hint that
keeps the Field error/description contract, in their next release."*

## Order of work if pursued

1. Search-field pattern spike (smallest, two live consumers already).
2. Navbar contract extraction when `apps/op-ph` (or an external builder) becomes
   the second consumer.
3. Mega-menu pattern inside OP PH, promoted only on a second differing use.

No candidate bypasses `check:drift`, the clean-install smoke test, or the
one-sentence admission rule.
