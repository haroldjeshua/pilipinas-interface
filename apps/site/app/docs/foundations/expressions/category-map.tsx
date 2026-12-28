"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  {
    key: "national",
    name: "National",
    count: "1 study",
    status: "Reference",
    tone: "var(--ph-cobalt-600)",
    scope: "Flag-derived reference steps held in both appearances.",
    is: "A shared language anyone can quote.",
    isNot: "An official government palette.",
  },
  {
    key: "cultural",
    name: "Cultural",
    count: "11 studies",
    status: "Draft",
    tone: "oklch(0.55 0.10 220)",
    scope: "Monsoon, sea, flora and land palettes explored as directions.",
    is: "A starting point for a place-led voice.",
    isNot: "Installable tokens or a regional identity.",
  },
  {
    key: "sector",
    name: "Sector",
    count: "9 overlays",
    status: "Planned",
    tone: "oklch(0.600 0.104 185)",
    scope: "Brand, status and focus re-filed for one domain.",
    is: "A scope a system can declare.",
    isNot: "A change to surfaces, type or motion.",
  },
  {
    key: "system",
    name: "Systems",
    count: "6 proposed",
    status: "Proposal",
    tone: "oklch(0.666 0.157 58)",
    scope: "Tokens, tone, rules and scenes for one doorway.",
    is: "Where an expression becomes usable.",
    isNot: "A fork of the component library.",
  },
] as const;

/** A taxonomy, not a menu: the point is what each category may and may not
 *  change, and how far each exploration has travelled. */
export function CategoryMap() {
  const [active, setActive] = useState(0);
  const current = CATEGORIES[active];

  return (
    <LabFrame>
      <LabToolbar>
        <span className="min-w-0 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          Four kinds of expression. Pick one to read its boundary
        </span>
        <span className="shrink-0 font-mono text-[11px] text-neutral-400">{current.count}</span>
      </LabToolbar>
      <div className="grid gap-2 p-4 sm:p-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((item, index) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={cn(
              "flex flex-col gap-3 rounded-xl border p-3 text-left transition-[background-color,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
              active === index
                ? "border-neutral-900 bg-neutral-50 dark:border-neutral-100 dark:bg-neutral-900/40"
                : "border-neutral-200 hover:bg-[var(--hover)] dark:border-neutral-800"
            )}
          >
            <span className="flex h-1.5 w-full overflow-hidden rounded-full">
              <span className="flex-1" style={{ background: item.tone }} />
              <span className="flex-1 bg-neutral-200 dark:bg-neutral-700" />
              <span className="flex-1 bg-neutral-100 dark:bg-neutral-800" />
            </span>
            <span className="flex items-baseline justify-between gap-2">
              <span className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{item.name}</span>
              <span className="font-mono text-[10px] text-neutral-400">{item.count}</span>
            </span>
            <span className="text-[11px] leading-4 text-neutral-500">{item.scope}</span>
            <Badge color="gray" variant="dot" className="self-start">{item.status}</Badge>
          </button>
        ))}
      </div>
      <div className="grid gap-2 border-t border-neutral-200 px-4 py-4 sm:grid-cols-2 dark:border-neutral-800">
        <div>
          <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--success)]">It is</p>
          <p className="m-0 mt-1 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">{current.is}</p>
        </div>
        <div>
          <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--destructive)]">It is not</p>
          <p className="m-0 mt-1 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">{current.isNot}</p>
        </div>
      </div>
      <LabReadout>
        <span>category: {current.key}</span>
        <span>all four: reference or proposal</span>
      </LabReadout>
    </LabFrame>
  );
}
