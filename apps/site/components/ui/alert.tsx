"use client";

import {
  createContext,
  forwardRef,
  useContext,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";
import { useIcons, type IconComponent } from "@/lib/icon-context";
import { useShape } from "@/lib/shape-context";
import { SizeProvider, useSize, type SizeVariant } from "@/lib/size-context";

// ---------------------------------------------------------------------------
// Alert — a lightweight inline callout for feedback that stays in the page.
// Warning and destructive use role="alert"; default, success and accent use
// role="status". Accent tints from the scope's accent pair (national
// data-accent scopes or a sector SystemTheme), never a status token. It is
// compositional; AlertClose renders the affordance while the consumer owns
// dismissal state — use Banner for a page-level advisory.
// ---------------------------------------------------------------------------

type AlertVariant = "default" | "warning" | "destructive" | "success" | "accent";

interface AlertContextValue {
  variant: AlertVariant;
  loading: boolean;
}

const ALERT_CONTEXT = createContext<AlertContextValue>({
  variant: "default",
  loading: false,
});

const VARIANT_CLASS: Record<AlertVariant, string> = {
  // Surface-3 is the card step of the ladder: one step above the page and
  // specimen grounds (surface-1/2), so the block reads as a raised callout
  // in both appearances instead of tinting into the ground it sits on.
  default: "bg-[var(--surface-3)] text-foreground border-border",
  warning:
    "bg-[color-mix(in_oklab,var(--warning)_12%,var(--surface-3))] text-foreground border-[color-mix(in_oklab,var(--warning)_30%,transparent)]",
  destructive:
    "bg-[color-mix(in_oklab,var(--destructive)_12%,var(--surface-3))] text-foreground border-[color-mix(in_oklab,var(--destructive)_30%,transparent)]",
  success:
    "bg-[color-mix(in_oklab,var(--success)_12%,var(--surface-3))] text-foreground border-[color-mix(in_oklab,var(--success)_30%,transparent)]",
  // Brand color from the scope pair, not a status token: sector scopes
  // declare --system-accent, national data-accent scopes recolor
  // --fluid-accent underneath them. Role stays "status" — accent is
  // information, never an interruption.
  accent:
    "bg-[color-mix(in_oklab,var(--system-accent,var(--fluid-accent))_12%,var(--surface-3))] text-foreground border-[color-mix(in_oklab,var(--system-accent,var(--fluid-accent))_30%,transparent)]",
};

const ICON_COLOR: Record<AlertVariant, string> = {
  default: "text-muted-foreground",
  warning: "text-[color-mix(in_oklab,var(--warning)_70%,var(--foreground))]",
  destructive: "text-[var(--destructive)]",
  success: "text-[color-mix(in_oklab,var(--success)_70%,var(--foreground))]",
  accent:
    "text-[color-mix(in_oklab,var(--system-accent,var(--fluid-accent))_70%,var(--foreground))]",
};

const ICON_FOR: Record<AlertVariant, "info" | "circle-alert" | "check"> = {
  default: "info",
  warning: "circle-alert",
  destructive: "circle-alert",
  success: "check",
  accent: "info",
};

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  /** Work in flight: AlertIcon draws a spinning loader instead of the
   *  variant glyph, the alert is marked aria-busy, and the role defaults to
   *  status so the message is announced politely rather than interrupting. */
  loading?: boolean;
  /** Override the live-region role chosen from the variant. */
  role?: string;
  /** Pins the alert to one step of the size ladder (default 36px rhythm,
   *  compact 28px). Omitted, it follows the surrounding SizeProvider. */
  size?: SizeVariant;
}

const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ variant = "default", loading = false, role, size, className, children, ...props }, ref) => {
    const shape = useShape();
    const sizeClasses = useSize(size);
    const resolvedRole =
      role ??
      (loading ? "status" : variant === "warning" || variant === "destructive" ? "alert" : "status");
    const contextValue = { variant, loading };
    const box = (
      <ALERT_CONTEXT.Provider value={contextValue}>
        <div
          ref={ref}
          role={resolvedRole}
          aria-busy={loading || undefined}
          data-slot="alert"
          data-variant={variant}
          data-loading={loading || undefined}
          className={cn(
            "flex gap-3 border p-4",
            sizeClasses.text,
            shape.container,
            VARIANT_CLASS[variant],
            className
          )}
          {...props}
        >
          {children}
        </div>
      </ALERT_CONTEXT.Provider>
    );
    return size ? <SizeProvider size={size}>{box}</SizeProvider> : box;
  }
);
Alert.displayName = "Alert";

interface AlertIconProps extends HTMLAttributes<HTMLSpanElement> {
  icon?: IconComponent;
  variant?: AlertVariant;
}

const AlertIcon = forwardRef<HTMLSpanElement, AlertIconProps>(
  ({ icon: Icon, variant, className, ...props }, ref) => {
    const inherited = useContext(ALERT_CONTEXT);
    const resolved = variant ?? inherited.variant;
    const icons = useIcons();
    const sizeClasses = useSize();
    // Loading owns the slot: an explicit icon would contradict the spinner.
    const spinning = inherited.loading && !Icon;
    const Glyph = Icon ?? (spinning ? icons.loader : icons[ICON_FOR[resolved]]);
    return (
      <span
        ref={ref}
        data-slot="alert-icon"
        className={cn("mt-0.5 shrink-0", ICON_COLOR[resolved], className)}
        {...props}
      >
        <Glyph
          size={sizeClasses.icon}
          strokeWidth={1.75}
          aria-hidden
          // The spin lives here, not on the page: the icon is decorative and
          // aria-busy on the alert carries the state to assistive tech.
          className={spinning ? "animate-spin motion-reduce:animate-none" : undefined}
        />
      </span>
    );
  }
);
AlertIcon.displayName = "AlertIcon";

const AlertContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="alert-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
      {...props}
    >
      {children}
    </div>
  )
);
AlertContent.displayName = "AlertContent";

const AlertTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => {
    const sizeClasses = useSize();
    return (
      <h5
        ref={ref}
        data-slot="alert-title"
        className={cn("m-0 font-semibold", sizeClasses.text, className)}
        {...props}
      />
    );
  }
);
AlertTitle.displayName = "AlertTitle";

const AlertDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    const sizeClasses = useSize();
    return (
      <p
        ref={ref}
        data-slot="alert-description"
        // Caption size on the body leading: the description reads as one
        // step under the title without tightening into a caption block.
        // Foreground, like the title and like Banner's description — muted
        // grey drops under 4.5:1 on the tinted fills.
        className={cn(
          "m-0",
          sizeClasses.type.caption,
          sizeClasses.variant === "compact"
            ? "leading-[var(--lh-body-compact,18px)]"
            : "leading-[var(--lh-body,20px)]",
          className
        )}
        {...props}
      />
    );
  }
);
AlertDescription.displayName = "AlertDescription";

interface AlertCloseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name. @default "Dismiss" */
  label?: string;
}

/**
 * The dismiss affordance. Alert owns no visibility state: wire `onClick` to
 * remove the alert from your render (or collapse it), exactly as Banner's
 * close is wired by its consumer. Sits at the top-right of the flex row.
 */
const AlertClose = forwardRef<HTMLButtonElement, AlertCloseProps>(
  ({ label = "Dismiss", className, type = "button", children, ...props }, ref) => {
    const icons = useIcons();
    const XIcon = icons.x;
    const shape = useShape();
    const sizeClasses = useSize();
    return (
      <button
        ref={ref}
        type={type}
        aria-label={label}
        data-slot="alert-close"
        className={cn(
          "grid shrink-0 cursor-pointer place-items-center self-start text-muted-foreground outline-none transition-colors duration-80 hover:bg-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
          shape.item,
          sizeClasses.variant === "compact" ? "size-6" : "size-7",
          className
        )}
        {...props}
      >
        {children ?? <XIcon size={sizeClasses.icon} strokeWidth={1.75} aria-hidden />}
      </button>
    );
  }
);
AlertClose.displayName = "AlertClose";

export { Alert, AlertIcon, AlertContent, AlertTitle, AlertDescription, AlertClose };
export type { AlertProps, AlertIconProps, AlertVariant };
