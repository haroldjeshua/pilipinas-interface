"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { useIcons, type IconName } from "@/lib/icon-context";
import { fontWeights } from "@/lib/font-weight";
import { useShape } from "@/lib/shape-context";
import { cn } from "@/lib/utils";

type EmptyStateVariant = "illustration" | "spot" | "tiles" | "badge" | "preview" | "icon" | "text";
type EmptyStateSize = "page" | "card" | "inline" | "default" | "compact";

interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** One short line saying what belongs here. */
  title: ReactNode;
  /** One line on how content gets here. */
  description?: ReactNode;
  /** The control that creates the first item, e.g. a Button. */
  action?: ReactNode;
  /** An icon role from the shared slot map, not a glyph from a library. */
  icon?: IconName;
  /** How much picture sits above the words. One style across a product. */
  variant?: EmptyStateVariant;
  /** Page, card or inline. default maps to page, compact to card. */
  size?: EmptyStateSize;
}

function Visual({
  variant,
  icon: iconName,
  Icon,
  shape,
  hidden,
}: {
  variant: EmptyStateVariant;
  icon: IconName;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  shape: ReturnType<typeof useShape>;
  hidden?: boolean;
}) {
  if (variant === "text") return null;

  if (variant === "preview") {
    return (
      <div aria-hidden className={cn("w-full max-w-[240px] space-y-2 rounded-lg border border-dashed border-neutral-300 p-3 dark:border-neutral-700", shape.container)}>
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex items-center gap-2">
            <span className={cn("size-6 shrink-0 bg-[var(--selected)]", shape.item)} />
            <span className={cn("h-2 flex-1 bg-[var(--selected)]", shape.item)} />
            {row === 0 ? <span className="h-2 w-8 rounded-full bg-[var(--fluid-accent)]/40" /> : null}
          </div>
        ))}
      </div>
    );
  }

  if (variant === "tiles") {
    return (
      <div aria-hidden className="grid w-full max-w-[180px] grid-cols-3 gap-2">
        {[0, 1, 2, 3, 5].map((cell) => (
          <span
            key={cell}
            className={cn(
              "flex aspect-square items-center justify-center border border-dashed border-neutral-300 dark:border-neutral-700",
              shape.container,
              cell === 4
                ? "border-solid border-[var(--fluid-accent)] bg-[var(--fluid-accent)]/10 text-foreground"
                : "text-transparent"
            )}
          >
            <Icon size={16} strokeWidth={1.5} />
          </span>
        ))}
      </div>
    );
  }

  if (variant === "illustration") {
    return (
      <svg aria-hidden viewBox="0 0 120 64" className="h-16 w-28 text-neutral-400 dark:text-neutral-500" fill="none">
        <rect x="12" y="12" width="96" height="40" rx="8" stroke="currentColor" strokeDasharray="3 3" />
        <path d="M36 12v40M60 12v40M84 12v40" stroke="currentColor" strokeDasharray="2 4" opacity="0.5" />
        <rect x="64" y="26" width="16" height="12" rx="3" fill="var(--fluid-accent)" fillOpacity="0.35" stroke="var(--fluid-accent)" />
      </svg>
    );
  }

  if (variant === "spot" || variant === "badge") {
    return (
      <span
        aria-hidden
        className={cn("relative flex size-12 items-center justify-center", shape.container)}
        style={{ background: "color-mix(in oklab, var(--fluid-accent) 12%, transparent)" }}
      >
        <Icon size={22} strokeWidth={1.5} className="text-foreground" />
        {variant === "badge" ? (
          <span
            className={cn("absolute -bottom-1 -right-1 flex size-4 items-center justify-center bg-[var(--fluid-accent)] text-[9px] text-background", shape.item)}
          >
            {iconName === "check" ? "✓" : "•"}
          </span>
        ) : null}
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className={cn("flex size-9 items-center justify-center bg-[var(--selected)] text-neutral-600 dark:text-neutral-300", shape.item, hidden && "invisible")}
    >
      <Icon size={18} strokeWidth={1.5} />
    </span>
  );
}

/** A standalone empty condition for cards, panels and pages. Table rows use
 *  TableEmpty instead; combobox popups use ComboboxEmpty. This one owns no
 *  layout context beyond its own box. */
function EmptyState({
  title,
  description,
  action,
  icon = "inbox",
  variant = "icon",
  size = "page",
  className,
  ...props
}: EmptyStateProps) {
  const icons = useIcons();
  const Icon = icons[icon];
  const shape = useShape();
  const resolvedSize = size === "default" ? "page" : size === "compact" ? "card" : size;
  const inline = resolvedSize === "inline";

  return (
    <div
      {...props}
      className={cn(
        "flex border border-neutral-200 bg-[var(--surface-1)] text-center dark:border-neutral-800",
        shape.container,
        inline
          ? "flex-row items-center justify-between gap-3 px-3 py-2 text-left"
          : cn("flex-col items-center justify-center gap-2", resolvedSize === "card" ? "px-4 py-5" : "px-5 py-8"),
        className
      )}
    >
      {inline ? (
        <div className="min-w-0">
          <span className="text-foreground" style={{ fontVariationSettings: fontWeights.semibold }}>{title}</span>
          {description ? <span className="ml-2 text-[12px] text-muted-foreground">{description}</span> : null}
        </div>
      ) : (
        <>
          <Visual variant={variant} icon={icon} Icon={Icon} shape={shape} />
          <span className="text-foreground" style={{ fontVariationSettings: fontWeights.semibold }}>
            {title}
          </span>
          {description ? (
            <span className="max-w-[46ch] text-[13px] leading-5 text-muted-foreground">
              {description}
            </span>
          ) : null}
        </>
      )}
      {action ? <div className={cn(inline && "shrink-0")}>{action}</div> : null}
    </div>
  );
}

EmptyState.displayName = "EmptyState";

export { EmptyState };
export type { EmptyStateProps, EmptyStateVariant, EmptyStateSize };
