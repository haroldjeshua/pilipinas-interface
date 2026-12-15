"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LabChip, LabField, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { usePreferences } from "@/lib/preferences-context";
import { TEXT_SIZES, type TextSize } from "@/lib/preferences";
import { cn } from "@/lib/utils";

const DENSITIES = [
  { value: "compact", label: "Compact" },
  { value: "default", label: "Default" },
  { value: "spacious", label: "Spacious" },
] as const;
const MEASURES = [
  { value: "field", label: "Field", width: "20ch" },
  { value: "prose", label: "Prose", width: "68ch" },
  { value: "full", label: "Full", width: "100%" },
] as const;

const MEASURE_CHIP: Record<(typeof MEASURES)[number]["value"], string> = {
  field: "Field · 20ch",
  prose: "Prose · 68ch",
  full: "Full · 100%",
};

const SIZES: readonly {
  label: string;
  px: number;
  size: "compact" | "default";
  note: string;
  className?: string;
}[] = [
  { label: "Compact", px: 28, size: "compact", note: "Dense panels, never touch-first" },
  { label: "Default", px: 36, size: "default", note: "The everyday control" },
  { label: "Touch", px: 44, size: "default", note: "iOS hit-area guidance", className: "h-11" },
];

/** Density and text size write the real site-wide preferences; measure and
 *  the size ladder are local to the specimen. The point is that the same base
 *  drives rhythm, controls and the reading column. */
export function LayoutLab() {
  const { preferences, setPreference } = usePreferences();
  const [measure, setMeasure] = useState<(typeof MEASURES)[number]["value"]>("prose");
  const width = MEASURES.find((item) => item.value === measure)?.width ?? "68ch";

  return (
    <LabFrame>
      <LabToolbar>
        <LabField label="Density">
          {DENSITIES.map((item) => (
            <LabChip
              key={item.value}
              selected={preferences.density === item.value}
              onClick={() => setPreference("density", item.value)}
            >
              {item.label}
            </LabChip>
          ))}
        </LabField>
        <LabField label="Text size">
          {TEXT_SIZES.map((value) => (
            <LabChip
              key={value}
              selected={preferences.textSize === value}
              onClick={() => setPreference("textSize", value as TextSize)}
            >
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </LabChip>
          ))}
        </LabField>
        <LabField label="Measure">
          {MEASURES.map((item) => (
            <LabChip
              key={item.value}
              selected={measure === item.value}
              onClick={() => setMeasure(item.value)}
            >
              {MEASURE_CHIP[item.value]}
            </LabChip>
          ))}
        </LabField>
      </LabToolbar>

      <div className="p-4 sm:p-5">
        <div className="space-y-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[13px] font-medium text-neutral-900 dark:text-neutral-100">
              Application received
            </span>
            <Badge color="emerald" variant="dot">Verified</Badge>
          </div>
          {measure === "field" ? (
            <div className="flex flex-col gap-1.5" style={{ maxWidth: width }}>
              <span className="text-[11px] font-medium text-neutral-700 dark:text-neutral-300">
                Reference number
              </span>
              <Input aria-label="Reference number" defaultValue="2026-0271-8891" />
              <p className="m-0 text-[11px] leading-4 text-neutral-500">
                Found on your receipt. Enter it exactly as printed.
              </p>
            </div>
          ) : (
            <p
              className="m-0 text-[13px] leading-6 text-neutral-600 dark:text-neutral-400"
              style={{ maxWidth: width }}
            >
              Reference 2026-0271-8891. We are checking the documents you uploaded. This usually
              takes a few days; you can close this page and return with the same reference.
            </p>
          )}
          <div className="flex flex-wrap gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
            <Button size="compact">View reference</Button>
            <Button size="compact" variant="tertiary">Save for later</Button>
          </div>
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-3">
          {SIZES.map((row) => (
            <div
              key={row.label}
              className="rounded-xl border border-neutral-200 p-3 dark:border-neutral-800"
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="m-0 text-[12px] font-semibold text-neutral-900 dark:text-neutral-100">
                  {row.label}
                </p>
                <p className="m-0 font-mono text-[10px] text-neutral-400">{row.px}px</p>
              </div>
              <div className="mt-3 flex h-12 items-center">
                <Button size={row.size} className={cn("pointer-events-none", row.className)}>
                  Submit
                </Button>
              </div>
              <p className="m-0 mt-2 text-[10px] leading-4 text-neutral-500">{row.note}</p>
            </div>
          ))}
        </div>
      </div>

      <LabReadout>
        <span>--spacing: 0.25rem × {preferences.density} × {preferences.textSize}</span>
        <span>control: {preferences.density === "compact" ? 28 : 36}px</span>
        <span>
          measure: {MEASURES.find((item) => item.value === measure)?.label} · {width}
        </span>
      </LabReadout>
    </LabFrame>
  );
}
