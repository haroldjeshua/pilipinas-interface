# Systems architecture — governing spec (2026-12-13)

Status: **approved direction, Phase 0 audit + Phase 1 architecture + Phase 2 cleanup done**.
This file supersedes `docs/vision/systems-brief.md` (kept for history; see banner there).
Source direction: the Systems master context dated 2026-12-13 (OP PH flagship brief).

## Definition

> A System is a contextualized design language and interface architecture developed for a
> particular institution, industry, service, or operating environment. It translates shared
> Pilipinas-Interface foundations into a distinct visual identity, information architecture,
> interaction model, and component composition while preserving accessibility, usability,
> consistency, and implementation integrity.

A System is **not** a color theme, a branded shadcn, a homepage redesign, or a miniature
copy of Foundations. Every System must answer: who it is for, what it communicates, what it
accomplishes, how it behaves, how it looks, what it requires, how it is implemented.

Governing philosophy: **Functional Clarity · Contextual Character · Considered Craft.**
Review line: *Useful first. Distinct by design. Refined through restraint.*

## Two layers (non-negotiable)

| Layer | Owns | Rule |
|---|---|---|
| A — Shared identity (Foundations) | Accessibility, semantics, color roles, type foundations, spacing logic, interaction contracts, responsiveness, component primitives | Never reinvented per System. Inspect `apps/site/app/globals.css` + `/docs/foundations/*` first. |
| B — Contextual identity (the System) | Art direction, palette mapping, typeface selection/application, composition/density, surfaces, content voice, imagery | Distinct per System. Shared function ≠ shared appearance. |

Section boundaries stay: Foundations = principles/tokens; Components = reusable blocks;
Systems = contextual identities; Patterns = recurring problems; Implementation = worked
products (e.g. Pilipinas at `/implementation/pilipinas-gov`); Research = evidence.

## Adaptive Expression (bounded, optional)

A System *may* derive a **contextual accent** from a contextual asset (e.g. an official
publication photo), mapped only into permitted roles after saturation + contrast validation,
with the System identity as fallback. Foundations tokens and status colors never change
meaning from imagery; primary surfaces and text stay semantic. Optional capability — never
forced (clinical/operational systems may require stable color). **Not implemented for OP PH
v1**; documented here only.

## Lifecycle + routing (enforced in code)

- Exactly one **active** System at a time: `ACTIVE_SYSTEM_SLUGS` in
  `apps/site/lib/systems/index.ts` (currently `op-ph` only).
- The `/systems` OP PH card carries two destinations: **View System Study**
  → `/systems/op-ph` (the full System entry: introduction, foundations, study)
  and **Visit Implementation** → the standalone consumer app in `apps/op-ph`
  (`http://localhost:3001` in local development). The card itself has no
  extra expansion dialog; the southeast-to-northwest motion is the card's
  entrance from its bottom-right corner. A centered faux window over the
  contextual photograph, grounded by a subtle overlay and capped at the same
  `max-w-[340px]` scale as the coming-soon windows, gives each system its own
  entry-point composition: OP renders its issuance register as a document
  workspace (header, filter pills, white document cards), while the Official
  Gazette renders a print-edition slip (masthead, volume/issue record,
  layered pages). Never a shared generic table. Image attribution lives on
  the OP PH entry slug, not on the Systems index.
- The Official Gazette (`official-gazette`) is a proposed, coming-soon gallery
  entry (profile in `lib/systems/official-gazette.ts`): verified identity and
  contextual public-domain imagery, no route, no published study or
  implementation, no invented palette. `SystemsSidebar` renders a dashed
  outline instead of a swatch for entries without a validated palette.
- All other gallery entries are **coming-soon**: visible cards, no `href`,
  `aria-disabled`, muted thumbnail, "Coming soon" badge. No slug, path, or route exists for
  them — `app/systems/[slug]/layout.tsx` calls `notFound()` for non-active slugs, static
  params only generate the active slug, and search/nav/docs contain no links to them.
- Disabled Systems keep their **profile data** (`lib/systems/<slug>.ts`: tagline, friction,
  brief, palette, anti-slop, agent prompt, skin) as the idea source for a future fresh
  build. Their scene/entry components were removed 2026-12-13 (see salvage inventory);
  git history retains them.
- Pilipinas is an Implementation, not a System entry: `/implementation/pilipinas-gov`
  stays active; the permanent redirect from `/systems/pilipinas-gov` stays.

## System Dossier (target structure for every future System)

01 Identity · 02 Context & Research · 03 Design Principles · 04 Visual Identity ·
05 Foundations (semantic mappings) · 06 Components · 07 Patterns · 08 Interaction ·
09 Implementation · 10 Guidance. Document only what is true; unfinished = labeled unfinished.

Agent-readable spec per System (Phase 4, after Paper approval):
`SYSTEM.md` (context, purpose, constraints) + `DESIGN.md` (concrete visual rules) +
token mappings in the existing `.system-theme-<slug>` scope pattern in `globals.css`.
Do not create these until the visual direction is approved in the design canvas.

## Token governance

Reuse Foundation roles (`--background`, `--foreground`, `--surface-*`, `--fs-*`,
status tokens). A System declares only a delta scope (precedent:
`.system-theme-op-ph` — `--system-accent`, `--system-accent-ink`, `--system-surface`,
`--system-card`). No duplicated tokens, no hex scattered in components, `--ph-*` scales
stay reference-only. New global token ⇒ one-sentence justification per `CONTRIBUTING.md`.

## Flagship: OP PH (`/systems/op-ph`)

Slug renamed from the working `ootp-ph` on 2026-12-13 (display name **OP PH**).
Existing good work carried over unchanged in substance: profile
(`lib/systems/op-ph.ts`), five-scene entry (`op-ph-entry.tsx` + `op-ph-register.tsx`),
Study page with field research, foundation deltas (`op-ph-foundations.ts`), theme scope.

Art direction (already validated in the Study critique, 2026-12-01): monochrome editorial
stage — archive ground `#EDEDE7`, paper `#FAFAF8`, tile field `#E1E1D9`, ink `#151515`,
graphite `#6B6B6B`, line `#E2E2DE`, one oxide marker `#8C2F2F`. Redaction display (one
italic line per headline), Cormorant Garamond reading serif, Paper Mono
references/dates, Allo controls. No seal, no paper texture, no flag palette,
no dark invention (same light stage in both appearances). These are the existing
Editorial/Document type-set faces already wired in `globals.css` + root layout — no new fonts.

Visual inspiration for the memorandum/issuance cards (user-provided 2026-12-13):
Linear Documents (`linear.app/now/documents` + screenshots) and Linear-style product UI.
The pattern to adapt, not copy:

- **Document cards in a canonical home.** Issuances live in one register (like Linear
  documents on a workspace/team home), filterable by pill tabs (All / Issuances / Notices),
  instead of a homepage carousel. Each card carries: document-type mark, title, signed-date
  meta, a short excerpt with a soft bottom fade, and provenance (type, number, office,
  source, PDF) kept on the card or one click away.
- **Light writing surface.** Generous line-height, quiet chrome, content first. Cards sit on
  a soft ground with a hairline and a restrained shadow (concentric radius: outer card
  radius = inner content radius + padding). This revisits the current entry's "square
  scenes, no elevation" rule for the *card* pattern only; the editorial article/document
  scenes keep their flat paper stage. Validate the split in Paper before changing code.
- **Product-grade controls.** Pill filters with real pressed state, search that narrows the
  register, keyboard-operable rows. Startup-grade polish means fast, predictable, and
  accessible, not decorative.
- **Agent-friendly by construction.** Same vocabulary in UI copy and `SYSTEM.md`/`DESIGN.md`
  so an agent reproduces the card without inventing fields.

Combined direction v2 (2026-12-13, user-approved base + revision): Linear Documents
mechanics inside a Process Journal archive surface (`processjournal.com`).

- **Surface:** warm gray ground, no display headline on the register, at most one short
  intro paragraph in a narrow column. Whitespace structures; captions sit below tiles,
  outside any box. No shadows on tiles, no borders-as-decoration.
- **Tiles, not card chrome:** each issuance is an archive tile (gray field, document
  artifact centered) with a plain caption: title, signed-date meta, source line.
  Provenance (type, number, date, office, PDF) stays attached. Letterhead serif stays
  on article/document pages only.
- **Linear mechanics retained:** canonical register home, pill filters with real pressed
  state, search narrowing the register, summaries labeled as summaries.
- **Motion (Emil Kowalski rules, for Phase 5):** press feedback `scale(0.97)` at 160ms
  `cubic-bezier(0.23, 1, 0.32, 1)`; hover is background-color only, gated behind
  `(hover: hover)`; entrances from opacity 0 + `translateY(8px)`, never `scale(0)`,
  stagger 50ms; dialogs scale from 0.97 with center origin (modal exception); UI motion
  under 300ms, transform/opacity only; reduced motion keeps opacity/color, drops movement.
- **Copy rules (unslop/slop-audit):** short declarative lines beat paragraphs. No mono
  eyebrow labels on product surfaces (specimen boards may keep page coordinates). One
  idea per line. If a line could sit unchanged in any other project's docs, cut it.

Canvas: Paper file `Pilipinas-Interface`, pages 00 Philosophy / 01 Dossier /
02 OP PH (v1 card register + dialog pair, v2 archive register). v2 supersedes v1 for
the register; v1 remains as exploration history.

Verified research basis (Study page, evidence-dated 2026-11-29): OP Proper homepage leads
with a procurement carousel; off-canvas nav has 205 links (50 dead); News is mostly
holiday listings + external press link; issuances live on Official Gazette with a consistent
vocabulary (type/number/series, signed date, issuing office, PDF, permalink). Opportunities:
separate institution / current communication / issuances at the front door; keep document
provenance attached; editorial reading measure. Independent exploration — never presented
as official or endorsed.

## Salvage inventory (ideas kept from disabled entries)

Profile files remain the source. Scene components deleted; rebuild fresh when a System is
activated. Ideas worth carrying into any future build:

- **PhilSys** — "status in a sentence, never a raw enum"; PSN in tabular mono grouped in
  fours, never truncated; one question per screen; receipts legible at 320px / photographed;
  card-as-artifact ceremony; no invented urgency; palette card stock `#DCE6F2`, seal ink
  `#1B3A5F`, bayad gold `#C6A13B` (in profile).
- **PhilHealth** — answer "Am I covered?" in one sentence before any table; every peso
  figure labeled (premium / balance / ceiling) in tabular mono; pending = amber & fixable,
  never scarlet for money owed; one reassuring serif line per page, never on legal text.
- **LTO** — preparation guide bounded to private vehicle + prior LTMS renewal; separate
  general vs conditional requirements; never present the charter's 15-minute target as a
  guaranteed end-to-end duration; official transaction stays with LTO.
- **Pag-IBIG** — one number per screen; milestones-not-fine-print; aspirational, precise,
  never sentimental (profile brief).
- **DFA** — branch/date/requirements/reschedule rules stated before asking anything;
  hospitality calm at a government counter (profile brief).
- **DSWD** — benefits not charity; plain words, image-first, read-aloud-safe; parallel
  Filipino/English; every notice ends with what to bring + where to go (profile brief).
- **Shared** — the `Scene` primitive (stage, caption, footer meta/actions, `rule=`) by
  `pilipinas-gov-dossier` and OP PH; faux-window card thumbnails; `SystemTheme` scoping.

## Phases

- [x] 0 Audit — code-verified (routes, tokens, type sets, components, canvas status).
- [x] 1 Architecture — this file.
- [x] 2 Cleanup — OP PH sole active route; others coming-soon cards; rename to `op-ph`;
      search/docs links fixed; low-quality scene components removed.
- [x] 3 Paper canvas — done 2026-12-13 (00 Philosophy, 01 Dossier, 02 OP PH v1 cards +
      dialog pair, v2 archive register after combined Linear × Process direction).
      Copy audited with unslop/slop-audit; v2 pending user approval before Phase 4.
- [x] 4 OP PH spec — `docs/systems/op-ph/SYSTEM.md` + `DESIGN.md` (2026-12-13).
- [x] 5 Implementation — archive register entry rebuilt on existing stack with the
      Document type roles (Redaction / Cormorant Garamond / Paper Mono / Allo).
- [~] 6 Validation — done 2026-12-13: browser pass on `/systems/op-ph` (no console
      errors), keyboard filter walkthrough (focus, Enter, `aria-pressed`, live region),
      `/systems` disabled-card check, dead-slug 404s (`philsys`, `ootp-ph`), Lighthouse
      accessibility 1.0 / best-practices 1.0 / SEO 1.0 after fixing Scene footer meta
      (`text-muted-foreground`) and OP reading ink. Still open: mobile-width visual
      check (no viewport emulation in tooling), screen-reader pass, text-resize test.

## Open decisions

- Paper direction approval gates Phase 4–5. UI SDK (`vercel-labs/ui`) is **evaluate-only**:
  adopt per-component only with a concrete interaction need vs the current primitives.
- OP PH dark appearance: currently one light stage in both appearances (deliberate, from
  the Study). Revisit only with real values.
