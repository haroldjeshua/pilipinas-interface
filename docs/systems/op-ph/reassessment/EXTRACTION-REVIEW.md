# Extraction review (Phase 07)

2026-12-24 · which OP PH elements earned promotion into shared PH-INT,
and which stay System-specific.

Evidence: the rebuilt `apps/op-ph` (13 routes), Phase 03 inventory,
Phase 04 templates. Verdicts use the promotion rule from
`PATTERN-INVENTORY.md`: promote only when purpose, API, behaviour and reuse
potential are understood, with a second use or a clearly generic job.

## Summary

| Candidate | Evidence in OP PH today | Verdict | Next step |
|---|---|---|---|
| Provenance note | 6+ labelled summaries across home, register, search, document | **Promote** (small component) | Done 2026-12-24: shipped upstream, installed in OP PH, used on MC 141 and the mandate article |
| Document metadata block | Full `dl` on MC 141, mini forms on home card and tiles | **Promote** (component) | Done 2026-12-24: shipped upstream, installed in OP PH as the MC 141 provenance rail |
| Archive filter bar | Register filters and search results each implement pressed buttons plus a live count | **Promote as pattern** | Pattern doc with copyable example, no new component |
| Base layer (F10) | OP app had to carry `::selection` and `:focus-visible` itself | **Promote as registry item** | Done 2026-12-24: `@pilipinas/base-css` shipped and smoke-verified |
| Notice entry | Three divergent shapes (home records, announcement rows, procurement rows) | **Consolidate in OP first** | One OP-local component, promote after a second System |
| Archive tile | One register, three tiles | **System-specific for now** | Revisit when the Gazette System activates |
| PressLink | Four call sites, all OP motion policy | **Keep app-local** | Revisit with the inverse Button variant |
| MobileMenu | One header | **Keep app-local** | Pattern candidate after a second System |
| Editorial display sizes | Local classes in OP globals | **Foundation extension, deferred** | Extend the ladder upstream (gap F1) |

## 1. Provenance note — promote

**One-sentence justification:** A Filipino builder shipping summaries of
official documents needs a standard way to label them, so a summary is never
mistaken for the record itself.

**Evidence:** the label appears on the home record rows, the mandate article,
the document summary block, the register footer and search results. Wording
varies today ("Summary, not official text", "Illustration, not official
text", "Sample records only"). A shared component fixes the wording contract.

**Proposed API:**

```tsx
<ProvenanceNote kind="summary" sourceLabel="Official Gazette" sourceHref="..." />
<ProvenanceNote kind="illustration" />
<ProvenanceNote kind="sample" />
```

Rules: text, never colour alone. The source link is part of the note, not a
separate element.

**Cost:** small. One component, one docs page, one demo, catalog, guidance
and contract entries, smoke install.

## 2. Document metadata block — promote

**One-sentence justification:** Every Philippine document page needs the same
identity block (type, number, date, office, source), and builders currently
retype it by hand and drift.

**Evidence:** full form on `/issuances/mc-141` (provenance rail), compressed
forms on the home document card and register tiles.

**Proposed API:**

```tsx
<DocumentMeta
  fields={[
    ["Type", "Memorandum Circular"],
    ["Number", "141"],
    ["Signed", "23 November 2026"],
    ["Office", "Office of the President"],
    ["Source", "Official Gazette"],
  ]}
/>
```

**Rules:** real `dl` semantics. Tabular numerals. No invented fields. The OP
skin stays a System scope, not part of the component.

## 3. Archive filter bar — promote as a pattern

**One-sentence justification:** Archives in Philippine products grow past
browsing fast, and every builder reinvents pressed filters with no announced
result count.

**Evidence:** `OpRegister` (pressed `Button`s, `aria-live` count) and
`SearchExperience` (live count) implement the same contract twice.

**Form:** a pattern page, not a component. It composes the existing `Button`
and documents the contract: real buttons, `aria-pressed`, one `aria-live`
count, an empty state, 12px label floor.

**Why not a component:** `SegmentedControl` already covers single-select
strips. The filter bar differs in role (toggle plus count), so a recipe is
the honest shape.

## 4. Base layer (F10) — promote as a registry item

**One-sentence justification:** A consumer who installs components correctly
still ships the browser's default blue selection and missing global focus
style, because the registry never delivers the base layer.

**Evidence:** `apps/op-ph` had to carry `@layer base` selection and focus
rules itself. The docs site shows the lavender equivalent.

**Proposed shape:** a `base-css` item in `build-registry.mjs`, following the
`css` field precedent (the button item emits keyframes into consumer CSS).
Spike needed: confirm a css-carrying item installs cleanly for both light
and dark consumers, and that the Installation page copy gets updated in the
same change.

**Cost:** medium. Generator change, drift guard, docs, smoke install of the
new item in a fresh project.

## 5. Notice entry — consolidate in OP first

Three shapes exist today and they disagree:

- Home records: meta left, title and excerpt centre, thumbnail right.
- Announcement rows: meta left, title and note centre, no thumbnail.
- Procurement rows: label left, host path right, no excerpt.

That is enough use to build one OP-local component
(`components/notice-entry.tsx`) with variants. It is not enough to freeze a
shared API. Promote upstream only after a second System uses the same shape.

## 6. Archive tile — keep System-specific

One register, three tiles, and the tile encodes OP's document-as-object
metaphor. The sheet, the field and the outside caption are a point of view,
not a generic card. No promotion until the Official Gazette System (the
natural second consumer) is activated.

## 7. PressLink and MobileMenu — keep app-local

Both encode OP decisions (Apple-style press, the spring menu). They are also
the clearest candidates for a second look once an upstream inverse Button
variant exists, because PressLink exists partly to fill that gap.

## 8. Explicitly not promoted

- Editorial display sizes (gap F1). Extend the shared ladder upstream with
  its own justification. Local OP classes stay until then.
- Oxide and the OP palette. System scope only.
- The photographic hero treatment. It depends on a licensed image and an
  institutional subject. It is a composition, not a primitive.
- The shell and footer. App-owned layout.

## Sequencing

1. `base-css` spike (unblocks every consumer, including this app).
2. Provenance note component.
3. Document metadata component.
4. Archive filter bar pattern page.
5. OP-local notice entry consolidation.
6. Revisit tile, PressLink and MobileMenu when a second System activates.

Each upstream item still needs its own pull request with the one-sentence
justification, docs page, demo, catalog and guidance entries, registry
rebuild, smoke install, and the full verification set from `AGENTS.md`.
