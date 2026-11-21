"use client";

import {
  createContext,
  forwardRef,
  useContext,
  type HTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";
import { useIcons, type IconComponent } from "@/lib/icon-context";
import { useShape } from "@/lib/shape-context";

// ---------------------------------------------------------------------------
// Alert — a lightweight inline callout for feedback that stays in the page.
// Warning and destructive use role="alert"; default and success use
// role="status". It is compositional and not dismissible; use Banner for a
// page-level advisory with dismissal.
// ---------------------------------------------------------------------------

type AlertVariant = "default" | "warning" | "destructive" | "success";

const ALERT_CONTEXT = createContext<AlertVariant>("default");

const VARIANT_CLASS: Record<AlertVariant, string> = {
  default: "bg-[var(--surface-2)] text-foreground border-border/60",
  warning:
    "bg-[color-mix(in_oklab,var(--warning)_12%,var(--surface-2))] text-foreground border-[color-mix(in_oklab,var(--warning)_30%,transparent)]",
  destructive:
    "bg-[color-mix(in_oklab,var(--destructive)_12%,var(--surface-2))] text-foreground border-[color-mix(in_oklab,var(--destructive)_30%,transparent)]",
  success:
    "bg-[color-mix(in_oklab,var(--success)_12%,var(--surface-2))] text-foreground border-[color-mix(in_oklab,var(--success)_30%,transparent)]",
};

const ICON_COLOR: Record<AlertVariant, string> = {
  default: "text-muted-foreground",
  warning: "text-[color-mix(in_oklab,var(--warning)_70%,var(--foreground))]",
  destructive: "text-[var(--destructive)]",
  success: "text-[color-mix(in_oklab,var(--success)_70%,var(--foreground))]",
};

const ICON_FOR: Record<AlertVariant, "info" | "circle-alert" | "check"> = {
  default: "info",
  warning: "circle-alert",
  destructive: "circle-alert",
  success: "check",
};

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  /** Override the live-region role chosen from the variant. */
  role?: string;
}

const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ variant = "default", role, className, children, ...props }, ref) => {
    const shape = useShape();
    const resolvedRole =
      role ?? (variant === "warning" || variant === "destructive" ? "alert" : "status");
    return (
      <ALERT_CONTEXT.Provider value={variant}>
        <div
          ref={ref}
          role={resolvedRole}
          data-slot="alert"
          data-variant={variant}
          className={cn(
            "flex gap-3 border p-4 text-[13px] leading-6",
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
    const resolved = variant ?? inherited;
    const icons = useIcons();
    const Glyph = Icon ?? icons[ICON_FOR[resolved]];
    return (
      <span
        ref={ref}
        data-slot="alert-icon"
        className={cn("mt-0.5 shrink-0", ICON_COLOR[resolved], className)}
        {...props}
      >
        <Glyph size={16} strokeWidth={1.75} aria-hidden />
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
  ({ className, ...props }, ref) => (
    <h5
      ref={ref}
      data-slot="alert-title"
      className={cn("m-0 text-[13px] font-semibold leading-5", className)}
      {...props}
    />
  )
);
AlertTitle.displayName = "AlertTitle";

const AlertDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      data-slot="alert-description"
      className={cn("m-0 text-[12px] leading-5 text-muted-foreground", className)}
      {...props}
    />
  )
);
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertIcon, AlertContent, AlertTitle, AlertDescription };
export type { AlertProps, AlertIconProps, AlertVariant };
