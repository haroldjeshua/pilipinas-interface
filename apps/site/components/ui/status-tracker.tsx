"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { useIcons } from "@/lib/icon-context";
import { useSize } from "@/lib/size-context";
import { cn } from "@/lib/utils";

export interface StatusTrackerStep {
  id: string;
  label: string;
  description?: string;
  /** Consumer-formatted date or date-time string, rendered verbatim. */
  timestamp?: string;
  /** A step that needs the reader's action, such as a returned document.
   *  Overrides the derived marker treatment for this step. */
  attention?: boolean;
}

interface StatusTrackerProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Recorded stages in chronological order. */
  steps: readonly StatusTrackerStep[];
  /** The `id` of the latest stage. Defaults to the last step. */
  currentStep?: string;
  /** Accessible name for the timeline group. */
  label?: string;
}

/**
 * Dated status timeline for an application or transaction already
 * submitted. Read-only by design: unlike Stepper, nothing here navigates,
 * because recorded history cannot be revisited or edited. The consumer
 * owns stage vocabulary, timestamps, explanations and what happens next;
 * the component owns markers, connectors, state treatment and
 * `aria-current` on the latest step.
 */
const StatusTracker = forwardRef<HTMLDivElement, StatusTrackerProps>(
  ({ steps, currentStep, label = "Status timeline", className, ...props }, ref) => {
    const icons = useIcons();
    const CheckIcon = icons.check;
    const AlertIcon = icons["circle-alert"];
    const sizeClasses = useSize();
    const compact = sizeClasses.variant === "compact";

    const found = currentStep ? steps.findIndex((step) => step.id === currentStep) : -1;
    const currentIndex = found >= 0 ? found : steps.length - 1;

    return (
      <div ref={ref} role="group" aria-label={label} className={className} {...props}>
        <ol className="m-0 flex list-none flex-col p-0">
          {steps.map((step, index) => {
            const state = step.attention
              ? "attention"
              : index < currentIndex
                ? "complete"
                : index === currentIndex
                  ? "current"
                  : "upcoming";
            const isLast = index === steps.length - 1;

            return (
              <li
                key={step.id}
                aria-current={index === currentIndex ? "step" : undefined}
                className="flex gap-3"
              >
                <span className="flex flex-col items-center">
                  <span
                    aria-hidden
                    className={cn(
                      "flex shrink-0 items-center justify-center rounded-full border text-[12px] font-medium transition-colors duration-150",
                      compact ? "size-6 text-[11px]" : "size-7",
                      state === "complete" && "border-transparent bg-foreground text-background",
                      state === "current" && "border-2 border-foreground bg-transparent font-semibold text-foreground",
                      state === "attention" && "border-2 border-destructive bg-transparent text-destructive",
                      state === "upcoming" && "border-border bg-transparent text-muted-foreground"
                    )}
                  >
                    {state === "complete" ? (
                      <CheckIcon size={compact ? 12 : 14} strokeWidth={2.5} />
                    ) : state === "attention" ? (
                      <AlertIcon size={compact ? 12 : 14} strokeWidth={2} />
                    ) : (
                      index + 1
                    )}
                  </span>
                  {!isLast ? (
                    <span
                      aria-hidden
                      className={cn(
                        "mt-1 w-px min-h-5 flex-1 transition-colors duration-150",
                        state === "complete" ? "bg-foreground/50" : "bg-border"
                      )}
                    />
                  ) : null}
                </span>

                <span className="min-w-0 flex-1 pb-5">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <span
                      className={cn(
                        "text-[13px]",
                        state === "current" && "font-semibold text-foreground",
                        state === "attention" && "font-semibold text-foreground",
                        state === "complete" && "font-medium text-foreground",
                        state === "upcoming" && "text-muted-foreground"
                      )}
                    >
                      {step.label}
                    </span>
                    {step.timestamp ? (
                      <span className="font-mono text-[10px] whitespace-nowrap text-muted-foreground tabular-nums">
                        {step.timestamp}
                      </span>
                    ) : null}
                  </span>
                  {step.description ? (
                    <span
                      className={cn(
                        "mt-0.5 block text-[12px] leading-5 text-muted-foreground",
                        state === "upcoming" && "opacity-70"
                      )}
                    >
                      {step.description}
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }
);

StatusTracker.displayName = "StatusTracker";

export { StatusTracker };
export type { StatusTrackerProps };
