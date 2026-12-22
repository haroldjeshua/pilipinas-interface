"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { id: "existing", label: "Existing project", note: "shadcn already set up" },
  { id: "new", label: "New project", note: "start from zero" },
  { id: "manual", label: "Manual copy", note: "files by hand" },
] as const;

type OptionId = (typeof OPTIONS)[number]["id"];

/** Switchable starting points for installation. Panels are server-rendered children. */
export function StartingPoints({
  existing,
  fresh,
  manual,
}: {
  existing: ReactNode;
  fresh: ReactNode;
  manual: ReactNode;
}) {
  const [active, setActive] = useState<OptionId>("existing");
  const panels: Record<OptionId, ReactNode> = { existing, new: fresh, manual };

  return (
    <div className="not-typeset">
      <div role="group" aria-label="Choose your starting point" className="flex flex-wrap gap-2">
        {OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={active === option.id}
            onClick={() => setActive(option.id)}
            className={cn(
              "min-h-11 rounded-xl px-4 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:min-h-0",
              active === option.id
                ? "bg-neutral-900 text-neutral-50 dark:bg-neutral-100 dark:text-neutral-900"
                : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700 dark:hover:text-neutral-50"
            )}
          >
            <span className="block text-[13px] font-semibold">{option.label}</span>
            <span
              className={cn(
                "block text-[11px]",
                active === option.id ? "opacity-70" : "text-neutral-400 dark:text-neutral-500"
              )}
            >
              {option.note}
            </span>
          </button>
        ))}
      </div>
      <div key={active} className="pt-2">
        {panels[active]}
      </div>
    </div>
  );
}
