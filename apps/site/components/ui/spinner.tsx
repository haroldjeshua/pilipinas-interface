"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: 16,
  default: 24,
  lg: 40,
} as const;

type SpinnerSize = keyof typeof SIZES;

interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Visual size. Named scale (sm 16, default 24, lg 40) or a pixel number. */
  size?: SpinnerSize | number;
  /** Visible status text rendered beside the indicator. */
  label?: string;
  /** Accessible name when there is no visible label. Defaults to "Loading". */
  "aria-label"?: string;
  /** Renders the indicator as presentation (no role/status). Use inside
   *  controls that already carry their own accessible name, like Button. */
  decorative?: boolean;
}

/**
 * PH-INT Spinner. A restrained circular activity indicator for work with no
 * known completion. It inherits currentColor, so it stays legible on any
 * button variant, accent scope, or surface. The arc stays static under
 * reduced motion.
 */
const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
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
        className={cn(
          "inline-flex items-center gap-2 text-current",
          className
        )}
        {...props}
      >
        <svg
          aria-hidden
          width={px}
          height={px}
          viewBox="0 0 24 24"
          fill="none"
          className="shrink-0 animate-[spin_0.8s_linear_infinite] motion-reduce:animate-none"
        >
          <circle
            cx="12"
            cy="12"
            r="9.5"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="2.5"
          />
          <path
            d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        {label ? (
          <span className="text-[13px] leading-none text-current">{label}</span>
        ) : null}
      </span>
    );
  }
);
Spinner.displayName = "Spinner";

export { Spinner, SIZES as spinnerSizes };
export type { SpinnerProps, SpinnerSize };
