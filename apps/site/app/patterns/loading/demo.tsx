"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Progress } from "@/components/ui/progress";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";

export function InlineLoadingDemo() {
  return (
    <div className="flex items-center gap-3 text-[13px] text-muted-foreground" aria-live="polite">
      <Spinner size="sm" decorative />
      <span>Checking your reference number</span>
    </div>
  );
}

export function ButtonLoadingDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      loading={loading}
      onClick={() => {
        setLoading(true);
        window.setTimeout(() => setLoading(false), 1600);
      }}
    >
      Submit application
    </Button>
  );
}

export function SectionLoadingDemo() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-surface-1 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-medium text-foreground">Recent applications</p>
        <span className="text-micro text-muted-foreground">Updating</span>
      </div>
      <div className="mt-4 flex items-center gap-3 text-[13px] text-muted-foreground" aria-live="polite">
        <Spinner size="sm" decorative />
        <span>Loading records</span>
      </div>
    </div>
  );
}

export function SkeletonCompositionDemo() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-surface-1 p-4" aria-busy="true" aria-label="Loading profile">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="flex-1">
          <Skeleton className="h-3 w-2/5" />
          <Skeleton className="mt-2 h-3 w-1/3" />
        </div>
      </div>
      <div className="mt-4">
        <SkeletonText lines={3} />
      </div>
    </div>
  );
}

export function ProgressDemo() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <Progress label="Uploading document" value={40} max={100} showValue />
      <Progress label="Checking your reference" />
    </div>
  );
}
