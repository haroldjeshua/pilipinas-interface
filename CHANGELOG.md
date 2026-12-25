# Changelog

This file records repository-level changes that affect contributors and the
shipped registry. Registry items themselves are documented on their component
pages.

## Unreleased

### Changed

- Linting moved from ESLint to Oxlint. The design-rule pilot (`@shadcn/lint`)
  now runs through Oxlint's JS-plugin API with the same advisory scope; the
  parity rationale is recorded in `docs/backlogs/lint-pilot.md`.
- Next.js upgraded to `16.5.1`; transitive build dependencies were patched so
  `pnpm audit --prod` reports no known vulnerabilities.
- CI now runs on root tooling changes, builds the production site, detects
  uncommitted registry artifacts (including new files), and smoke-installs all
  registry items in a fresh project.
- `agentation` moved to runtime dependencies because application source imports
  it; unused `@testing-library/user-event` and the unused local `shadcn` CLI
  devDependency were removed.
- The retired `packages/*` workspace glob was removed from `pnpm-workspace.yaml`.
- The triplicated popup-exit unmount bridge is now a shared `usePopupExit` hook
  shipped by the `core` registry item; stale ESLint suppression comments were
  renamed to their Oxlint equivalents.
- Two unused site-only components (`icons-tile.tsx`, `home-collage.tsx`) were
  deleted.

### Added

- `DESIGN.md` design authority and `SKILLS.md` skill manifest, with official
  skills (`skills/design-review`, `skills/documentation-authoring`) and an
  agent-project template (`templates/agent-project/`, including an OP-PH
  example). Drift guard now validates the agent docs, skill frontmatter and
  skills-page metadata.
- `@pilipinas/base-css` registry item: the shared base layer (accent-tinted
  selection in light and dark, global focus outline) merged into consumer
  stylesheets on install. Found while rebuilding OP PH, whose app had to
  carry the rules by hand. Smoke-verified in a fresh project.
- `@pilipinas/provenance-note` and `@pilipinas/document-meta` registry
  items, extracted from the OP PH rebuild with docs pages, demos and tests.
  A fixed summary label with its source attached, and a document identity
  block as definition rows.
- `@pilipinas/navigation-menu` registry item: Base UI-backed grouped navigation
  in one shared viewport (hover intent, collision, outside press, Escape and
  keyboard movement), with a framed nested-tile variant and slow-in/faster-out
  motion on the popup surface.
- `@pilipinas/command-menu` promoted from site-only to a registry item (dialog
  command palette with grouped items, shortcuts, search and blur backdrop).
- OP PH standalone app rebuilt in a new direction with the full page set
  (13 routes), four-face type (Redaction, Cormorant Garamond, Inter, Paper
  Mono) and spring motion on interactive controls. Audit trail, original-site
  captures and gap analysis under `docs/systems/op-ph/reassessment/`.
- Introduction section in the docs sidebar (`/docs/introduction`), four pages
  ahead of Foundations: Overview, Why It Exists, How It Works, and Design
  Philosophy, with Pele-rendered diagrams, a live components canvas, and an
  interactive balance figure. The layer specimens moved here from Get Started.
- Installation page under Foundation (`/docs/foundations/installation`) with
  three starting points (existing project, new project, manual copy); Get
  Started slimmed to orientation and now points to it.
- Public changelog at `/docs/changelog`, condensed to major updates and
  backfilled to the November 16 direction reset.
- A designed 404 page (`app/not-found.tsx`, shared `components/not-found-panel.tsx`)
  documented under Components ?+' Content and navigation as a site-only item.
- Sun accent (`data-accent="sun"`) in the preferences, with a focus-ring
  override to a darker ochre step so the indicator keeps its 3:1 floor; the
  orange accent is now named Kahel everywhere.
- GitHub brand mark (`components/github-mark.tsx`) where the icon set has no
  GitHub drawing; the misleading git-branch slot is removed.
- Skills page now documents its three layers (canonical skill, consumer
  install, working skills) and its WIP status; MCP and the new CLI Tooling
  page state Coming soon with what exists today.
- Registry page item list is generated from `public/r/registry.json`, so it
  cannot list an item that stopped shipping.

### Changed

- Get Started retired: its content now lives in Introduction and Installation,
  and `/docs/foundations/get-started` redirects permanently to Installation.
- Introduction counts (registry items, documented components, patterns, active
  systems) derive from source through `lib/project-stats.ts` instead of
  hand-written numbers, and the 404 page is counted automatically.
- OP PH source comments no longer contain the literal `apps/site` path, so the
  consumer guard in CI passes again (it was red on main).
- Interaction tests for Combobox, Select, Calendar, Date Picker and Command
  Menu (keyboard navigation, filtering, selection and dismissal), plus jsdom
  polyfills for pointer capture, `ResizeObserver`, `matchMedia` and scrolling.
  The suite grew from 6 files / 21 tests to 22 files / 78 tests.

### Component docs and polish (2026-12-21)

- Accordion: `variant="filled"` (surface blocks with an 8px gap, stepping
  up a surface level when open), `leadingIcon`, `indicator` (chevron or
  plus/minus), `indicatorPosition`, a visible disabled state, and open tints
  moved from the near-white `--accent` to the interaction token `--active`.
- Alert: size-ladder participation (`size`), fills moved to the
  `--surface-3` card step with a full hairline, foreground descriptions,
  `variant="accent"` (the surrounding scope's accent pair: preference,
  national `data-accent`, or a sector `SystemTheme`), `loading` (spinner,
  `aria-busy`, polite role) and `AlertClose` (the consumer owns dismissal).
- Code Block: corners take the container role so a flush-nested block shares
  its shell's curve (`R = r + d` at zero inset), and `flushTop` squares the
  attached edge. New Code Block page demonstrates every variant.
- Banner docs: the announcement bar above the nav is now demonstrated
  (`variant="fixed"`), all statuses/contrasts/actions/sizes are separated
  specimens, and the Alert-vs-Banner split is stated as a comparison table.
- Docs shell: one component per specimen canvas (centered), inset titles
  replacing captions, and one shared `ApiReference` (Prop · Type · Default ·
  Description) used by Accordion, Alert, Banner and Code Block. Part headings
  are kept out of the On-this-page rail.

### Public-release preparation (2026-12-19)

- Canonical site domain is now `pilipinas.harv.computer` everywhere (README,
  SKILL.md, package homepages, docs, registry generator defaults);
  `public/r/*.json` regenerated accordingly — never hand-edited.
- Timeless fonts: elected Timeless Free Font License v1.3 per §8.4
  (`apps/site/assets/fonts/timeless/LICENSE.txt` replaces the v1.2 PDF);
  v1.3 expressly permits distribution in a public repository as part of a
  work. See `docs/audits/TIMELESS-FONT-LICENSING-AUDIT.md`.
- Font license texts added for Geist Mono, Geist Serif and Inter, plus a
  font inventory in `ATTRIBUTION.md`.
- Admission rule reworded builder-first in `CONTRIBUTING.md` and `SKILL.md`;
  Skills page lede corrected to the structured-context claim; homepage and
  README now state audience, architecture and maturity.
- `docs/audits/` records the pre-release audit set (repository, positioning,
  open-source readiness, article brief, roadmap, Timeless licensing).

### Internal readiness phases I0–I3 (2026-12-19)

Public release is deferred until internal gates pass
(`docs/audits/INTERNAL-READINESS-REASSESSMENT.md`); the public-prep diff
above stays uncommitted until then.

- OP PH inheritance/adaptation/exception table + Paper-direction decision
  (`docs/systems/op-ph/INHERITANCE.md`); Components↔Patterns rule stated in
  Get Started; consolidated limitations register
  (`docs/backlogs/known-limitations.md`).
- Tests for `field` (aria wiring), `government-id-input` (format
  validation), `location-selector` (cascade gating): suite now
  22 files / 78 tests.
- Patterns shipped: `/patterns/bilingual-field-labels` and
  `/patterns/multi-step-service-flow` (from `content/patterns/forms/`
  drafts); patterns index now lists five.
- Demo 4 controlled agent experiment run and scored
  (`docs/audits/DEMO4-AGENT-EXPERIMENT.md`, artifacts in
  `docs/audits/demo4/`); guidance entries added for `input`,
  `location-selector`, `government-id-input` from its findings.
- OP PH hands-on build started: `apps/op-ph` scaffolded as a true
  registry consumer (button/badge/field/input installed from the local
  registry, OP skin + OFL fonts app-owned, front door v0). CI gains a
  consumer guard (no `apps/site` references) + op-ph build. See
  `apps/op-ph/README.md`.
- OP PH remaining scenes built in `apps/op-ph`: institution,
  announcements + mandate article, issuances register (real filters),
  MC 141 document page. Front door index now links internally. Fixed a
  hydration mismatch: `Button asChild` children from Server Components
  must be component elements (next/link), not plain `<a>` — guidance
  updated in `component-guidance.ts`.
- OP Proper site crawled and consolidated (`docs/systems/op-ph/SITE-MAP.md`:
  full IA, route inventory, redesign disposition). `apps/op-ph` gained a
  `/procurement` page (17 notice categories in lifecycle stages, duplicate
  routes merged), expanded institution index (full About-OP shelf),
  Gazette issuance-type index, and a latest-notices section on
  Announcements. Agentation + Vercel Analytics added to `apps/op-ph`
  (dev-only annotation overlay, mirroring the site).
- I4–I5 validation round (`docs/audits/I4-I5-VALIDATION.md`): Demo 4
  re-run passes with corrected PSGC data and compile-verification;
  fresh-eyes + two simulated external builders surfaced doc friction,
  fixed same-day (`{name}` template explained, registry page completed
  to all 39 items, PSA masterlist linked, TableEmpty snippet, badge icon
  note). Real human-builder validation remains open (owner-recruited).
- `SECURITY.md`, `CODE_OF_CONDUCT.md` and a pull-request checklist.
- `docs/backlogs/tooling-enhancement/` records the Phase 01 tooling audit,
  migration decision, UI SDK assessment and deferred Color Picker pilot.

## 2026-12-13

### Added

- OP PH flagship System entry, archive register, routing cleanup and the
  governing Systems architecture note in `docs/backlogs/systems-architecture.md`.
