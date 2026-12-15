"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LabChip, LabField, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    label: "Submitted",
    detail: "Accepted with a reference number.",
    next: "We send it to the issuing office.",
  },
  {
    label: "Under review",
    detail: "An officer checks your documents.",
    next: "Allow a few working days.",
  },
  {
    label: "Ready to claim",
    detail: "A decision is waiting for you.",
    next: "Claim at the office with one valid ID.",
  },
] as const;

/** Pending is not loading: the request was accepted. One rail runs behind the
 *  dots and fills to the current step, so there are no stray connector lines. */
export function PendingTimeline() {
  const [step, setStep] = useState(1);
  const icons = useIcons();
  const Check = icons["check"];
  const current = STEPS[step];

  return (
    <LabFrame>
      <LabToolbar>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          A state that resolves later
        </span>
        <LabField label="Move to">
          {STEPS.map((item, index) => (
            <LabChip key={item.label} selected={step === index} onClick={() => setStep(index)}>
              {item.label}
            </LabChip>
          ))}
        </LabField>
      </LabToolbar>

      <div className="p-4 sm:p-5">
        <div className="relative">
          <span
            aria-hidden
            className="absolute left-[16.666%] right-[16.666%] top-3 h-px bg-neutral-200 dark:bg-neutral-700"
          />
          <span
            aria-hidden
            className="absolute left-[16.666%] top-3 h-px bg-neutral-900 transition-[width] duration-200 ease-out dark:bg-neutral-100"
            style={{ width: `calc((100% - 33.333%) * ${step / (STEPS.length - 1)})` }}
          />
          <ol className="relative grid grid-cols-3">
            {STEPS.map((item, index) => (
              <li key={item.label} className="flex flex-col items-center gap-2 px-1 text-center">
                <span
                  aria-hidden
                  className={cn(
                    "relative z-10 flex size-6 items-center justify-center rounded-full border text-[10px] font-semibold",
                    index < step
                      ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                      : index === step
                        ? "border-[var(--fluid-accent)] bg-[var(--fluid-accent)] text-[var(--fluid-accent-ink)]"
                        : "border-neutral-300 bg-[var(--surface-1)] text-neutral-400 dark:border-neutral-600"
                  )}
                >
                  {index < step ? <Check size={12} strokeWidth={2.5} /> : index + 1}
                </span>
                <div>
                  <p className={cn(
                    "m-0 text-[12px] font-semibold",
                    index <= step ? "text-neutral-900 dark:text-neutral-100" : "text-neutral-400"
                  )}>
                    {item.label}
                  </p>
                  <p className="m-0 mt-1 text-[11px] leading-4 text-neutral-500">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <div>
            <div className="flex items-center gap-2">
              <Badge color="amber" variant="dot">{current.label}</Badge>
              <span className="font-mono text-[10px] tabular-nums text-neutral-500">
                2026-0271-8891
              </span>
            </div>
            <p className="m-0 mt-2 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">
              Next: {current.next}
            </p>
          </div>
          <Button size="compact" variant="tertiary">Check status</Button>
        </div>
      </div>

      <LabReadout>
        <span>pending · accepted, not final</span>
        <span>reference kept</span>
        <span>where and when to check back: stated</span>
      </LabReadout>
    </LabFrame>
  );
}
