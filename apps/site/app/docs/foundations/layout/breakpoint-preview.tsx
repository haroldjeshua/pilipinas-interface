"use client";

import { useState } from "react";
import { LabChip, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { cn } from "@/lib/utils";

// Each breakpoint keeps a screen-like aspect — phone portrait, tablet 4:3,
// desktop widescreen — so the shell reads as a screen, not a squat strip.
const WIDTHS = [
  { label: "Mobile", px: 390, aspect: "9 / 16", active: [] },
  { label: "sm", px: 640, aspect: "4 / 3", active: ["sm"] },
  { label: "md", px: 768, aspect: "4 / 3", active: ["sm", "md"] },
  { label: "lg", px: 1024, aspect: "16 / 10", active: ["sm", "md", "lg"] },
  { label: "xl", px: 1280, aspect: "16 / 9", active: ["sm", "md", "lg", "xl"] },
  { label: "Wide", px: 1440, aspect: "21 / 9", active: ["sm", "md", "lg", "xl"] },
] as const;

/** A scaled shell, not a device mock: the rails appear at the same
 *  breakpoints the real docs shell uses, so the rule is visible. Mobile is
 *  shown at a reduced width so its portrait screen fits the lab. */
export function BreakpointPreview() {
  const [index, setIndex] = useState(3);
  const current = WIDTHS[index];
  const showLeft = current.px >= 1024;
  const showRight = current.px >= 1280;
  const floatingMenu = current.px < 768;

  return (
    <LabFrame>
      <LabToolbar>
        <div className="flex flex-wrap gap-1.5">
          {WIDTHS.map((item, i) => (
            <LabChip key={item.label} selected={i === index} onClick={() => setIndex(i)}>
              {item.label}
            </LabChip>
          ))}
        </div>
        <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
          {current.px}px · {current.aspect}
        </span>
      </LabToolbar>

      <div className="overflow-x-auto bg-neutral-50 p-4 dark:bg-neutral-900/30 sm:p-5">
        <div
          className="mx-auto flex overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[var(--shadow-2)] transition-[width,aspect-ratio] duration-200 ease-out dark:border-neutral-700 dark:bg-neutral-900"
          style={{
            width: current.label === "Mobile" ? "min(100%, 240px)" : `min(100%, ${current.px}px)`,
            aspectRatio: current.aspect,
          }}
        >
          <div
            aria-hidden
            className="w-16 shrink-0 flex-col gap-1.5 border-r border-neutral-200 p-3 dark:border-neutral-700"
            style={{ display: showLeft ? "flex" : "none" }}
          >
            {["w-full", "w-3/4", "w-5/6", "w-2/3"].map((w, i) => (
              <span key={i} className={cn("h-1.5 rounded-sm bg-neutral-200 dark:bg-neutral-700", w)} />
            ))}
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="h-2 w-16 rounded-sm bg-neutral-300 dark:bg-neutral-600" />
              <span
                className="h-4 w-10 rounded-md bg-neutral-900 dark:bg-neutral-100"
                style={{ display: floatingMenu ? "block" : "none" }}
              />
            </div>
            {["w-1/2", "w-full", "w-11/12", "w-4/5", "w-3/4", "w-2/3"].map((w, i) => (
              <span key={i} className={cn("h-1.5 rounded-sm bg-neutral-100 dark:bg-neutral-800", w)} />
            ))}
            <span className="mt-auto h-5 w-20 rounded-md bg-neutral-200 dark:bg-neutral-700" />
          </div>
          <div
            aria-hidden
            className="w-12 shrink-0 flex-col gap-1.5 border-l border-neutral-200 p-3 dark:border-neutral-700"
            style={{ display: showRight ? "flex" : "none" }}
          >
            {["w-full", "w-2/3", "w-5/6"].map((w, i) => (
              <span key={i} className={cn("h-1.5 rounded-sm bg-neutral-200 dark:bg-neutral-700", w)} />
            ))}
          </div>
        </div>
      </div>

      <LabReadout>
        <span>breakpoints: {current.active.join(" · ") || "base"}</span>
        <span>left rail: {showLeft ? "lg" : "hidden"}</span>
        <span>right rail: {showRight ? "xl" : "hidden"}</span>
        <span>menu: {floatingMenu ? "floating" : "header"}</span>
      </LabReadout>
    </LabFrame>
  );
}
