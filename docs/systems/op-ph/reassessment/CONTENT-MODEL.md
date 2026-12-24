# Content model

Phase 04 · 2026-12-23 · proposed typed content model for the OP PH prototype.
No backend is implied; v1 stores typed data in the app, like the existing
`apps/op-ph/lib/documents.ts`.

## 1. Principles

1. **Every record has a source** (URL + label) or is explicitly labelled
   illustrative.
2. **Summaries are fields, not prose impersonation.** A `summary` is always
   rendered with a summary label.
3. **Dates are ISO in data, long-form in display.** Never invented.
4. **External records keep their destination.** A link-out record is not a copy.
5. **Sample data is labelled sample** at the record and page level.
6. **No personal data beyond what the institution already publishes.**

## 2. Shared values

```ts
type SourceRef = {
  label: string;        // "Official Gazette", "op-proper.gov.ph"
  url: string;          // absolute
  retrievedAt: string;  // ISO date of our check
};

type Provenance = {
  source: SourceRef;
  isSummary?: boolean;   // rendered with "Summary, not official text."
  isIllustrative?: boolean; // rendered with "Illustrative, not official."
};
```

## 3. Entities

### InstitutionPage

```ts
type InstitutionPage = Provenance & {
  slug: string;
  title: string;
  kicker?: string;
  summary: string;
  body?: string[];          // paragraphs, only when locally authored
  order: number;            // index position
  disposition: "modelled" | "link-out" | "pdf";
  externalUrl?: string;     // for link-out / pdf
};
```

Used by `/institution` (index) and `/institution/[slug]` (article).

### Issuance

```ts
type Issuance = Provenance & {
  slug: string;             // "mc-141"
  type: "Administrative Order" | "Executive Order" | "Proclamation"
      | "Memorandum Circular" | "Memorandum Order" | "Republic Act";
  number: string;           // "141"
  series: string;           // "2026"
  signedDate: string;       // ISO
  office: string;
  title: string;
  summary?: string;         // labelled
  pdfUrl?: string;
  officialUrl: string;      // Gazette entry
  modelled: boolean;        // has a local detail page
};
```

Relationships: `type → list`, `issuance → same type/series`, `issuance → related announcement`.

### Announcement

```ts
type Announcement = Provenance & {
  slug: string;
  kind: "institutional" | "notice" | "statement";
  title: string;
  publishedAt: string;      // only when the source shows one
  dek?: string;
  body?: string[];
  relatedIssuance?: string; // issuance slug
};
```

### ProcurementNotice

```ts
type ProcurementStage = "bid-documents" | "awards" | "changes" | "disposal";

type ProcurementNotice = Provenance & {
  id: string;
  stage: ProcurementStage;
  category: string;         // "Bid Bulletin", "Notice to Proceed", ...
  prNumber?: string;        // only when published
  postedAt?: string;        // only when published
  title?: string;           // only when published
  officialUrl: string;      // the OP category or notice
};
```

### ResourceDocument

```ts
type ResourceGroup = "foi" | "forms" | "transparency" | "charter";

type ResourceDocument = Provenance & {
  id: string;
  group: ResourceGroup;
  title: string;
  format: "PDF" | "JPEG" | "HTML";
  date?: string;
  sizeLabel?: string;       // only when known
  url: string;
  external: boolean;
};
```

### Person (directory)

```ts
type Person = Provenance & {
  name: string;
  position: string;
  office?: string;
  asOf: string;             // the directory's stated date
};
```

### Vacancy

```ts
type Vacancy = Provenance & {
  id: string;
  position: string;
  postedAt?: string;
  pdfUrl: string;
};
```

## 4. Relationships

```
IssuanceType 1 ── n Issuance
Issuance     0 ── n Announcement.relatedIssuance
ProcurementStage 1 ── n ProcurementNotice
ResourceGroup 1 ── n ResourceDocument
InstitutionPage 0 ── n ResourceDocument (charter)
Everything ── searchable index
```

## 5. Page-to-entity map

| Page | Entities |
|---|---|
| `/` | InstitutionPage (3 index entries), latest Issuance, latest Announcement |
| `/institution` | InstitutionPage[] |
| `/institution/[slug]` | InstitutionPage |
| `/announcements` | Announcement[] |
| `/announcements/[slug]` | Announcement (+ related Issuance) |
| `/issuances` | Issuance[] grouped by type |
| `/issuances/[slug]` | Issuance |
| `/procurement` | ProcurementNotice[] grouped by stage |
| `/resources` | ResourceDocument[] grouped |
| `/careers` | Vacancy[] |
| `/search` | all entities |

## 6. Validation rules (type-level or runtime)

- `officialUrl` must be absolute and on an allowed host (`op-proper.gov.ph`,
  `officialgazette.gov.ph`, `foi.gov.ph`, `pco.gov.ph`).
- If `isSummary`, the UI must render the summary label; a test should enforce it.
- `signedDate` / `publishedAt` cannot be in the future relative to the capture date.
- A `modelled` issuance must have a local route; a non-modelled one must not.
- `format` must match the URL extension when one is present.
- No field may be filled with placeholder text presented as real (e.g. "TBD" is allowed only with `isIllustrative`).

## 7. Storage and boundaries for v1

- TypeScript modules in `apps/op-ph/lib/`, one file per entity group.
- Read-only, server components by default; filtering/search are client islands.
- No database, CMS, API or scrapers.
- The Gazette remains the authority; local records are an index with provenance.
- Directory data: either a small verified excerpt or link-out; decided in Phase 04 approval.

## 8. What is explicitly not modelled

- The full Gazette archive, full procurement history, or live notice stream.
- Any personal contact data not already published.
- FOI request submission or personal case data.
- Official seals, wordmarks or campaign identity as reusable assets.
- Any content whose only source is our inference.
