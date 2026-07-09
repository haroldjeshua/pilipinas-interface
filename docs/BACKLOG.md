# Pilipinas Interface — BACKLOG.md

## Open Ideas and Future Directions

This document is a living record of ideas that have emerged from the
development of Pilipinas Interface — experiments, companion projects,
and directional concepts that are either too large, too early, or too
separate in scope to belong in the current phase plan.

These ideas are published openly and intentionally. The essence of this
project is open infrastructure — if any of these ideas resonate with
another builder, designer, or team and they want to pick one up and
build it, that is not just acceptable, that is the goal. Attribution
to Pilipinas Interface as the origin of the idea is appreciated but
not required.

If you are an OSS contributor reading this: pick something, run with it.

---

## How to Read This Document

Each idea is tagged with a rough category:

- `[companion]` — a standalone project that could live alongside
  Pilipinas Interface; related in spirit but separate in scope
- `[experiment]` — something to explore inside `content/experiments/`
  before deciding if it belongs anywhere larger
- `[pattern]` — a future pattern candidate for the pattern library
- `[research]` — a research note that should be written before anything
  else on this topic

Ideas also carry a rough status:

- `[parked]` — not being worked on, fully available for anyone to pick up
- `[watching]` — no active work but keeping an eye on adjacent space
- `[someday]` — personal interest, will revisit if bandwidth allows

---

## Companion Project Ideas

### Filipino Free Font Library `[companion]` `[parked]`

A curated, browsable directory of free fonts made by Filipino designers
and type foundries. Links only — no font file hosting. Free tier only.
For Filipino builders and designers who need a reference beyond Google
Fonts. Curation criteria should be grounded in the typography research
from `content/research/03-typography-filipino-english.mdx`.

**Why it matters:** There is no single, well-maintained reference for
Filipino-made free fonts. Builders default to Google Fonts not because
it is the best choice but because it is the only obvious one.

**What it is not:** A font CDN, a paid font marketplace, or a design
agency portfolio aggregator.

**Working name:** `tipong-pinoy` or `filipino-type`
**Earliest viable start:** After Phase 1 research notes on typography
are written — those notes directly inform curation criteria.

---

### Filipino Heritage Library `[companion]` `[parked]`

A digital resource that applies modern design and interaction thinking
to Philippine heritage content — historical artifacts, pre-colonial
scripts, archival photography, cultural records. Not a replacement for
existing archives (National Library, Ayala Museum, etc.) but a design
exploration of what those archives could feel like if presented with
contemporary web craft.

**Why it matters:** Most digitized Philippine heritage content is
presented in ways that feel archival in the bureaucratic sense —
scanned PDFs, unsearchable image dumps, early-2000s web layouts. The
content is extraordinary. The presentation buries it.

**What it is not:** A copyright workaround, a scraper of existing
archives, or an attempt to host content without proper attribution and
licensing.

**Relationship to Pilipinas Interface:** Could use `@pilipinas/themes`
as its visual foundation. Also a natural home for typographic
explorations involving Baybayin and pre-colonial script (connects to
the Kudlit experiment).

**Working name:** `arkibo` or `pamana`

---

### Filipino Artists Showcase `[companion]` `[parked]`

A Dribbble-like platform exclusive to Filipino artists, designers, and
creatives — but built with modern interaction design principles rather
than the static grid that defines most portfolio platforms. Inspired by
canvas-first interfaces like Cosmos.so: spatial, exploratory, less like
a gallery and more like a creative space.

**Why it matters:** Filipino creative talent is genuinely exceptional
and globally underrepresented in the platforms where the design
industry browses for talent and inspiration. A dedicated, well-designed
showcase could change that visibility.

**What it is not:** A freelance marketplace, a hiring platform, or a
social network with engagement mechanics. A showcase — the emphasis is
on the work, not the metrics.

**Technical considerations:** Canvas-based browsing UI is a significant
engineering investment. This is not a weekend project. Worth scoping
carefully before starting.

**Working name:** `likhain` or `gawa`

---

## Experiment Ideas

_Ideas that belong in `content/experiments/` first — explore before
committing to a larger scope._

_(Empty for now — add as they emerge)_

---

## Pattern Ideas

_Potential future additions to the pattern library, beyond the current
phase plan. Not scheduled yet._

**Promoted to Phase 3 (existing showcases → full patterns):**
- ~~Barangay directory layout~~ → Showcase exists at `themes/showcase/barangay-directory`. Needs promotion to full pattern under `patterns/data/barangay-directory` (Phase 3).
- ~~Election results display~~ — Showcase exists at `themes/showcase/election-results`. Needs promotion (Phase 3).
- ~~Public transportation information~~ — Showcase exists at `themes/showcase/transportation-schedule`. Needs promotion (Phase 3).
- ~~Disaster alert banners~~ — Showcase exists at `themes/showcase/disaster-alert`. Needs promotion (Phase 3).
- ~~Weather bulletin~~ — Showcase exists at `themes/showcase/weather-bulletin`. Needs promotion (Phase 3).
- ~~Public service status~~ — Showcase exists at `themes/showcase/public-service-status`. Needs promotion (Phase 3).

**Still in backlog (not yet built, not even as showcases):**
- Scholarship and application forms — multi-step flow patterns specific
  to Philippine government scholarship and benefits applications
- Disaster preparedness checklist — structured list pattern with
  status indicators, adapted for NDRRMC/PAGASA alert contexts

---

## Research Ideas

_Topics worth a dedicated research note that haven't been scheduled yet._

- Filipino reading patterns on screen — how Tagalog/Filipino reads
  differently from English in digital interfaces (word length, rhythm,
  scan patterns)
- Regional language considerations — Cebuano, Ilocano, Hiligaynon in
  digital interfaces; what multilingual beyond Filipino/English means
- Philippine color culture — color associations, cultural meanings,
  and how they differ from Western defaults (relevant to semantic
  token decisions)
- Low-bandwidth interaction patterns — design strategies for users on
  prepaid data with limited monthly allocation

---

## Idea Inbox

_Drop new ideas here as they arrive. Do not open files or branches for
them. Review at the next natural break and route to the appropriate
section above or to PHASES.md if they are current-phase relevant._

| Idea                       | Date noted | Routed to   |
| -------------------------- | ---------- | ----------- |
| Filipino Free Font Library | Phase 0    | Companion ↑ |
| Filipino Heritage Library  | Phase 1    | Companion ↑ |
| Filipino Artists Showcase  | Phase 1    | Companion ↑ |

---

## A Note to Future Contributors

If you found this document and something here sparked an idea or matched
something you were already thinking about — build it. You do not need
permission. If you want to coordinate, open an issue or discussion on
the Pilipinas Interface repository. If you want to build it independently
and just found this useful as a starting point, that is equally valid.

The goal of publishing this openly is to make it easier for the right
person to find the right idea at the right time. That person might not
be the one who wrote this down.
