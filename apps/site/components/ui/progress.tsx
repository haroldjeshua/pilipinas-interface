"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { useShape } from "@/lib/shape-context";

interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Accessible name for the progress bar. Required. */
  label: string;
  /** Current value. Omit for an indeterminate task. */
  value?: number;
  /** Upper bound. Defaults to 100. */
  max?: number;
  /** Show the numeric value next to the label. */
  showValue?: boolean;
}

/** Determinate and indeterminate progress. The primitive exposes the
 *  progressbar role; the visual uses the shared selected fill and accent. */
const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ label, value, max = 100, showValue = false, className, ...props }, ref) => {
    const shape = useShape();
    const indeterminate = value === undefined;
    const bounded = Math.min(max, Math.max(0, value ?? 0));
    const percent = max > 0 ? (bounded / max) * 100 : 0;

    return (
      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[12px] font-medium text-neutral-700 dark:text-neutral-200">
            {label}
          </span>
          {showValue && !indeterminate ? (
            <span className="font-mono text-[11px] tabular-nums text-neutral-500">
              {bounded} / {max}
            </span>
          ) : null}
        </div>
        <div
          ref={ref}
          role="progressbar"
          aria-label={label}
          aria-valuemin={indeterminate ? undefined : 0}
          aria-valuemax={indeterminate ? undefined : max}
          aria-valuenow={indeterminate ? undefined : bounded}
          aria-busy={indeterminate || undefined}
          className={cn(
            "relative h-2 w-full overflow-hidden bg-[var(--selected)]",
            shape.item,
            className
          )}
          {...props}
        >
          <div
            className={cn(
              "h-full rounded-[inherit] bg-[var(--fluid-accent)] transition-[width] duration-300 ease-out motion-reduce:transition-none",
              indeterminate && "w-2/5 animate-pulse motion-reduce:animate-none"
            )}
            style={indeterminate ? undefined : { width: `${percent}%` }}
          />
        </div>
      </div>
    );
  }
);
Progress.displayName = "Progress";

export { Progress };
export type { ProgressProps };
