"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Banner,
  BannerTitle,
  BannerDescription,
} from "@/components/ui/banner";
import { cn } from "@/lib/utils";

const STATES = ["default", "loading", "empty", "error", "success", "disabled", "offline"] as const;
type ExampleState = (typeof STATES)[number];

function Content({ state }: { state: ExampleState }) {
  switch (state) {
    case "loading":
      return (
        <>
          <p className="m-0 text-[13px] text-neutral-600 dark:text-neutral-400">
            Checking your reference with the issuing office.
          </p>
          <Button size="compact" loading disabled>Checking</Button>
        </>
      );
    case "empty":
      return (
        <>
          <p className="m-0 text-[13px] text-neutral-600 dark:text-neutral-400">
            You have no applications yet. Your saved drafts will appear here.
          </p>
          <Button size="compact">New application</Button>
        </>
      );
    case "error":
      return (
        <>
          <Badge color="red" variant="dot">Could not submit</Badge>
          <p className="m-0 text-[13px] text-neutral-600 dark:text-neutral-400">
            We could not reach the service. Your answers are still on this device.
          </p>
          <Button size="compact" variant="secondary">Retry submission</Button>
        </>
      );
    case "success":
      return (
        <>
          <Badge color="emerald" variant="solid">Submitted</Badge>
          <p className="m-0 text-[13px] text-neutral-600 dark:text-neutral-400">
            Reference 2026-0271-8891. Keep this number to check your status.
          </p>
          <Button size="compact" variant="tertiary">Copy reference</Button>
        </>
      );
    case "disabled":
      return (
        <>
          <Badge color="gray" variant="solid">Unavailable</Badge>
          <p className="m-0 text-[13px] text-neutral-500 dark:text-neutral-400">
            Online filing opens on 3 December. The form is shown for reference only.
          </p>
          <Button size="compact" disabled>Submit application</Button>
        </>
      );
    case "offline":
      return (
        <Banner status="warning" variant="inline" className="w-full">
          <BannerTitle>You are offline</BannerTitle>
          <BannerDescription>
            Your draft is saved on this device. We will submit it when the connection returns.
          </BannerDescription>
        </Banner>
      );
    default:
      return (
        <>
          <p className="m-0 text-[13px] text-neutral-600 dark:text-neutral-400">
            One application is ready for review. Bring one valid ID when you claim it.
          </p>
          <Badge color="amber" variant="dot">For review</Badge>
          <Button size="compact">View application</Button>
        </>
      );
  }
}

/** One panel, seven conditions. The vocabulary is the point; the components
 *  are only the current implementations of it. */
export function StateLab() {
  const [state, setState] = useState<ExampleState>("default");

  return (
    <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-wrap gap-1.5 border-b border-neutral-200 p-4 dark:border-neutral-800">
        {STATES.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={state === value}
            onClick={() => setState(value)}
            className={cn(
              "h-8 rounded-md border px-2.5 text-[11px] font-medium capitalize transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
              state === value
                ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                : "border-neutral-200 text-neutral-600 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400"
            )}
          >
            {value}
          </button>
        ))}
      </div>
      <div className="flex min-h-44 flex-col items-start justify-center gap-3 bg-neutral-50 p-5 dark:bg-neutral-900/30">
        <Content state={state} />
      </div>
      <div className="border-t border-neutral-200 px-4 py-3 font-mono text-[10px] text-neutral-400 dark:border-neutral-800">
        state: {state} · status ink from Colors · recovery action kept visible
      </div>
    </div>
  );
}
