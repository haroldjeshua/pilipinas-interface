import * as React from "react";
import { Info, TriangleAlert, Siren, CloudSun } from "lucide-react";

import { cn } from "@/lib/utils";

export type AlertBannerVariant = "advisory" | "watch" | "warning" | "danger";

const variantConfig: Record<
  AlertBannerVariant,
  { icon: typeof CloudSun; token: string; textToken: string; liveRole: "status" | "alert" }
> = {
  advisory: {
    icon: CloudSun,
    token: "var(--ph-alert-advisory)",
    textToken: "var(--ph-alert-advisory-text)",
    liveRole: "status",
  },
  watch: {
    icon: Info,
    token: "var(--ph-alert-watch)",
    textToken: "var(--ph-alert-watch-text)",
    liveRole: "status",
  },
  warning: {
    icon: TriangleAlert,
    token: "var(--ph-alert-warning)",
    textToken: "var(--ph-alert-warning-text)",
    liveRole: "alert",
  },
  danger: {
    icon: Siren,
    token: "var(--ph-alert-danger)",
    textToken: "var(--ph-alert-danger-text)",
    liveRole: "alert",
  },
};

export interface AlertBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Urgency level — interface roles, not official PAGASA or government signals. */
  variant: AlertBannerVariant;
  /** Short, visible headline. Required — status is never color-only. */
  title: string;
  /** Optional body copy. */
  children?: React.ReactNode;
  /** When provided, renders a dismiss button. */
  onDismiss?: () => void;
  /** Accessible label for the dismiss button. Defaults to "Dismiss". */
  dismissLabel?: string;
}

/**
 * PH-INT alert banner. Renders one of four interface urgency roles
 * (advisory → watch → warning → danger). Urgency is always paired with a
 * visible label and text — never color alone.
 */
export function AlertBanner({
  variant,
  title,
  children,
  onDismiss,
  dismissLabel = "Dismiss",
  className,
  ...props
}: AlertBannerProps) {
  const { icon: Icon, token, textToken, liveRole } = variantConfig[variant];

  return (
    <div
      role={liveRole}
      className={cn(
        "flex w-full items-start gap-3 rounded-md border border-transparent p-4",
        className
      )}
      style={{
        backgroundColor: `color-mix(in srgb, ${token} 14%, transparent)`,
        borderLeft: `4px solid ${token}`,
      }}
      {...props}
    >
      <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" color={token} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold" style={{ color: textToken }}>
          {title}
        </p>
        {children ? <div className="mt-1 text-sm text-text-primary">{children}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className={cn(
            "shrink-0 rounded-sm p-1 text-text-secondary",
            "transition-colors duration-150 hover:text-text-primary",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-[var(--ph-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          )}
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
