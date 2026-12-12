# Editorial type set: Timeless fonts

Status: implemented; Editorial is now the site default, and Interface,
Geist and Document are selectable site-wide in Interface preferences
(see Roles).

## Change

The Typography Foundation gained a fourth type set, Editorial. Assets are
the original font files, unrenamed, in `apps/site/assets/fonts/timeless/`
with the bundled `LICENSE.pdf` and `README.txt` beside them, and
`apps/site/assets/fonts/helix-mono/` with its `OFL.txt`.

Verified against the font files (1.094) and timeless.co ("Timeless
Grotesk, Sans, Serif and Text — four variable typefaces"):

- `TimelessSansVF.woff2` — family "Timeless Sans"; axes `wght` 300–800,
  `ital` 0–100, `STYL` 0 (Grotesk, the display sans) / 100 (Sans, the text
  sans). There is no "Timeless Text Sans"; the text face is **Timeless
  Sans**. The VF is declared as a single normal face: re-declaring it as
  an italic face made Chromium match it for italic text without engaging
  the `ital` axis (upright roman); with one face, `font-style: italic`
  slants correctly.
- `TimelessSerifVF.woff2` — family "Timeless Serif"; axes `wght` 200–700,
  `STYL` 0 (Serif, the display serif) / 100 (Text, the text serif).
- `TimelessSerifItalicVF.woff2` — italic VF, `wght` 300–700.
- Timeless Sans static cuts (Sans style as separate files, weights
  300/400/500/600/700/800 × roman/italic) are the site-default sans: many
  components set `font-variation-settings` for weight only, which would
  reset a variable font's `STYL` axis to Grotesk, so statics avoid any
  axis pinning.
- Helix Mono (Editorial mono, replacing JetBrains Mono there) — static
  cuts derived from JetBrains Mono under SIL OFL 1.1 (see its `OFL.txt`);
  Regular/Medium/Bold + italics are shipped.
- Inter Display (Interface display) — static cuts from Inter 4.1 `web/`
  (Regular–Bold + italics) under SIL OFL 1.1 (`LICENSE.txt` beside them);
  full coverage including ₱.

Coverage (cmap): Timeless ~416–420 codepoints; Helix Mono 1363. Latin,
Latin Extended-A, accented vowels (á é í ó ú, ñ, ü), curly quotes, en/em
dash, ellipsis, ¢ € £ are present. The Philippine peso sign ₱ (U+20B1) is
**not** present in any Timeless face or in Helix Mono. Interface text
falls back to another face for ₱; revisit if a future release adds it.

## Roles

Sets now present Display, Sans, Serif and Mono. Where one serif serves
both display and reading sizes (Geist, Document) the role is labelled
"Display / Serif" on a single card. Interface has a distinct display cut
(Inter Display) beside Newsreader as its serif. Editorial has distinct
cuts, so it lists five: Display (Timeless Serif), Display (Timeless
Grotesk), Sans (Timeless Sans), Serif (Timeless Serif Text) and Mono
(Helix Mono) — the two Display cards are the selectable display options.
The Hierarchy table documents the hero display step (`font-display` at
40px → 52px, the homepage `h1`) separately from the token ladder, then
Heading 1–3 mapped to `h1`–`h3`, Body, Caption and Code.

The type-set preference (`typeSet` in `lib/preferences.ts`, applied as
`data-type-set` on `<html>`) remaps the `--font-sans/display/serif/mono`
tokens site-wide: Interface = Inter Display / Inter / Newsreader /
JetBrains Mono; Geist = Geist Serif (display and serif) / Geist /
Geist Mono; Editorial (default) = Timeless Serif (display) / Timeless
Sans / Timeless Serif Text / Helix Mono; Document = Redaction (display
and serif) / Allo / Paper Mono. Non-default sets' fonts are defined in
the root layout with `preload: false` so they download only when
selected; the Document trio's definitions live in typography `fonts.ts`
(preload off) and are imported by the layout.

## Site-wide font inventory

Site-wide (root layout, `--font-sans` / `--font-display` / `--font-mono`;
non-default sets `preload: false`):

- Editorial (default, preloaded): Timeless Sans statics →
  `--font-timeless-sans`, Timeless Sans VF → `--font-timeless-sans-vf`,
  Timeless Serif VF + Italic VF → `--font-timeless-serif`, Helix Mono
  statics → `--font-helix-mono`
- Interface: Inter Display statics → `--font-inter-display`, Inter VF →
  `--font-inter`, Newsreader (Google) → `--font-newsreader`, JetBrains
  Mono (Google) → `--font-jetbrains-mono`
- Geist: Geist VF → `--font-geist`, Geist Serif VF → `--font-geist-serif`,
  Geist Mono VF → `--font-geist-mono`
- Document: Allo VF → `--font-allo`, Redaction → `--font-redaction`,
  Paper Mono VF → `--font-paper-mono` (definitions in typography
  `fonts.ts`, imported by the layout; Redaction and Paper Mono are also
  used by the systems pages)

No specimen-only fonts remain on the typography page; its wrapper now
only re-applies the Document trio variables.

Before the type-set preference the site-wide set was Timeless (Editorial
default) plus Geist Mono; before Editorial became the default it was
Inter, Geist Serif, Geist Mono and Newsreader.

## Licensing and distribution

The Timeless files shipped with license **v1.2** (Sep 2026), which permits
embedding only as part of a work and bars putting fonts in a public
repository. The current license on timeless.co is **v1.3** (Oct 2026),
which expressly permits distributing the fonts as part of a work —
including in a public code repository, template, or npm package —
provided a copy of the contract accompanies the files, and bars only
standalone redistribution. Section 8.4 of v1.2 lets a licensee follow a
later version instead. This implementation follows v1.3 on that basis,
keeps the bundled v1.2 `LICENSE.pdf` beside the assets, and the specimen
carries the required note plus links. Helix Mono ships under SIL OFL 1.1
with its license beside it.

Implications:

- This site is a work using the fonts; no standalone font downloads are
  offered anywhere.
- Nothing here adds Timeless or Helix to the registry or a starter
  template. If a future registry item or template ships these files, it
  must ship as part of that larger work with the license copy included,
  must not rename or modify the files (the shipped WOFF2s are the
  publishers' own embedding conversions), and must keep the faces
  optional for consumers.
- Do not create a package whose purpose is redistributing the fonts.
- If Timeless withdraws or narrows v1.3 terms, the assets and this note
  need revisiting before any wider distribution.

## Follow-ups

- Confirm with Timeless if v1.3 supersedes the bundled v1.2 for this
  distribution, or swap the bundled PDF for a v1.3 copy if one is published.
- ₱ (U+20B1) is missing from Timeless and Helix Mono; recheck on any
  future font update.
- The Editorial display token is Timeless Serif (restored after a brief
  Grotesk interval); Timeless Grotesk remains the specimen display-sans
  option in the switcher and lab.
