import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// DocumentMeta is the identity block of a document: type, number, series,
// signed date, issuing office, source. Fields are data, so the same block
// renders on a register row, a detail rail or a print footer without
// retyping. Values use tabular figures so numbers and dates line up.
// ---------------------------------------------------------------------------

export type DocumentMetaField = readonly [label: string, value: ReactNode];

export interface DocumentMetaProps extends HTMLAttributes<HTMLDListElement> {
  /** Label/value rows, in the order they should read. */
  fields: readonly DocumentMetaField[];
  /** Optional caption above the rows, e.g. "Provenance". */
  title?: string;
  /** Render values in the mono face with tabular figures. */
  mono?: boolean;
}

export const DocumentMeta = forwardRef<HTMLDListElement, DocumentMetaProps>(
  ({ fields, title, mono, className, ...props }, ref) => (
    <div data-slot="document-meta" className={cn("flex flex-col gap-3", className)}>
      {title ? (
        <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
          {title}
        </p>
      ) : null}
      <dl ref={ref} className="m-0 flex flex-col" {...props}>
        {fields.map(([label, value]) => (
          <div
            key={label}
            className="flex items-baseline justify-between gap-4 border-b border-border py-2 last:border-b-0"
          >
            <dt className="text-caption text-muted-foreground">{label}</dt>
            <dd
              className={cn(
                "m-0 text-right text-body text-foreground",
                mono && "font-mono tabular-nums",
              )}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  ),
);
DocumentMeta.displayName = "DocumentMeta";
