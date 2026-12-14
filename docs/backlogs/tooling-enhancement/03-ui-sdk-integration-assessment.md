# Phase 01C — UI SDK integration assessment

Status: **decision recorded: not adopted in this phase.** No dependency was added
and no component changed. Research date 2026-12-14. Sources: <https://ui-sdk.dev/>,
<https://github.com/vercel-labs/ui>, npm registry metadata, and the repository
state recorded in [01 audit](01-tooling-audit.md).

Question: **should UI SDK become part of the Pilipinas-Interface stack, and if
so, where?**

## 1. What UI SDK is (confirmed from official sources)

UI SDK is Vercel Labs' *"library of behaviors for agents to build and drive the
next generation of user interfaces."* It ships:

| Package | Role | Version on npm (2026-12-14) |
|---|---|---|
| `@ui-sdk/core` | framework-free behaviors, primitive kernel, testing kit, agent bridge core | `0.1.0-beta.25` |
| `@ui-sdk/react` | React adapter + ready-made React components | `0.1.0-beta.25` |
| `@ui-sdk/vue`, `/svelte`, `/solid`, `/web`, `/angular` | other adapters | same version train |

Both core and React are ESM, ship TypeScript declarations, are **Apache-2.0**,
and are published by a Vercel-controlled trusted publisher. `@ui-sdk/react`
peers require `react >=19`, `react-dom >=19`, optional `@types/react >=19.2.10`,
and `@ui-sdk/core ^0.1.0-beta.25`. The README has a dedicated Beta section:
*"The framework, APIs, documentation, and behavior may change before general
availability."*

### 1.1 Behavior composition, concretely

A **behavior** is a tested, headless interaction unit bundling keyboard
handling, focus management, ARIA and state — e.g. `createPopup` (open, place,
dismiss), `createSelection` (single/multi, Shift/Ctrl ranges), `createTypeahead`,
`createRovingFocus`, `createGridFocus`, `createArea`, `createResize`,
`createReorder`, `createListbox`, `createVirtualizer`, `createViewport`,
`createPreference`, `createColorScheme`. The site advertises 50+ behaviors.

A **primitive** is the composition unit:

```ts
import { definePrimitive, createFocusRecovery } from "@ui-sdk/core"

const searchField = definePrimitive({
  name: "search-field",
  state: () => ({ value: "" }),
  api: (context) => ({
    set: (value: string) => context.store.set({ value }),
    recovery: createFocusRecovery({ fallback: () => context.element("input") }),
  }),
  slots: (slot) => ({
    input: slot({
      attrs: (state) => ({ value: state.value }),
      on: { input: (event, { api }) => api.set(event.target.value) },
    }),
    clear: slot({
      present: (state) => state.value !== "",
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.set(""),
    }),
  }),
})
```

The React adapter binds slots to host elements without rendering UI:

```tsx
import { createParts } from "@ui-sdk/react/primitive"
const parts = createParts(searchField, { input: "input", clear: "button" })
const SearchField = parts.Root
const SearchFieldInput = parts.Input
const SearchFieldClear = parts.Clear
```

**State and lifecycle** are an instance store (`context.store.get/set`) plus
an `api` object and slot definitions; `createChange`, `createCommit`,
`createController` and `createUndoStack` handle controlled values, reasons and
history. Third-party descriptions call this a "state machine", but official
docs do not define states/transitions/guards — treat that phrasing as loose.

### 1.2 Styling and framework integration

Parts are **unstyled** apart from positions they need; they expose `data-slot`,
ARIA attributes and CSS custom properties. Styling is entirely the consumer's.
There is no theme, token system or design language shipped by UI SDK. The six
adapters share the same primitive and slot names, which is the real architectural
claim: write behavior once, render in any framework.

### 1.3 Accessibility and keyboard

Official `ACCESSIBILITY.md` states: WAI-ARIA patterns where they exist, RTL
support, server-rendered attributes, and typed guarantees that a slot declares
how it takes focus (`roving`, `tab-stop`, `active-descendant`, `native`) and
which keys it handles. The testing kit checks roles, names, states, references
and keys. Focus recovery, Escape/outside dismissal with focus return, and
screen-reader announcements are first-class behaviors.

### 1.4 Agent integration

- **Skill:** `npx skills@latest add vercel-labs/ui --skill ui-sdk`; a
  version-matched copy ships inside `@ui-sdk/core` at
  `node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md`. It teaches behavior
  selection, primitive definition, rendering and testing.
- **AI-readable docs:** `https://ui-sdk.dev/llms.txt` and per-section
  `llms.txt`/Markdown pages; npm packages also ship docs.
- **Runtime bridge:** `createAgent()` from `@ui-sdk/react/agent`;
  `agent.snapshot()` lists component state and actions; `agent.act()` calls
  them; tools can be published through WebMCP and guarded by an `allow`
  callback. The bridge is labeled experimental; no first-party MCP server is
  documented (a third-party directory listing is unverified).
- **Vendor benchmark:** official docs report ~88% fewer tool calls and ~85%
  lower cost versus Base UI/Ark UI with browser tools. This is a **vendor
  self-benchmark**, not independent evidence for this project.

## 2. The current PH-INT stack (confirmed)

- **Copy-in registry, not a package:** `SKILL.md:94` — *"Copy-in, never a
  dependency"*; `npx shadcn@latest add @pilipinas/<name>` installs source.
- **Interaction owner:** `@base-ui/react@1.9.0` across ~15 components;
  `@daypicker/react` for calendar/date picker; no other primitive library.
- **Visual owner:** `app/globals.css` semantic roles, surface ladder, type
  ladder, shape/size/elevation contexts, Keyline icon slots, `lib/springs.ts`.
- **Contract owner:** `lib/component-contracts.ts`, `component-guidance.ts`,
  `component-catalog.ts`, `docs-nav.ts`, `SKILL.md`, drift guard, smoke install.
- **Systems:** sector-specific expressions (`--ph-*`, `location-selector`,
  `government-id-input`, `system-theme-*`) are the project's differentiator;
  `docs/backlogs/systems-architecture.md:22-35` makes Foundations/Systems
  separation non-negotiable.

## 3. Overlap inventory

UI SDK ships ready-made components with names matching much of the catalog:
Accordion, Alert Dialog, Autocomplete, Avatar, Button, Calendar, Checkbox,
Combobox, Command, Date Input/Picker, Dialog, Drawer, Field, File Input, Hover
Card, Input, Label, Listbox, Menu, Menubar, Meter, Number Input, OTP Input,
Pagination, Password Input, Popover, Preferences, Progress, Radio, Rating,
Resizable, Scroll Area, Segmented Control, Select, Separator, Slider, Switch,
Tabs, Textarea, Time Input, Timeline, Toast, Toggle, Token Input, Toolbar,
Tooltip, Tree, Trigger Menu, Waterfall, plus Color Picker and Image Cropper.

PH-INT ships 37 UI files; roughly 20–25 have a name-level counterpart. The
**function** overlaps, but the **ownership** does not:

| Concern | PH-INT today | UI SDK |
|---|---|---|
| Distribution | copy-in source the consumer owns | runtime npm dependency |
| Visual language | semantic tokens, surfaces, radius/size ladders, Motion springs | none (unstyled parts) |
| Interaction | Base UI primitives + local visual/keyboard overlays | behavior primitives that can replace parts of Base UI |
| Agent-facing docs | `SKILL.md`, component docs, `llms`-style inventory | skill + llms.txt + optional runtime bridge |
| Sector patterns | PSGC, gov ID, PH-GOV theme, Systems | none |
| License | MIT + upstream MIT attribution | Apache-2.0 |

Items with **no** clear UI SDK counterpart: `location-selector`,
`government-id-input`, `banner`, `breadcrumb`, `empty-state`, `on-this-page`,
`code-block`, `table`, `sheet` (name-level Drawer exists but different model),
`ph-gov-theme`, and the site-only Command Menu.

## 4. Where a behavior layer could genuinely help

Not "replace Base UI". The credible cases are interactions PH-INT does **not**
already own:

- **Color Picker** — 2-channel area, per-channel sliders, gamut math, presets;
  see [04](04-color-picker-pilot-proposal.md).
- **Image Cropper / Viewport** (`createViewport`, `createConnect`) — pan/zoom
  surfaces, no current implementation.
- **Reorder / lasso / transfer** — no current drag-and-drop layer.
- **OTP Input, Token Input, Number Input with ruler** — none exist today.

Where it should **not** be introduced: Button, Field, Select, Combobox, Dialog,
Popover, Tabs, Tooltip, Slider, Switch, Checkbox, Calendar, Date Picker — all
have shipped, tested PH-INT implementations with contracts and docs. Rewriting
them would create duplicate primitives and break the registry's one-origin rule.

## 5. Compatibility concerns

1. **React version:** peers `react >=19`, `@types/react >=19.2.10`. Repo has
   React `19.2.7` and `@types/react 19.2.17` — compatible.
2. **Beta churn:** `0.1.0-beta.25`; APIs and docs may change before GA. A
   dependency in a copy-in registry item means consumers inherit that churn.
3. **Registry contract:** a registry item importing `@ui-sdk/*` must declare
   the dependency in `build-registry.mjs` or `check:drift` fails, and the smoke
   install must resolve it. It contradicts the simple "copy-in, no dependency"
   story only if adopted broadly; a site-only spike avoids that entirely.
4. **Two behavior systems:** Base UI owns ARIA/focus today. Mixing UI SDK parts
   inside an existing Base UI compound would mean two focus and dismissal
   models. UI SDK documents a "compose ours" pattern (picker owns `open`,
   forwards reason/event/source into a Popover), which is the safe shape if a
   popup is ever needed.
5. **Agent vocabulary:** PH-INT already has `SKILL.md`. Adding the UI SDK skill
   gives agents two overlapping instruction sets. The runtime bridge is
   experimental and WebMCP-based; adopting it is a separate product decision,
   not an infrastructure one.
6. **License/attribution:** Apache-2.0 is compatible with this MIT project, but
   `ATTRIBUTION.md` must record it if any dependency ships.
7. **No first-party MCP server confirmed** — do not plan around one.

## 6. Recommendation

**Do not integrate UI SDK into the shared system in this phase.** Specifically:

- Do not replace Base UI, do not add UI SDK to existing components, and do not
  add the official skill to this repository's agent instructions.
- Keep ownership of visual language, semantic tokens, component APIs and
  sector-specific patterns exactly as stated in the brief.
- Permit **one bounded, site-only spike** — the Color Picker in
  [04](04-color-picker-pilot-proposal.md) — as a controlled experiment. It must
  not become a registry item until it passes admission, drift, smoke install
  and the one-sentence rule in `CONTRIBUTING.md`.
- If the spike succeeds, the next decision is whether to use UI SDK's *ready
  component* or only its *behaviors*. Prefer behaviors: they add interaction
  coverage without importing someone else's component API.

## 7. Open questions for the owner

- Is a runtime dependency acceptable inside a `@pilipinas/*` registry item at
  all, given the copy-in promise? (Recommendation: no, not without an explicit
  policy change.)
- Should the agent bridge be evaluated later as a separate Systems feature?
- Which net-new interaction would justify a second behavior library besides
  Color Picker? No candidate has a recorded user case yet.
