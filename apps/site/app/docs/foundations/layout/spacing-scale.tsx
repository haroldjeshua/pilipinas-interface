"use client";

import { useEffect, useRef, useState } from "react";
import { LabFrame, LabReadout } from "@/components/docs-lab";
import { usePreferences } from "@/lib/preferences-context";
import { cn } from "@/lib/utils";

const STEPS = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32] as const;

const DENSITY_BASE = [
  { value: "compact", label: "Compact", base: 3.5, factor: "0.875" },
  { value: "default", label: "Default", base: 4, factor: "1" },
  { value: "spacious", label: "Spacious", base: 4.5, factor: "1.125" },
] as const;

function copy(text: string) {
  try {
    void navigator.clipboard?.writeText(text).catch(() => {});
  } catch {
    // the utility is visible on the tile; the clipboard is only a convenience
  }
}

/** The spacing base as a copyable ruler. Every bar is a real multiple of
 *  --spacing, so changing density or text size in the header moves the whole
 *  scale without a reload. */
export function SpacingScale() {
  const { preferences } = usePreferences();
  const probe = useRef<HTMLSpanElement>(null);
  const [base, setBase] = useState(4);
  const [copied, setCopied] = useState<number | null>(null);

  useEffect(() => {
    const el = probe.current;
    if (el) setBase(el.getBoundingClientRect().width || 4);
  }, [preferences.density, preferences.textSize]);

  useEffect(() => {
    if (copied === null) return;
    const timer = setTimeout(() => setCopied(null), 1200);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <LabFrame>
      <span
        ref={probe}
        aria-hidden
        className="pointer-events-none absolute h-0"
        style={{ width: "var(--spacing)", visibility: "hidden" }}
      />
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          Spacing ruler · click a step to copy
        </p>
        <p className="m-0 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
          --spacing = {base.toFixed(2)}px · density {preferences.density}
        </p>
      </div>

      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
          {STEPS.map((step) => (
            <button
              key={step}
              type="button"
              onClick={() => {
                copy(`p-${step}`);
                setCopied(step);
              }}
              title={`Copy p-${step}`}
              className="group flex min-w-0 flex-col items-start gap-2 rounded-xl border border-neutral-200 p-3 text-left transition-[transform,box-shadow] duration-150 ease-out active:scale-[0.98] hover:shadow-[var(--shadow-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800"
            >
              <span className="flex h-6 w-full items-end">
                <span
                  aria-hidden
                  className="block h-3 max-w-full rounded-sm bg-neutral-900 transition-[width] duration-150 ease-out dark:bg-neutral-100"
                  style={{ width: `calc(var(--spacing) * ${step})` }}
                />
              </span>
              <span className="font-mono text-[11px] font-medium text-neutral-800 dark:text-neutral-200">
                p-{step}
              </span>
              <span className="font-mono text-[10px] text-neutral-400">
                {copied === step ? "Copied" : `${step} × base · ${(base * step).toFixed(1)}px`}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-3">
          {[
            {
              label: "Icon gap",
              gap: "gap-1",
              note: "One unit. A glyph to its label.",
              cells: ["size-6", "size-6"],
              col: false,
            },
            {
              label: "Control cluster",
              gap: "gap-2",
              note: "Two units. Buttons in one row.",
              cells: ["h-6 w-12", "h-6 w-12", "h-6 w-12"],
              col: false,
            },
            {
              label: "Form block",
              gap: "gap-4",
              note: "Four units. A group of fields.",
              cells: ["h-5 w-full", "h-5 w-full"],
              col: true,
            },
          ].map((group) => (
            <div
              key={group.label}
              className="rounded-xl border border-neutral-200 p-3 dark:border-neutral-800"
            >
              <p className="m-0 text-[12px] font-semibold text-neutral-900 dark:text-neutral-100">
                {group.label}
              </p>
              <p className="m-0 mt-0.5 text-[10px] leading-4 text-neutral-500">
                {group.note}
              </p>
              <div
                className={cn(
                  "mt-3 flex items-center",
                  group.col && "flex-col items-stretch",
                  group.gap
                )}
                aria-hidden
              >
                {group.cells.map((cell, index) => (
                  <span
                    key={index}
                    className={cn(
                      "rounded-sm border border-neutral-300 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800",
                      cell
                    )}
                  />
                ))}
              </div>
              <p className="m-0 mt-2 font-mono text-[10px] text-neutral-400">{group.gap}</p>
            </div>
          ))}
        </div>
      </div>

      <LabReadout>
        {DENSITY_BASE.map((item) => (
          <span
            key={item.value}
            className={cn(
              "flex items-center gap-1.5",
              preferences.density === item.value
                ? "text-neutral-700 dark:text-neutral-200"
                : "opacity-60"
            )}
          >
            <span
              aria-hidden
              className="inline-block h-1.5 rounded-full bg-neutral-900 dark:bg-neutral-100"
              style={{ width: `${item.base * 6}px` }}
            />
            {item.label} {item.base}px · ×{item.factor}
          </span>
        ))}
      </LabReadout>
    </LabFrame>
  );
}
