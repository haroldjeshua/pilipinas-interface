# Limitations

Phase 01 first pass · 2026-12-23. Honest record of what this evidence set does
not cover.

## Capture limitations

- **Full-page capture of the Bid Bulletin listing failed** ("Unable to encode
  screenshot"). The page is 34,046 px tall. Only the viewport PNG
  (`D-PROC-01-fold.png`) is stored. The same may happen for other very tall
  listings; they were not all attempted.
- Screenshots are saved at CSS resolution except the mobile full page (DPR 2).
  Desktop captures are 1425 px wide inside a 1440 px viewport because of the
  scrollbar; tablet captures are 753 px inside 768.
- The browse tool writes to the session temp root, not the repository. Files
  were copied into `research/original-website/screenshots/` unmodified after
  capture; the copy is byte-identical.
- **2026-12-27:** the captures were relocated to the maintainer's local
  research archive (outside this repository) and purged from git history
  before any public release. They are evidence held privately, not
  redistributed. `manifest.csv` keeps the filenames for reference.
- Images and PDFs from the site were not downloaded; only their links are
  recorded.
- The carousel is a rotating element; a capture shows one slide at one moment.

## Coverage limitations

- Representative pages only. Most procurement post details, 16 procurement
  category listings, home page 2+, search results, and most FOI documents are
  linked-but-unchecked (`routes.csv`).
- No search interaction, no form submission, no mobile menu-open capture.
  The only interaction captured is the About OP hover menu (I-NAV-01).
- No downloads (PDF, JPEG, DOC) were opened or OCRed.
- The Official Gazette is a separate design system. It was captured for its
  document vocabulary, not as part of the OP Proper layout.

## Environment limitations

- One browser only (Brave on this machine). Firefox/Safari are untested.
- No screen-reader, keyboard walkthrough, text-resize, zoom, forced-colors or
  performance measurement was performed. No WCAG claim is made.
- The live clock and procurement posts change over time; captures are dated.
- iframe count varied between reads (1 vs 2), consistent with lazy loading;
  counts should be treated as approximate.
- The OP site blocks non-browser clients (Cloudflare, recorded in
  `SITE-MAP.md`); everything here came from a real browser session.

## Interpretation limits

- Template classification in `page-inventory.md` is an interpretation from the
  captures, to be verified in Phase 02.
- CMS identification is inferred from URL structure, not from a generator meta.
- "No publication date observed" is not proof that none exists.
