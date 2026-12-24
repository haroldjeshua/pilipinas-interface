"use client";

import { ProvenanceNote } from "@/components/ui/provenance-note";

/** Opening canvas: a summary label with its source attached. */
export function ProvenanceNoteDemo() {
  return (
    <div className="flex max-w-md flex-col gap-2">
      <p className="text-body text-foreground">
        The circular asks agencies to apply RA 12009 to common-use supplies.
      </p>
      <ProvenanceNote
        kind="summary"
        sourceLabel="Official Gazette entry"
        sourceHref="https://www.officialgazette.gov.ph/"
      />
    </div>
  );
}

export function ProvenanceKindsDemo() {
  return (
    <div className="flex max-w-md flex-col gap-4">
      <ProvenanceNote kind="summary" sourceLabel="Official Gazette" />
      <ProvenanceNote kind="illustration" sourceLabel="op-proper.gov.ph" />
      <ProvenanceNote kind="sample" />
      <ProvenanceNote kind="source" sourceLabel="Official Gazette" />
    </div>
  );
}
