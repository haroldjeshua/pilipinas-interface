# Systems brief — working spec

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
- **Right rail:** On this page (scroll-tracked) · Copy prompt (system brief) · GitHub link.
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

Phase 3 — systems index redesign.

Phase 4 — roll-out one system per pass; only after that system's scene list is confirmed (PhilHealth → Pag-IBIG → LTO → DFA → DSWD).

Phase 5 — agent affordances last: copy prompt → Markdown route if cheap → Human/Agent toggle. Quantified meta descriptions only from real data.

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
