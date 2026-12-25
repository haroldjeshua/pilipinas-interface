# OP PH — System spec

Independent design exploration by Pilipinas Interface. Not commissioned by,
affiliated with, endorsed by, or an official redesign of the Office of the
President of the Philippines.

Parent spec: `docs/backlogs/systems-architecture.md`. Inheritance table +
Paper-direction decision + agent-readable spec: `INHERITANCE.md` (same
folder), approved 2026-12-19. Implementation:
`apps/site/lib/systems/op-ph.ts` (profile), `apps/site/components/systems/op-ph-entry.tsx`,
`apps/site/components/systems/op-ph-register.tsx`, scope `.system-theme-op-ph` and
`.op-ph-type` in `apps/site/app/globals.css`.

## Identity

- **Name:** OP PH. **Institution:** Office of the President of the Philippines.
- **Jobs:** (1) explain the institution, (2) publish current communication,
  (3) keep official issuances findable with their source.
- **Users:** residents and researchers who arrive to understand the office, then
  reach the original document behind a notice.

## Research basis

Field study on the Study page (`/systems/op-ph/study`), evidence-dated
2026-11-29. Verified facts: the OP Proper homepage leads with a procurement
carousel; its navigation carries 205 links, 50 without a usable href; News is
mostly holiday listings plus an external press link; issuances live on the
Official Gazette with a consistent vocabulary (type, number and series, signed
date, issuing office, PDF, permalink).

Opportunities carried into the design: separate institution, current
communication, and issuances at the front door. Keep provenance attached to
every document. Give formal copy a reading measure that survives a phone.

## Principles

- Institution first. No procurement carousel as a front door.
- Provenance travels. Type, number, signed date, office, source, and PDF stay
  together. Summaries are labeled as summaries.
- Quiet chrome. Editorial serif does the formal work. Controls stay familiar.
- Nothing invented. No document numbers, dates, seals, or official text.

## Scope

In: entry with front door, archive register, editorial article, official
document, institution index, foundation deltas, study. Out: live search or
data, submissions, official branding, dark palette invention.

## Implemented state (2026-12-24)

The standalone app (`apps/op-ph`) has 13 routes: front door, institution,
announcements, mandate article, issuances register, MC 141 document,
procurement, resources, search, careers, contact, accessibility, 404.
Type is the four-face direction (Redaction display, Cormorant Garamond
reading, Inter interface, Paper Mono references). Motion on interactive
controls follows Apple-style spring behaviour with reduced-motion guards,
recorded as an amendment in `DESIGN.md`. The reassessment audit trail,
including Phase 08 release readiness, lives in `reassessment/`.
Search covers only the records modelled here and says so.

## Lifecycle

Active flagship. Slug `op-ph`. When a second System activates, this spec's
structure (one `SYSTEM.md`, one `DESIGN.md`, one profile, one theme scope) is
the template. See the dossier structure in the parent spec.
