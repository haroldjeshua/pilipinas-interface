"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/lib/preferences-context";
import { cn } from "@/lib/utils";

const DENSITIES = ["compact", "default", "spacious"] as const;
const MEASURES = [
  { value: "field", label: "Field", width: "20ch" },
  { value: "prose", label: "Prose", width: "68ch" },
  { value: "full", label: "Full", width: "100%" },
] as const;

/** Two live controls: density writes the real site-wide token, measure shows
 *  why prose is bounded instead of filling every container. */
export function LayoutLab() {
  const { preferences, setPreference } = usePreferences();
  const [measure, setMeasure] = useState<(typeof MEASURES)[number]["value"]>("prose");
  const width = MEASURES.find((item) => item.value === measure)?.width ?? "68ch";

  return (
    <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 p-4 dark:border-neutral-800">
        <fieldset className="flex items-center gap-2">
          <legend className="sr-only">Density</legend>
          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">Density</span>
          {DENSITIES.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={preferences.density === value}
              onClick={() => setPreference("density", value)}
              className={cn(
                "h-8 rounded-md border px-2.5 text-[11px] font-medium capitalize transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
                preferences.density === value
                  ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                  : "border-neutral-200 text-neutral-600 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400"
              )}
            >
              {value}
            </button>
          ))}
        </fieldset>
        <fieldset className="flex items-center gap-2">
          <legend className="sr-only">Measure</legend>
          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">Measure</span>
          {MEASURES.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={measure === item.value}
              onClick={() => setMeasure(item.value)}
              className={cn(
                "h-8 rounded-md border px-2.5 text-[11px] font-medium transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
                measure === item.value
                  ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                  : "border-neutral-200 text-neutral-600 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400"
              )}
            >
              {item.label}
            </button>
          ))}
        </fieldset>
      </div>

      <div className="p-5">
        <div className="space-y-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[13px] font-medium text-neutral-900 dark:text-neutral-100">Application received</span>
            <Badge color="emerald" variant="dot">Verified</Badge>
          </div>
          <p className="m-0 text-[13px] leading-6 text-neutral-600 dark:text-neutral-400" style={{ maxWidth: width }}>
            Reference 2026-0271-8891. We are checking the documents you uploaded. This usually
            takes a few days; you can close this page and return with the same reference.
          </p>
          <div className="flex flex-wrap gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
            <Button size="compact">View reference</Button>
            <Button size="compact" variant="tertiary">Save for later</Button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-2 border-t border-neutral-200 px-4 py-3 font-mono text-[10px] text-neutral-400 dark:border-neutral-800">
        <span>--spacing: 0.25rem × {preferences.density}</span>
        <span>prose measure: {width}</span>
      </div>
    </div>
  );
}
