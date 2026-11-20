"use client";

import { useIcons } from "@/lib/icon-context";
import { usePreferences } from "@/lib/preferences-context";
import type { Appearance } from "@/lib/preferences";

const options: { value: Appearance; icon: "sun" | "moon" | "monitor"; label: string }[] = [
  { value: "light", icon: "sun", label: "Light theme" },
  { value: "dark", icon: "moon", label: "Dark theme" },
  { value: "system", icon: "monitor", label: "System theme" },
];

/**
 * Appearance-only control for the docs sidebar and mobile menu. It reads and
 * writes the same persisted preference as the full preferences menu, so the
 * two controls can never disagree.
 */
export function DocsThemeSegment() {
  const icons = useIcons();
  const { preferences, setPreference } = usePreferences();

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="inline-flex items-center gap-0.5 rounded-md border border-neutral-200 bg-neutral-50 p-1 dark:border-neutral-800 dark:bg-neutral-900/60"
    >
      {options.map((option) => {
        const Icon = icons[option.icon];
        const active = preferences.appearance === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={option.label}
            title={option.label}
            onClick={() => setPreference("appearance", option.value)}
            className={
              active
                ? "flex size-7 items-center justify-center rounded-sm bg-neutral-900 text-neutral-50 transition-colors dark:bg-neutral-100 dark:text-neutral-900"
                : "flex size-7 items-center justify-center rounded-sm text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-100"
            }
          >
            <Icon size={14} strokeWidth={1.5} aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
