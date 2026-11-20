"use client";

import { useState } from "react";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function SkeletonDemo() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="not-typeset w-full max-w-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
        <p className="m-0 text-[13px] font-medium text-neutral-900 dark:text-neutral-100">
          Application summary
        </p>
        <Button size="compact" variant="tertiary" onClick={() => setLoading((v) => !v)}>
          {loading ? "Show content" : "Show skeleton"}
        </Button>
      </div>

      <div className="py-4">
        {loading ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex-1">
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="mt-2 h-3 w-1/3" />
              </div>
            </div>
            <SkeletonText lines={3} />
            <Skeleton className="h-8 w-32" />
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-neutral-900 text-[13px] font-semibold text-neutral-50 dark:bg-neutral-100 dark:text-neutral-900">
                JD
              </span>
              <div>
                <p className="m-0 text-[13px] font-medium text-neutral-900 dark:text-neutral-100">
                  Juan Dela Cruz
                </p>
                <p className="m-0 font-mono text-[11px] text-neutral-500">2026-0271-8891</p>
              </div>
            </div>
            <p className="m-0 text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
              Your documents are being checked. This usually takes a few days.
            </p>
            <Badge color="amber" variant="dot" className="w-fit">For review</Badge>
          </div>
        )}
      </div>
    </div>
  );
}
