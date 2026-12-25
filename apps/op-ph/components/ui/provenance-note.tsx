import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// ProvenanceNote labels content that is not the record itself: a summary of
// an official document, an illustration standing in for official prose, or a
// sample record. The wording is fixed per kind so every surface makes the
// same promise, and the source rides beside the label instead of in a
// footnote nobody reads.
// ---------------------------------------------------------------------------

export type ProvenanceKind = "summary" | "illustration" | "sample" | "source";

const PROVENANCE_LABELS: Record<ProvenanceKind, string> = {
  summary: "Summary, not official text.",
  illustration: "Illustration, not official text.",
  sample: "Sample record.",
  source: "Source:",
};

export interface ProvenanceNoteProps extends HTMLAttributes<HTMLParagraphElement> {
  /** What the nearby content is. Drives the fixed label sentence. */
  kind?: ProvenanceKind;
  /** Name of the authoritative source, rendered after the label. */
  sourceLabel?: string;
  /** Destination for the source name. The name becomes the link text. */
  sourceHref?: string;
}

export function ProvenanceNote({
  kind = "summary",
  sourceLabel,
  sourceHref,
  className,
  children,
  ...props
}: ProvenanceNoteProps) {
  return (
    <p
      data-slot="provenance-note"
      className={cn("text-caption text-muted-foreground", className)}
      {...props}
    >
      <span>{PROVENANCE_LABELS[kind]}</span>{" "}
      {children}
      {sourceLabel ? (
        <>
          {" "}Source:{" "}
          {sourceHref ? (
            <a
              href={sourceHref}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              {sourceLabel}
            </a>
          ) : (
            <span>{sourceLabel}</span>
          )}
        </>
      ) : null}
    </p>
  );
}
