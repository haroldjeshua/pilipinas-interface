"use client";

import { Spinner } from "@/components/ui/spinner";
import { FluidSpinner } from "@/components/ui/fluid-spinner";

export function SpinnerDemo() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <div className="flex flex-col items-center gap-2">
        <Spinner size="sm" aria-label="Loading (small)" />
        <span className="text-micro text-muted-foreground">Small</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner aria-label="Loading (default)" />
        <span className="text-micro text-muted-foreground">Default</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="lg" aria-label="Loading (large)" />
        <span className="text-micro text-muted-foreground">Large</span>
      </div>
    </div>
  );
}

export function SpinnerLabelDemo() {
  return <Spinner label="Checking your application" />;
}

export function SpinnerContextDemo() {
  return (
    <div className="flex w-full max-w-sm items-center gap-3 rounded-xl border border-border bg-surface-1 px-4 py-3">
      <Spinner size="sm" decorative />
      <span className="text-[13px] text-foreground" aria-live="polite">
        Checking your reference number
      </span>
    </div>
  );
}

export function FluidSpinnerDemo() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <div className="flex flex-col items-center gap-2">
        <FluidSpinner size="sm" aria-label="Loading (small)" />
        <span className="text-micro text-muted-foreground">Small</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <FluidSpinner aria-label="Loading (default)" />
        <span className="text-micro text-muted-foreground">Default</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <FluidSpinner size="lg" aria-label="Loading (large)" />
        <span className="text-micro text-muted-foreground">Large</span>
      </div>
    </div>
  );
}
