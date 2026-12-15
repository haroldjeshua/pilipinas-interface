"use client";

import { useState } from "react";
import { LabChip, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

const PATTERNS = [
  {
    name: "Flow",
    rule: "Reading uses the document. No component needed.",
    use: "Prose, articles, long-form guidance",
    demo: "flow",
  },
  {
    name: "Flex",
    rule: "One dimension. Rows wrap before they scroll.",
    use: "Toolbars, button clusters, meta rows",
    demo: "flex",
  },
  {
    name: "Grid",
    rule: "Two dimensions. Columns share a baseline.",
    use: "Record tiles, dashboards, galleries",
    demo: "grid",
  },
  {
    name: "Overflow",
    rule: "Scroll only when the content genuinely exceeds the region.",
    use: "Wide ledgers and nested panels",
    demo: "overflow",
  },
] as const;

function Demo({ kind, guides }: { kind: string; guides: boolean }) {
  const guide = guides ? "outline-dashed outline-1 outline-neutral-400 dark:outline-neutral-600" : "";
  if (kind === "flow") {
    return (
      <div className={cn("space-y-1.5", guide)}>
        <span className="block h-2 w-1/2 rounded-sm bg-neutral-300 dark:bg-neutral-600" />
        {["w-full", "w-11/12", "w-4/5", "w-2/3"].map((w, i) => (
          <span key={i} className={cn("block h-1.5 rounded-sm bg-neutral-200 dark:bg-neutral-700", w)} />
        ))}
      </div>
    );
  }
  if (kind === "flex") {
    return (
      <div className={cn("flex flex-wrap items-center gap-2", guide)}>
        {["w-12", "w-10", "w-14", "w-8"].map((w, i) => (
          <span key={i} className={cn("h-6 rounded-sm bg-neutral-200 dark:bg-neutral-700", w)} />
        ))}
      </div>
    );
  }
  if (kind === "grid") {
    return (
      <div className={cn("grid grid-cols-3 gap-1.5", guide)}>
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="h-6 rounded-sm bg-neutral-200 dark:bg-neutral-700" />
        ))}
      </div>
    );
  }
  return (
    <div className={cn("relative overflow-hidden rounded-md", guide)}>
      <div className="flex w-[150%] gap-1.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="h-6 w-10 shrink-0 rounded-sm bg-neutral-200 dark:bg-neutral-700" />
        ))}
      </div>
      <span className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent dark:from-neutral-900" />
    </div>
  );
}

/** Structure reveals the box model behind each primitive. Nothing here is a
 *  registry item: these are the bare platform patterns components build on. */
export function LayoutPatterns() {
  const [guides, setGuides] = useState(false);
  const icons = useIcons();
  const ToggleIcon = guides ? icons["eye-off"] : icons.eye;
  return (
    <LabFrame>
      <LabToolbar>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          Pick the smallest primitive that holds the content
        </span>
        <LabChip selected={guides} onClick={() => setGuides((value) => !value)}>
          <span aria-hidden className="inline-flex">
            <ToggleIcon size={14} />
          </span>
          {guides ? "Hide structure" : "Show structure"}
        </LabChip>
      </LabToolbar>
      <div className="grid gap-2.5 p-4 sm:p-5 sm:grid-cols-2">
        {PATTERNS.map((pattern) => (
          <div
            key={pattern.name}
            className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"
          >
            <div className="flex items-baseline justify-between gap-2">
              <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
                {pattern.name}
              </p>
              <p className="m-0 font-mono text-[10px] text-neutral-400">{pattern.use}</p>
            </div>
            <p className="m-0 mt-1 text-[11px] leading-4 text-neutral-500">{pattern.rule}</p>
            <div className="mt-4 min-h-12">
              <Demo kind={pattern.demo} guides={guides} />
            </div>
          </div>
        ))}
      </div>
      <LabReadout>
        <span>flow → flex → grid → scroll, in that order</span>
        <span>guides: {guides ? "on" : "off"}</span>
      </LabReadout>
    </LabFrame>
  );
}
