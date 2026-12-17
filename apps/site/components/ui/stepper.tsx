"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { Button } from "@/components/ui/button";
import { useIcons } from "@/lib/icon-context";
import { useSize } from "@/lib/size-context";
import { cn } from "@/lib/utils";

export interface StepperStep {
  id: string;
  label: string;
  description?: string;
}

interface StepperProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Every stage, in order. All stages render from the start: completed,
   *  current and future alike. The component supplies no stage names. */
  steps: readonly StepperStep[];
  /** The `id` of the active step. */
  currentStep: string;
  /** Called when a completed step is activated to return to it. */
  onStepChange: (id: string) => void;
  /** Accessible name for the progress landmark. */
  label?: string;
  /** `vertical` (default) stacks stages for long labels and phone flows.
   *  `horizontal` lays markers in a row with centred labels for wide
   *  containers and short stage names. State semantics are identical. */
  orientation?: "vertical" | "horizontal";
  /** Render Back / Continue controls under the step list. They only call
   *  `onStepChange` with the neighbouring step id: validation, autosave
   *  and submission stay with the consumer, who can decline a move by
   *  not updating `currentStep`. */
  showControls?: boolean;
  /** Label for the backward control. */
  backLabel?: string;
  /** Label for the forward control. */
  continueLabel?: string;
}

/**
 * Labelled progress for a multi-stage flow. The component owns the step
 * list rendering, state treatment and keyboard access; the consumer owns
 * step content, validation, autosave and resume. Completed steps are
 * native buttons, the current step carries `aria-current="step"`, and
 * future steps render as dimmed, non-interactive text. Colour and label
 * both change per state, so meaning never rides on colour alone.
 */
const Stepper = forwardRef<HTMLElement, StepperProps>(
  (
    {
      steps,
      currentStep,
      onStepChange,
      label = "Progress",
      orientation = "vertical",
      showControls = false,
      backLabel = "Back",
      continueLabel = "Continue",
      className,
      ...props
    },
    ref
  ) => {
    const icons = useIcons();
    const CheckIcon = icons.check;
    const sizeClasses = useSize();
    const compact = sizeClasses.variant === "compact";

    const found = steps.findIndex((step) => step.id === currentStep);
    const currentIndex = found >= 0 ? found : 0;

    const markerFor = (state: "complete" | "current" | "future", index: number) => (
      <span
        aria-hidden
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full border text-[12px] font-medium transition-colors duration-150",
          compact ? "size-6 text-[11px]" : "size-7",
          state === "complete" && "border-transparent bg-foreground text-background",
          state === "current" && "border-2 border-foreground bg-transparent font-semibold text-foreground",
          state === "future" && "border-border bg-transparent text-muted-foreground"
        )}
      >
        {state === "complete" ? <CheckIcon size={compact ? 12 : 14} strokeWidth={2.5} /> : index + 1}
      </span>
    );

    const controls = showControls ? (
      <div className="mt-2 flex items-center justify-between gap-2 border-t border-border pt-4">
        <Button
          type="button"
          variant="outline"
          disabled={currentIndex === 0}
          onClick={() => onStepChange(steps[currentIndex - 1].id)}
        >
          {backLabel}
        </Button>
        <Button
          type="button"
          disabled={currentIndex >= steps.length - 1}
          onClick={() => onStepChange(steps[currentIndex + 1].id)}
        >
          {continueLabel}
        </Button>
      </div>
    ) : null;

    if (orientation === "horizontal") {
      return (
        <nav ref={ref} aria-label={label} className={className} {...props}>
          <ol className="m-0 flex list-none p-0">
            {steps.map((step, index) => {
              const state = index < currentIndex ? "complete" : index === currentIndex ? "current" : "future";
              const isLast = index === steps.length - 1;
              const marker = markerFor(state, index);

              const content = (
                <>
                  {marker}
                  <span
                    className={cn(
                      "text-[12px] leading-4",
                      state === "complete" && "font-medium text-foreground",
                      state === "current" && "font-semibold text-foreground",
                      state === "future" && "text-muted-foreground"
                    )}
                  >
                    {step.label}
                  </span>
                </>
              );

              return (
                <li key={step.id} aria-current={state === "current" ? "step" : undefined} className="relative flex-1">
                  {!isLast ? (
                    <span
                      aria-hidden
                      className={cn(
                        "absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] h-px transition-colors duration-150",
                        compact ? "top-3" : "top-3.5",
                        state === "complete" ? "bg-foreground/50" : "bg-border"
                      )}
                    />
                  ) : null}
                  {state === "complete" ? (
                    <button
                      type="button"
                      onClick={() => onStepChange(step.id)}
                      className="relative flex w-full flex-col items-center gap-1.5 rounded-lg px-1 text-center transition-colors duration-150 hover:bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--focus-ring)"
                    >
                      {content}
                    </button>
                  ) : state === "current" ? (
                    <span className="relative flex w-full flex-col items-center gap-1.5 px-1 text-center">{content}</span>
                  ) : (
                    <span aria-disabled="true" className="relative flex w-full flex-col items-center gap-1.5 px-1 text-center">
                      {content}
                    </span>
                  )}
                  {step.description ? (
                    <span
                      className={cn(
                        "mt-1 block px-1 text-center text-[11px] leading-4 text-muted-foreground",
                        state === "future" && "opacity-70"
                      )}
                    >
                      {step.description}
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>
          {controls}
        </nav>
      );
    }

    return (
      <nav ref={ref} aria-label={label} className={className} {...props}>
        <ol className="m-0 flex list-none flex-col p-0">
          {steps.map((step, index) => {
            const state = index < currentIndex ? "complete" : index === currentIndex ? "current" : "future";
            const isLast = index === steps.length - 1;

            return (
              <li
                key={step.id}
                aria-current={state === "current" ? "step" : undefined}
                className="flex gap-3"
              >
                <span className="flex flex-col items-center">
                  {markerFor(state, index)}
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
                  {state === "complete" ? (
                    <button
                      type="button"
                      onClick={() => onStepChange(step.id)}
                      className="-mx-1 rounded-md px-1 text-left text-[13px] font-medium text-foreground transition-colors duration-150 hover:bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--focus-ring)"
                    >
                      {step.label}
                    </button>
                  ) : state === "current" ? (
                    <span className="block text-[13px] font-semibold text-foreground">{step.label}</span>
                  ) : (
                    <span aria-disabled="true" className="block text-[13px] text-muted-foreground">
                      {step.label}
                    </span>
                  )}
                  {step.description ? (
                    <span
                      className={cn(
                        "mt-0.5 block text-[12px] leading-5 text-muted-foreground",
                        state === "future" && "opacity-70"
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
        {controls}
      </nav>
    );
  }
);

Stepper.displayName = "Stepper";

export { Stepper };
export type { StepperProps };
