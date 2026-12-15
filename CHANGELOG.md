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

- Interaction tests for Combobox, Select, Calendar, Date Picker and Command
  Menu (keyboard navigation, filtering, selection and dismissal), plus jsdom
  polyfills for pointer capture, `ResizeObserver`, `matchMedia` and scrolling.
  The suite grew from 6 files / 21 tests to 11 files / 28 tests.
- `SECURITY.md`, `CODE_OF_CONDUCT.md` and a pull-request checklist.
- `docs/backlogs/tooling-enhancement/` records the Phase 01 tooling audit,
  migration decision, UI SDK assessment and deferred Color Picker pilot.

## 2026-12-13

### Added

- OP PH flagship System entry, archive register, routing cleanup and the
  governing Systems architecture note in `docs/backlogs/systems-architecture.md`.
