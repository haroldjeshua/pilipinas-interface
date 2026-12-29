"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: 16,
  default: 24,
  lg: 40,
} as const;

type FluidSpinnerSize = keyof typeof SIZES;

interface FluidSpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Visual size. Named scale (sm 16, default 24, lg 40) or a pixel number. */
  size?: FluidSpinnerSize | number;
  /** Visible status text rendered beside the indicator. */
  label?: string;
  /** Accessible name when there is no visible label. Defaults to "Loading". */
  "aria-label"?: string;
  /** Renders the indicator as presentation (no role/status). Use inside
   *  controls that already carry their own accessible name, like Button. */
  decorative?: boolean;
}

/**
 * Fluid Functionalism loading indicator (retained alternative). Two arcs on
 * one eased lap: they stretch while turning fast and shrink back into dots as
 * they settle. Kept as the original visual for consumers who prefer it.
 * Prefer {@link Spinner} for new PH-INT work.
 */
const FluidSpinner = forwardRef<HTMLSpanElement, FluidSpinnerProps>(
  (
    {
      size = "default",
      label,
      "aria-label": ariaLabel = "Loading",
      decorative = false,
      className,
      ...props
    },
    ref
  ) => {
    const px = typeof size === "number" ? size : SIZES[size];

    return (
      <span
        ref={ref}
        role={decorative ? undefined : "status"}
        aria-label={decorative || label ? undefined : ariaLabel}
        aria-hidden={decorative || undefined}
        className={cn("inline-flex items-center gap-2 text-current", className)}
        {...props}
      >
        <svg aria-hidden width={px} height={px} viewBox="0 0 16 16" fill="none" className="shrink-0">
          <g className="origin-center [transform-box:fill-box] animate-[spinner-turn_1s_cubic-bezier(0.65,0,0.35,1)_infinite] motion-reduce:[animation-duration:2s]">
            <circle
              cx="8"
              cy="8"
              r="6.25"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              pathLength="100"
              transform="rotate(-90 8 8)"
              className="animate-[spinner-breathe_1s_cubic-bezier(0.65,0,0.35,1)_infinite] motion-reduce:[animation-duration:2s]"
            />
          </g>
        </svg>
        {label ? (
          <span className="text-[13px] leading-none text-current">{label}</span>
        ) : null}
      </span>
    );
  }
);
FluidSpinner.displayName = "FluidSpinner";

export { FluidSpinner };
export type { FluidSpinnerProps, FluidSpinnerSize };
