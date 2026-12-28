import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Docs-only composition chrome. Registry components own their visual identity;
// these helpers only repeat the frame, toolbar and control shapes that every
// documentation lab sits inside. Nothing here ships in the registry.

export function LabFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800",
        className
      )}
    >
      {children}
    </div>
  );
}

export function LabToolbar({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 p-4 dark:border-neutral-800 [&>span:first-child]:min-w-0",
        className
      )}
    >
      {children}
    </div>
  );
}

export function LabField({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("flex flex-wrap items-center gap-2", className)}>
      <legend className="sr-only">{label}</legend>
      <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">
        {label}
      </span>
      {children}
    </fieldset>
  );
}

export function LabChip({
  selected,
  className,
  children,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-pressed"> & {
  selected: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex h-8 items-center justify-center gap-1.5 rounded-md border px-2.5 text-[11px] font-medium transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-50",
        selected
          ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
          : "border-neutral-200 text-neutral-600 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function LabReadout({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap justify-between gap-2 border-t border-neutral-200 px-4 py-3 font-mono text-[10px] text-neutral-400 dark:border-neutral-800",
        className
      )}
    >
      {children}
    </div>
  );
}
