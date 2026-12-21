# OP PH — Inheritance, adaptation, exceptions

The single table the Positioning doc §6.4 asks for: what OP PH takes from the
shared Foundations unchanged, what it adapts for its institutional context,
and where it knowingly exceptions — with reasons. Sources: `SYSTEM.md`,
`DESIGN.md`, `apps/site/lib/systems/op-ph.ts` (profile),
`op-ph-foundations.ts` (delta pages), `op-ph-entry.tsx` / `op-ph-register.tsx`.

**Paper-direction decision (2026-12-19):** the Paper canvas direction
(`docs/backlogs/systems-architecture.md` Phase 3, done 2026-12-13) is
**approved as the study direction** — the flat paper stage, Redaction/
Cormorant/Paper-Mono/Allo voice assignment, and oxide-as-only-marker stand.
This approval gates nothing further; the agent-readable spec below (backlog
Phase 4) is unblocked. Token values remain *study values, not ratified
agency tokens* — approval covers direction, not institutional adoption.

**Experience decision (2026-12-19):** the entry-page dossier (front door +
announcements + article + document + institution scenes + archive register)
**is** the coherent representative experience. Scenes are intentionally
set pieces on one page; promoting them to navigable routes is future work,
not a gap. The register's filters are real (`aria-pressed` buttons,
`aria-live` count) and tiles link to real sources.

## Table

| Area | Inherited (never reinvented) | Adapted for OP PH | Exception + reason |
|---|---|---|---|
| Color | Semantic roles, contrast floors, status = dot + word (never color alone); `--ph-*` reference-only | Warm paper palette: archive `#EDEDE7`, paper `#FAFAF8`, ink `#151515`, graphite `#6B6B6B`, line `#E2E2DE` | **Oxide `#8C2F2F` is the sole accent**, issued states/active rules only — one restrained marker replaces a status palette so the archive reads as one paper system, not a dashboard |
| Appearance | Light/dark discipline, token roles | One light stage in both appearances | **No dark palette invented** — a formal archive has no credible dark form; inventing one would fake institutional completeness |
| Typography | Type-scale logic, `font-synthesis` off, tabular numerals for references | Document set: Redaction display (one italic line/headline), Cormorant 17px/1.6 reading at 68ch, Paper Mono references, Allo controls | Redaction never carries body text; Cormorant never below 17px — formal voice must stay legible on a phone, per the study's core friction finding |
| Space / layout | Spacing scale logic, responsive stacking rules | 4px base, wide gaps between numbered sections, 68ch measure | Front door is a numbered index, not a hero/carousel — deliberate anti-pattern vs the real site's procurement carousel (study evidence, 2026-11-29) |
| Radius / elevation | Shape ownership by components | 999px filter pills only; 2px controls; 0 scenes/dividers | **No elevation/shadows anywhere** — depth from scale, weight, hairlines. Keeps the document-as-object metaphor honest |
| Motion | Shared durations/easings, reduced-motion contract | Press `scale(0.97)` 160ms; hover color-only 150ms gated `(hover:hover)`; keyboard never animates | No decorative motion at all — editorial quiet is the point; nothing moves just to signal "designed" |
| Iconography | One slot-mapped stroke set at 2px (`icon-context`) | Status always icon + word | No seal, wordmark, or campaign marks ever (independence + §10-Risk 6) |
| Components | Shared primitives where they fit (`Badge` for status, focus ring `--focus-ring` in scope); shared interaction contracts | Archive tiles (not cards): gray field, centered sheet, caption outside the box, ≤3 lines | Register tiles and scenes are bespoke composition, **not** Card — a document tile is evidence, not a record card; forcing Card anatomy would misrepresent provenance |
| Patterns | PSGC/gov-ID patterns untouched (not in OP scope) | Provenance pattern: type №, signed date, issuing office, PDF, source travel together; summaries labelled summaries | Invented content is banned even as placeholder realism — no fake document numbers/dates presented as text |
| Accessibility | Full shared contract: focus traps, Esc, labels, `aria-live` counts, AA contrast floor (caption meta ≥ `#4E4E47` on archive ground) | Oxide focus ring within the system scope | **No exceptions.** Accessibility is Layer A and never traded for expression (systems-architecture.md) |
| Content voice | Plain-language rule (research 05) | Formal institutional register for mandate/document copy; summaries explicitly marked | — |

## For agents implementing OP PH (agent-readable spec, backlog Phase 4)

1. Read this table + `DESIGN.md` + the profile's `agentPrompt` (`op-ph.ts:49`). If a rule here conflicts with a foundation token, the foundation wins and the conflict gets written down.
2. Palette/type/motion values above are the *study's* — copy them from the profile, never invent parallel values, never introduce a second accent, texture, gradient, or stock imagery.
3. Provenance on every document: type, number, series, signed date, issuing office, source link, PDF. Summaries labelled. Nothing invented — no document numbers, dates, seals, or official text.
4. Reuse shared primitives and contracts first (`Badge`, focus rings, dialog contract); bespoke composition only where the tile/scene anatomy genuinely differs, and say why in the change.
5. Validate: `npm run check:drift`, `tsc`, tests, `next build` from `apps/site`; visually check both appearances (stage stays light) and a narrow phone viewport.
6. Disclaimer stays visible: independent exploration, no affiliation/endorsement, on entry, study, and gallery surfaces.
