# Brand Identity Review — Logo Candidates (2026-12-27)

**Scope:** the three Figma candidates posted with the public-readiness brief,
evaluated against the current live mark. This is a design/legal-risk
assessment, **not legal clearance**. Formal questions belong to the National
Historical Commission of the Philippines (Heraldry and Display Section) and,
for registrability, IPOPHL.

## Current live mark — the problem

`apps/site/public/favicon.svg` (served at pilipinas.harv.computer today):
black squircle containing a white triangle/play shape on the left, a blue bar
over a red bar on the right, a yellow sun disc, and three yellow stars.
Every element of the National Flag's composition is present (white triangle,
blue-over-red bicolor, sun, three stars) — only proportions are stylized.
Relevant framework: RA 8491 (Flag and Heraldic Code) and its IRR §7(c)/§34 on
commercial/logo use of flag elements, RA 8293 §123.1(b) on flag-as-trademark
registrability, IPOPHL guidance. Even stylized, this is the highest-risk
version of the three candidates' family — it literally contains the sun and
stars. **It should not be the mark under which the repo goes public.**

## The three candidates

### Candidate A — monochrome chevron/play (1st image)
Black rounded square; single white abstract double-chevron ("play"/arrow)
glyph, no color fields.

- **Flag distinctiveness: strongest.** No blue/red bicolor, no triangle, no
  sun/stars, no vertical hoist stripe. Nothing heraldically suggestive remains.
- **Small-size legibility: good.** One bold glyph; survives 16px favicon and
  both the header use (`site-header` renders `/favicon.svg` at 22px) and 404.
- **Monochrome: native.** Works in pure black/white — the easiest to maintain
  across docs, GitHub avatar, social preview, print.
- **Weaknesses:** reads first as a media/play button; generic in a crowded
  field of triangle glyphs; communicates nothing Philippine by itself — the
  "Filipino origin" signal would come from the wordmark and copy, not the mark.
  Trademark distinctiveness is therefore the weakest of the three and would
  need a registrability/confusion search before any filing.
- **Wordmark fit:** neutral — pairs cleanly with "Pilipinas Interface" text.

### Candidate B — outlined bicolor (2nd image)
White field, thick black squircle outline; white vertical bar at left edge,
blue rectangle top-right, red rectangle bottom-right.

- **Flag distinctiveness: weakest.** White hoist stripe + blue-over-red
  horizontal bicolor is exactly the flag's field arrangement minus triangle,
  sun, and stars. Removing the sun/stars does not change the underlying
  composition a heraldic reviewer would see.
- **Small-size legibility: poor.** The black outline + white interior bar
  collapses at 16–32px; needs a dark surround to read at all.
- **Monochrome: fails.** The concept *is* the color fields; a mono version is
  a different logo.
- **Wordmark fit:** the outline battles the wordmark's quiet typography.
- Verdict: worst risk/legibility tradeoff of the three. Do not adopt.

### Candidate C — filled bicolor bars (3rd image)
Black rounded square; white vertical rounded bar at left, blue rounded bar
top-right, red rounded bar bottom-right. (Current favicon with triangle→bar
and sun/stars removed.)

- **Flag distinctiveness: medium.** Better than B and the current mark — no
  triangle, sun, or stars — but blue-over-red beside a white vertical bar is
  still the flag's bicolor arrangement, now in the nation's exact colors.
  A reasonable heraldic reader could still see "abstract flag."
- **Small-size legibility: best of the three.** Three bold rounded bars read
  at 16px; the black tile matches current header/avatar contexts.
- **Monochrome: weak** (same color-dependence as B, though a 1-color cut of
  the bar shapes is drawable).
- **Brand continuity:** strongest — evolves the existing mark rather than
  replacing it; keeps a Philippine color signal without heraldic elements.
- **Wordmark fit:** good on black tile next to wordmark.

## Comparative summary

| Criterion | A: mono chevron | B: outlined | C: filled bars |
|---|---|---|---|
| Distance from National Flag | **High** | Low | Medium |
| Sun/stars/triangle present | No | No | No |
| Exact blue-over-red + white hoist | No | **Yes** | **Yes** |
| 16px favicon legibility | Good | Poor | **Best** |
| Monochrome adaptability | **Native** | Fails | Weak |
| Filipino signal in mark itself | None (wordmark carries it) | Colors only | **Colors** |
| Trademark distinctiveness risk | Generic-glyph risk | Flag risk | Flag-adjacent risk |
| Continuity with current mark | Low | Medium | **High** |

## Recommendation

**Adopt Candidate A (monochrome chevron) as the official mark**, and carry
"Philippines-first" through the wordmark, copy, and the `--ph-*` token system
where national colors legitimately live as design tokens — rather than inside
the logo. Rationale: it is the only candidate that fully exits flag
territory, which is the stated goal ("communicate Filipino origin without
depending on a representation of the national flag"); it is the most
maintainable across every surface the project ships; and B/C's color signal
is precisely the legal exposure being retired.

Two honest caveats on A: (1) as posted it looks like a generic play button —
before adoption, give the chevron a slightly ownable geometry (e.g. asymmetry
or a notch referencing the current mark's construction) so it isn't
interchangeable with a media icon; that is a refinement of the selected
candidate, to be approved by the maintainer, not a new logo invented here.
(2) Run a trademark/confusion search (IPOPHL + common app-icon field) before
filing or merchandising.

If the maintainer instead weights continuity/Filipino-color-signal above
legal distance, Candidate C is the fallback — but only after the NHCP
inquiry below, and never B.

## Required asset updates (post-approval, not done in Phase 01)

1. Replace `apps/site/public/favicon.svg`, regenerate `favicon.ico`,
   `favicon-96x96.png`, `apple-touch-icon.png`, `web-app-manifest-192/512.png`
   (RealFaviconGenerator or equivalent), and `apps/site/app/favicon.ico`
   (Next convention file — check which wins; both currently exist).
2. `apps/site/public/site.webmanifest` icon entries if they reference sizes
   that change.
3. Header/404 render `/favicon.svg` directly — no code change expected beyond
   the asset swap; verify at 22px and 56px.
4. GitHub: repo avatar/social preview (maintainer action in GitHub settings —
   cannot be set via git).
5. OG/social image (currently absent, audit F-05) should be generated from
   the approved mark + wordmark, not the current favicon.
6. Retire old variants from active distribution; keep source files in Figma
   with the approved variant documented (this review + a line in
   `docs/backlogs/`).

## Suggested NHCP inquiry (draft, only if C or any heraldic residue is chosen)

> Subject: Guidance request — software project logo bearing abstract
> blue-over-red bars beside a white vertical stripe
>
> [Project] is an independent, non-government design-system project. Its
> proposed mark [attach] abstracts national colors into geometric bars; it
> reproduces no triangle, sun, or stars. We request guidance from the
> Heraldry and Display Section on whether such a mark, used solely as a
> software-project identifier (favicon/app icon), is consistent with RA 8491
> and its IRR, or whether [IPOPHL clearance] should also be sought.
> We do not claim government affiliation or endorsement.

No part of this review constitutes legal advice or clearance.
