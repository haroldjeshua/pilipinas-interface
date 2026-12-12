# Systems brief — working spec

> **Superseded 2026-12-13.** The governing Systems architecture now lives in
> `docs/backlogs/systems-architecture.md` (definition, two-layer model, lifecycle,
> OP PH flagship, salvage inventory). This brief is kept for history. Where the two
> disagree, the backlog spec wins.

Settled decisions for `/systems`. Enforced; not a wish list.

## Definition

A **system** in `/systems` is a documented expression of the base Pilipinas Interface foundation for one context: tokens, tone, rules and scenes that dress the same registry components for one doorway.

Two boundaries, both enforced:

- Not a parallel component library. Systems compose from the registry (`@pilipinas/*`); they do not fork components.
- Not an official brand. Every system is a proposed direction; no agency logos, no implied endorsement.

## Information architecture

| Section | Route | Boundary test |
|---|---|---|
| Home | `/` | Does it introduce the whole project? |
| Docs | `/docs` | Would it exist no matter which skin is applied? |
| Systems | `/systems` | Would it change if you swapped the tokens and the voice? |
| Patterns | `/patterns` | Is it a recurring problem, independent of one agency's look? |
| Implementation | `/implementation` | Is it a real thing built or being built with Pilipinas Interface? |
| Research | `/research` | Is it an argument or a finding, not a UI artifact? |

Rule of thumb: docs is what the parts are; patterns is how parts recur; systems is how the parts feel in one doorway; implementation is who shipped it; research is why.

## Systems index (`/systems`)

A curated editorial archive, not a gallery of cards. Each of the six entries shows:

- name
- agency short name + legal basis (small meta)
- one descriptor in `adjective` and `adjective`, for whom
- status chip (`Proposed`)
- one signature scene thumbnail rendered from the system's skin (registry components; not a text-snippet mock-up)
- one click target — the system name; no "Dossier →" label

No numbering. No long paragraph. The disclaimer lives as one slim footer line.
A "Looking for a real implementation?" line links to `/implementation`.

## Entry (`/systems/[slug]`)

Mini docs site, same chrome across systems:

- **Left nav:** Introduction · Foundations (only pages with a real delta vs `/docs`) · Anti-slop · Components (registry-composed) · `← All systems` switcher (sliding pill, matching the docs sidebar pattern).
- **No right rail.** The On-this-page rail is scoped to `/docs/components/*` only. Systems keep the left nav; the copy-prompt brief lives in the dossier body.
- **Footer:** one disclaimer line: *"A proposed design direction by Pilipinas Interface. Not an official brand of [agency]."* · "Read the research" link.
- No page opens with a wall of prose.

### Introduction spec

Order: name → descriptor (one sentence) → one signature rule (one sentence, visibly true in every scene; optional) → meta line (agency · law · `Proposed`) → **scenes** (5–8, narrative order) → Direction block (≤120 words) → Next system →.

Existing Introduction copy is condensed into the Direction block. The "what is broken today" evidence list moves to the matching `/research` entry; the entry links to it.

### Scene anatomy

A `Scene` (one reusable component):

```
Label (moment-named, 1–3 words, anchor id)
┌─ stage (tinted with system's ground, 1px hairline, rounded) ─┐
│  [optional prompt line]                                      │
│  ┌─ card ───────────────────────────────────────────┐        │
│  │  title · content (rows / record / field / banner)│        │
│  │  ─────────────────────────────────────────────── │        │
│  │  footer strip: meta (left) · action(s) (right)  │        │
│  └──────────────────────────────────────────────────┘        │
└──────────────────────────────────────────────────────────────┘
```

Rules:

- Footer strip: metadata left (reference number, date, "Checked just now"), at most two actions right. At most one action carries the signature treatment.
- Rows: label left, status right. Status is an icon + human word or sentence; never a raw enum.
- A caption below the label is allowed; never a paragraph.
- Scenes are composed only from registry components inside a theme scope for the system. If something is missing, log a gap in the report — do not invent a component.
- Every scene has an anchor `id` feeding the right rail.
- Scenes may link narratively (same person / reference across scenes).
- A scene may declare `rule=`, naming the anti-slop item or foundation it demonstrates; render as a footnote linking to that page.
- Scene language is mixed: chrome in Filipino where the real UI would be; reference strings in English/mono; one or two fully Filipino scenes where they carry the argument.

### Foundation pages

Each shows the system's **delta against base tokens** with a rationale per value, reusing the constraint-argued copy already written (68ch measure; AA at 12px; no springs on status changes; etc.). No invented values; split the existing swatch lists, don't rewrite them.

Anti-slop is a section/page alongside Foundations, with the existing rules, unchanged.

## Build order

Phase 0 (now) — audit only, no code changes. Report: current routes, layout/nav components, registry inventory for scenes, `/docs` Markdown convention, and gaps. Stop and report.

Phase 1 — shell + primitives. Entry layout (left nav, right rail, dock if any), `<Scene>` with stage/card/footer, theme-scope wrapper, `SystemEntry`/`Scene` types. One placeholder scene to prove chrome. Stop and report.

Phase 2 — PhilSys as the reference entry. Six scenes (pickup, status-in-a-sentence, PSN, name-as-printed, why-we-ask, receipt-at-terminal), foundations pages, Anti-slop, Direction block, Copy prompt. Nothing else proceeds until this is approved.

Phase 3 — systems index redesign. Each `/systems/[slug]` entry uses nested
layouts: the shared `[slug]/layout.tsx` owns the flagship hero so it stays
visible on the introduction, `foundations` and `study`; `(entry)`, `foundations`
and `study` each own their reading shell and right rail. Nested page titles
follow `{Page} · {System} · Pilipinas Interface`.

Phase 4 — roll out one System per pass after confirming its scene list. LTO is the active first studio exploration under the approved LTO brief; other planned entries remain deferred until this pass is reviewed.

Phase 5 — agent affordances last: the copy-prompt brief stays in the dossier body. No Markdown route, Human/Agent toggle or GitHub rail. Quantified meta descriptions only from real data.

## Non-goals

- No changes to `/docs`, base registry components, or the foundation token system.
- No new npm dependencies.
- No agency logos, seals, or implied endorsement; no official "brand" language.
- No agent-ecosystem/builder-bot scaffolding in this phase.
- No inventing craft or content; if a system lacks a real delta, the page does not ship.

## Settled decisions

- Nav stays "Systems"; definition line on the index page.
- **Pilipinas** is the flagship "First implementation — under construction" dossier at `/implementation/pilipinas-gov`, with a permanent redirect from the old `/systems` path. It is an independent, conceptual digital public information experience, not an official government portal, service or agency, and its domain direction stays outside government namespaces. Its foundations and tokens are not ratified; nothing moves to a shipped state until the concept is real. Route-slug and expression-name changes are separate decisions.
- Signature-rule element is **opt-in**, per system, one line if a system genuinely has one; never a required field, foundation page or prompt.
- Scene language: mixed English/Filipino per scene; tag `FIL`/`EN`/`MIX` subtly.
- Crafts attached to systems come first (typography, contrast, iconography, motion) — the other routes (Research, Implementation) can follow.
- Rollout is strict phase gates: PhilSys first, then index, then sectors one at a time.
- The Pilipinas route slug stays `/implementation/pilipinas-gov`. The copy already uses the name Pilipinas; keeping the slug avoids breaking links.
- The `@pilipinas/ph-gov-theme` registry item keeps its name for now. It is an opt-in theme, not the Pilipinas implementation. Its docs describe the civic semantics plainly and do not imply an official government theme. A rename would break copy-in consumers and is deferred until a real migration need exists.

## Scene foundation priority

The five-moment scene shape in `philhealth-scenes.md` is the working template: a front-door answer, a money or record ledger, a status in a sentence, a fixable verification, and a reader-facing moment. The first full foundation should be the context whose moments the other dossiers can adapt.

| Candidate | Fit | Boundary |
|---|---|---|
| TAPh | Real, already built. Strong stress test for archives, filters and dense data | It is a real project, so it belongs in `/implementation`. "Design-system-ified" does not make it a system dossier. Use it later to test archival patterns |
| Pilipinas | The flagship concept and the "one doorway" that sector systems link to. Its moments are the generic ones: front door, advisory, directory, status, public document | Best foundation for other dossiers. Already has honest copy and a declared skin. No new agency craft is needed |
| Office of the President | Directly exercises the document and editorial pattern: memoranda, circulars, metadata, reader layouts, archives | No validated visual delta exists yet, and a system without a real delta does not ship. Start as a document scene inside the Pilipinas foundation and the document pattern brief; promote to its own system only after research supplies real values |

Recommendation: build the scene foundation on **Pilipinas**, with one scene for sourced public documents drawing on the Office of the President use case. Keep TAPh as an implementation and a later pattern stress test. This gives the other dossiers a reusable set of moments without inventing a visual language for an agency.

Update (2026-11-29): the OP Proper field study records observed information architecture, content and document-provenance issues. This supports a limited standalone exploration at `/systems/ootp-ph`, while the entry remains `in-progress` and does not claim a validated redesign or official affiliation. The Pilipinas-first document scene remains the shared foundation pattern. Editorial structures stay local to OotP until a second real use supports component promotion; the document-pattern initiative remains the cross-system home for that work.

Dark mode follows the declared Pilipinas skin: the dark ground and gold accent already in `lib/systems/pilipinas-gov.ts`. Use them in both appearances rather than inventing a light palette. If a light variant is wanted later, it needs real values.
