"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";

const FILTERS = ["Recent", "Issuances", "Notices"] as const;
type Filter = (typeof FILTERS)[number];

const ROWS: { n: string; label: string; meta: string; status: string; kind: Exclude<Filter, "Recent"> }[] = [
  { n: "01", label: "Memorandum Circular No. 141", meta: "Signed 23 Nov 2026", status: "Issued", kind: "Issuances" },
  { n: "02", label: "Bid bulletin", meta: "Procurement notice", status: "Notice", kind: "Notices" },
  { n: "03", label: "2026 holidays", meta: "Reference", status: "Reference", kind: "Notices" },
];

/** System-local register: the filter is a real control, not a painted state. */
export function OotPRegister() {
  const [filter, setFilter] = useState<Filter>("Recent");
  const rows = filter === "Recent" ? ROWS : ROWS.filter((row) => row.kind === filter);

  return (
    <>
      <div data-op-filters role="group" aria-label="Prototype filters">
        {FILTERS.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <div data-op-register aria-live="polite" aria-label={`${filter} sample rows`}>
        {rows.map((row) => (
          <div key={row.n}>
            <div>
              <p data-op-numeral>{row.n}</p>
              <p className="mt-1 text-body text-foreground">{row.label}</p>
              <p data-op-mono className="text-caption text-muted-foreground">{row.meta}</p>
            </div>
            <Badge size="compact" color="gray" variant="dot">{row.status}</Badge>
          </div>
        ))}
      </div>
    </>
  );
}
