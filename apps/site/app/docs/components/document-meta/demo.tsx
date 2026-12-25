"use client";

import { DocumentMeta } from "@/components/ui/document-meta";

/** Opening canvas: a circular identity block in body text. */
export function DocumentMetaDemo() {
  return (
    <div className="w-full max-w-sm">
      <DocumentMeta
        title="Provenance"
        fields={[
          ["Type", "Memorandum Circular"],
          ["Number", "141"],
          ["Series", "2026"],
          ["Signed", "23 November 2026"],
          ["Office", "Office of the President"],
          ["Source", "Official Gazette"],
        ]}
      />
    </div>
  );
}

export function DocumentMetaMonoDemo() {
  return (
    <div className="w-full max-w-sm">
      <DocumentMeta
        mono
        fields={[
          ["Reference", "DEMO-2026-0847"],
          ["Issued", "9 December 2026"],
          ["Expires", "31 December 2026"],
        ]}
      />
    </div>
  );
}
