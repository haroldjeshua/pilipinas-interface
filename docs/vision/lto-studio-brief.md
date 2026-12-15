# LTO — Systems Design Studio brief

> **Historical, not implemented.** Only `op-ph` is active; LTO is a coming-soon
> gallery entry with no route (`apps/site/lib/systems/index.ts`). See
> `docs/backlogs/systems-architecture.md`.

Status: Stage D implementation, 2026-12-01. Independent concept; not an official
LTO product, redesign, endorsement, or affiliation.

## Product premise

A preparation-first guide for private vehicle owners preparing for a motor
vehicle registration renewal. The bounded example assumes a previous LTMS
renewal transaction. It explains preparation and hands off to official LTO
channels; it does not check eligibility, calculate fees, submit applications,
or claim every renewal can be completed online.

## Field study

Scope: review of the LTO Citizen’s Charter renewal section and the public LTMS
portal. No authenticated transaction, mobile walkthrough, keyboard audit, or
assistive-technology review was performed.

### Observations

1. The Charter lists online renewal through LTMS and separately describes
   office-based processing. The concept must keep those paths distinct.
2. The Charter lists an online renewal case with a previous LTMS renewal
   transaction. This is the bounded audience for the prototype.
3. General requirements include appropriate insurance and inspection-related
   records. Conditional requirements vary by vehicle category.
4. The published online steps include selecting a vehicle and application
   type, validating requirements, proceeding to payment, reviewing a summary,
   submitting, saving confirmation, and receiving an OR by email.
5. The Charter states 15 minutes after complete requirements are submitted as
   processing time. This is not represented as a guaranteed end-to-end duration.

### Design opportunities

- Put the next step before detailed process information.
- Separate general requirements from conditional requirements.
- End with a clear handoff to the official portal and a reminder to verify
  current details there.

## Product definition

- **Primary audience:** private vehicle owner with a previous LTMS renewal.
- **Primary task:** prepare records and understand the official renewal path.
- **Supporting tasks:** identify potentially applicable requirements; continue
  to an official LTO channel.
- **MVP scenes:** service home, renewal overview, preparation checklist,
  proposed review flow, next step.
- **Out of scope:** live eligibility checks, fee calculation, payment, document
  upload, application submission, status tracking, office appointment booking,
  and claims about current fees or surcharges.
- **Success:** a reader can distinguish general from conditional preparation,
  understand the concept’s boundaries, and reach the official portal.

## Design direction

Preparation-first and procedural. Use a route-like numbered sequence for
orientation, a plain checklist for requirements, and a restrained plate-paper
and asphalt palette as a proposed LTO expression. Amber is a proposed current
step marker, not an official LTO semantic. Red is not used for generic emphasis.
No countdowns, false urgency, fabricated fee amounts, or official marks.

## Foundation and component mapping

- Existing `SystemTheme`, semantic surface/text/border tokens and scoped LTO
  skin.
- Existing `Scene`, `Badge`, `Link`, and typography scale.
- No new global tokens or registry components.
- The sample review state is static and labeled as a prototype; it does not
  imply real validation or submission.

## Official sources

- [LTO Citizen’s Charter — Renewal of Motor Vehicle Registration](https://www.lto.gov.ph/wp-content/uploads/2023/09/3-CC2024-MV-RENEW.pdf),
  especially pp. 150–154 of the document. Requirements and process copy should
  be rechecked against the latest Charter before publication.
- [LTMS public portal](https://portal.lto.gov.ph/ords/f?p=PUBLIC_PORTAL:HOME::::::).

## Open work

Mobile and keyboard review; verify current source documents and fees before
adding concrete values; consider a firsthand eligible LTMS journey only if
credentials and a real renewal case are available. The concept makes no
accessibility compliance claim.
