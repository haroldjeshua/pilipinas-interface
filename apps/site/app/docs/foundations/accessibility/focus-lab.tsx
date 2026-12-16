"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LabChip, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { cn } from "@/lib/utils";

/** Tab through the specimen and watch the readout name each stop. The
 *  toggle removes the ring to show the failure this page exists to prevent:
 *  a keyboard user with no visible focus has no way to operate the page. */
export function FocusLab() {
  const [ring, setRing] = useState(true);
  const [focused, setFocused] = useState<string>("nothing yet");

  return (
    <LabFrame>
      <LabToolbar>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          Press Tab and move through the specimen
        </span>
        <div className="flex items-center gap-1.5">
          <LabChip selected={ring} onClick={() => setRing(true)}>
            Ring on
          </LabChip>
          <LabChip selected={!ring} onClick={() => setRing(false)}>
            Ring off · anti-example
          </LabChip>
        </div>
      </LabToolbar>

      <div
        className={cn(
          "p-4 sm:p-5",
          !ring && "[&_*]:focus-visible:outline-none [&_*]:focus-visible:ring-0 [&_*]:focus-visible:ring-transparent"
        )}
        onFocus={(event) => {
          const el = event.target as HTMLElement;
          const label =
            el.getAttribute("aria-label") ||
            (el instanceof HTMLInputElement ? el.placeholder : undefined) ||
            el.textContent?.trim().slice(0, 40) ||
            el.tagName.toLowerCase();
          setFocused(label);
        }}
      >
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <Button size="compact">Submit application</Button>
          <Input aria-label="Reference number" placeholder="Reference number" className="w-44" />
          <a
            href="#contrast"
            className="text-[13px] font-medium text-neutral-700 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-300"
          >
            Contrast floors
          </a>
          <Button size="compact" variant="tertiary">
            Save for later
          </Button>
        </div>
        <p className="m-0 mt-3 max-w-[62ch] text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
          {ring
            ? "Every stop shows the ring from --focus-ring, offset from its part by the shape radius plus 2px. Tab order follows visual order."
            : "Ring off: Tab moves, but nothing shows where focus landed. This is the failure the ring exists to prevent. Turn it back on."}
        </p>
      </div>

      <LabReadout>
        <span>focused: {focused}</span>
        <span>ring: {ring ? "--focus-ring" : "removed (anti-example)"}</span>
        <span>keyboard: Tab / Shift+Tab</span>
      </LabReadout>
    </LabFrame>
  );
}
