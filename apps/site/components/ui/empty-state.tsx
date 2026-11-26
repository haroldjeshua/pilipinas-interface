"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { useIcons, type IconName } from "@/lib/icon-context";
import { fontWeights } from "@/lib/font-weight";
import { useShape } from "@/lib/shape-context";
import { cn } from "@/lib/utils";

interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** One short line saying what belongs here. */
  title: ReactNode;
  /** One line on how content gets here. */
  description?: ReactNode;
  /** The control that creates the first item, e.g. a Button. */
  action?: ReactNode;
  /** An icon role from the shared slot map, not a glyph from a library. */
  icon?: IconName;
  /** Compact keeps panels from growing when a list is briefly empty. */
  size?: "default" | "compact";
}

/** A standalone empty condition for cards, panels and pages. Table rows use
 *  TableEmpty instead; combobox popups use ComboboxEmpty. This one owns no
 *  layout context beyond its own box. */
function EmptyState({
  title,
  description,
  action,
  icon = "inbox",
  size = "default",
  className,
  ...props
}: EmptyStateProps) {
  const icons = useIcons();
  const Icon = icons[icon];
  const shape = useShape();

  return (
    <div
      {...props}
      className={cn(
        "flex flex-col items-center justify-center gap-2 border border-neutral-200 bg-[var(--surface-1)] text-center dark:border-neutral-800",
        shape.container,
        size === "compact" ? "px-4 py-5" : "px-5 py-8",
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "flex size-9 items-center justify-center bg-[var(--selected)] text-neutral-600 dark:text-neutral-300",
          shape.item
        )}
      >
        <Icon size={18} strokeWidth={1.5} />
      </span>
      <span className="text-foreground" style={{ fontVariationSettings: fontWeights.semibold }}>
        {title}
      </span>
      {description ? (
        <span className="max-w-[46ch] text-[13px] leading-5 text-muted-foreground">
          {description}
        </span>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}

EmptyState.displayName = "EmptyState";

export { EmptyState };
export type { EmptyStateProps };
