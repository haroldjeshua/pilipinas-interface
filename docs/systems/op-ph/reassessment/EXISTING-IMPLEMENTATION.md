# Existing OP PH implementation

Phase 00 · inventory of what is already built · 2026-12-23

OP PH exists in two intentionally separate surfaces: the **System dossier** inside the
docs site, and the **standalone consumer app**. They share a design language and
content rules but no code.

## 1. System dossier (`apps/site`)

| Route | Contents |
|---|---|
| `/systems` | Systems gallery. OP PH card links to the System Study and the standalone implementation. Official Gazette and six other profiles are coming-soon cards with no route. |
| `/systems/op-ph` | Entry dossier: intro, direction, five scenes, anti-slop list, agent brief, disclaimer, image attribution. |
| `/systems/op-ph/foundations/<name>` | Seven foundation deltas: color, typography, space, radius, elevation, motion, iconography. |
| `/systems/op-ph/study` | Field study, opportunities, product definition, art direction, scenes, component gaps, critique, assumptions, open items. |

**Key source files**

- `lib/systems/op-ph.ts` — profile (identity, palette, type, scale, anti-slop, agent prompt, preview copy, skin, disclaimer).
- `lib/systems/op-ph-foundations.ts` — foundation delta rows derived from the profile.
- `components/systems/op-ph-entry.tsx` — five scenes on one page.
- `components/systems/op-ph-register.tsx` — client-side archive register with `aria-pressed` filters and a live count.
- `components/systems/scene.tsx` / `system-theme.tsx` — shared scene chrome and scoping.
- `app/globals.css` — `.system-theme-op-ph` scope and `.op-ph-type` typography.

**Decisions recorded**

- Paper direction approved as *study direction* on 2026-12-19 (`INHERITANCE.md`).
- Scenes are intentionally set pieces on one page, not navigable routes; promoting
  them is future work, not a gap.
- Token values are study values, not ratified agency tokens.
- One light stage in both appearances; no dark palette is invented.

## 2. Standalone consumer app (`apps/op-ph`)

Built as a true registry consumer: components are shadcn-installed copies, never
imports from `apps/site`. CI enforces the boundary.

| Route | Purpose |
|---|---|
| `/` | Front door: one reading line, numbered index (office, announcements, issuances), status badge. |
| `/institution` | Numbered About-OP index; mandate modelled locally, other pages link to their live sources. |
| `/announcements` | Current communication list plus latest procurement notices with source links. |
| `/announcements/mandate-and-functions` | Editorial article with body measure and a source/related rail. |
| `/issuances` | Issuance-type chips (all link to Official Gazette) plus the archive register. |
| `/issuances/mc-141` | One fully modelled document: type, number, signed date, office, labelled summary, Gazette entry, PDF, back link. |
| `/procurement` | The 17 procurement notice categories consolidated into four lifecycle groups, each row linking to the live OP page. |

**App-owned expression:** `app/globals.css` (OP palette mapped onto semantic roles),
`assets/fonts/` (Redaction, Cormorant Garamond, Paper Mono, Allo, all OFL),
`components/op-shell.tsx` (header nav + independence footer), `lib/documents.ts`
(copied facts, never invented).

## 3. Specification and research documents

| Document | Contents |
|---|---|
| `docs/systems/op-ph/SYSTEM.md` | Identity, jobs, users, research basis, principles, scope, lifecycle. |
| `docs/systems/op-ph/DESIGN.md` | Actionable color, type, composition, motion, interaction, responsive and "do not" rules. |
| `docs/systems/op-ph/INHERITANCE.md` | Inherited / adapted / exception table per foundation plus the agent-readable spec. |
| `docs/systems/op-ph/SITE-MAP.md` | Consolidated OP Proper crawl (2026-12-20): IA, routes, homepage anatomy, redesign disposition, source-site issues. |

## 4. Research evidence actually stored

| Evidence | Date | Form | Limits |
|---|---|---|---|
| Study observations | 2026-11-29 | Prose rows in the Study page | One desktop-like viewport (~1000×700); no mobile, keyboard, screen reader, resize or performance test; direct fetch 403 |
| OP Proper crawl | 2026-12-20 | `SITE-MAP.md` prose/tables | 49 same-origin homepage links, nav menus, 8 About-OP pages; raw artifacts stayed in a session log, not the repo |
| Official Gazette vocabulary | 2026-11-29 | Study prose | No stored captures |

There are **no screenshots, route files, page inventories, content inventories or
interaction captures** in the repository. Only Systems card imagery exists
(`apps/site/public/systems/`), and that is institutional illustration, not site capture.

## 5. Validation status

- Registry-level: CI builds the site and the OP app; every registry item is
  smoke-installed.
- OP app: no test suite; validated by build plus the consumer guard.
- System dossier: Lighthouse accessibility 1.00 recorded for entry and Study after
  contrast fixes (2026-12-01 critique). That is a static audit, not a task test.
- Open: mobile-width visual check, screen-reader pass, text-resize test, performance
  measurement, real external-builder review.

## 6. Assessment

**Preserve:** the provenance rules, the paper/oxide direction, the numbered front door,
the consumer boundary, the labelled summaries and the honest external links.

**Improve:** the evidence base (this reassessment), one consolidated dossier, the
duplicated register, OP app tests, responsive/a11y verification.

**Do not:** restart the design from zero, promote the scenes to routes without a reason,
or claim official affiliation at any point.
