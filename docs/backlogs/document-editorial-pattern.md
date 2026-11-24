# Document and editorial pattern: brief

Status: **Recommended / backlog.** The initiative is not committed scope. This brief adds no components, registry items or dependencies.

## Source

Grounded in the vault master inventory, sections 5 (Content and publication; component research topics) and 11 (Editorial, news and official-document research), and the reconciliation note in section 0B. This brief records scope and constraints; it does not authorize implementation.

## Why this, why now

The catalog already has the parts a document experience needs: Card, Table, Badge, Banner, Breadcrumb, Typography and long-form content roles. What is missing is a recurring composition for presenting sourced public documents and reading them well. The first real use case is Office of the President memoranda and memorandum circulars, sourced from the Official Gazette or the issuing office's own publication. Any specimen must link to the original publication; canonical URLs are verified before they are used.

## Scope

- Document cards and featured documents.
- Previews and excerpts, with an explicit boundary between summary and official text.
- Document metadata: type, number, series or year, issuing authority, dates, title.
- Reader and viewer layouts, including section navigation.
- Editorial typography and long-form reading.
- Document collections and archives.
- Related documents and references.
- Search and filtering, only where a real collection needs it.

## Document anatomy

From the research already recorded in section 11: document type, number and series or year; issuing authority; date issued and, where applicable, date published; title; a summary clearly separated from the authoritative body; table of contents; authoritative body; section navigation; related documents; original download; citation or permalink; source and verification metadata.

Navigation possibilities already identified: table of contents, anchors, a scroll-aware section indicator, previous and next section, overview, related documents, copy section link, and search within a document. None of these is required in a first slice; each needs a real reading task to justify it.

## Direction, not decisions

Editorial emphasis through a timeless serif, paired with an interface sans for chrome. No font is chosen here. Legibility, measure, hierarchy and contrast come before typeface selection, and the choice stays open until it can be tested against real documents.

## Source discipline

- Link to the original publication. Do not invent a document, number, date, issuing office or authority.
- Plain-language summaries are clearly labeled and kept separate from official text. Never silently rewrite legal or official content.
- Distinguish a proposal or specimen from an official document in the copy itself.
- When metadata is incomplete, show it as unknown rather than filling a plausible value.
- Multilingual content appears where the source uses it; do not translate official text in place.
- Verify canonical URLs, scope and availability before publishing a link.

## Content challenges in scope

Long titles, dense text, incomplete metadata, multilingual content, source attribution, citation and reference presentation, responsive reading, and hierarchy. These are the challenges observed in the existing research. No speculative foundation requirement is added here.

## Explicitly out of scope

- Building components or registry items.
- Choosing fonts or adding a font dependency.
- Fabricating documents, metadata or offices for a demo.
- Treating a specimen as a legal or official record.
- Adding a carousel or a generic article template without a real use case.
- Expanding the Foundation docs to cover content-specific rules that belong in this pattern.

## Definition of done for this brief

This file is the deliverable. The Office of the President use case appears first as a public-document scene in the Pilipinas scene foundation, then becomes a pattern page once a real, linkable document set and a route under `/patterns` are confirmed. Implementation starts only when both exist and the one-sentence admission rule in `CONTRIBUTING.md` can be answered plainly.

## Open decisions

1. Which real, linkable document set anchors the first specimen?
2. Does this become one pattern or a family alongside the article and news pattern?
3. Is search and filtering part of the first slice, or deferred until a collection exists?
4. Which route under `/patterns` owns it?
