"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { useIcons } from "@/lib/icon-context";

type ThemePref = "light" | "dark" | "system";

const options: { value: ThemePref; icon: "sun" | "moon" | "monitor"; label: string }[] = [
  { value: "light", icon: "sun", label: "Light theme" },
  { value: "dark", icon: "moon", label: "Dark theme" },
  { value: "system", icon: "monitor", label: "System theme" },
];

function systemIsDark() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

export function DocsThemeSegment() {
  const { setTheme } = useTheme();
  const icons = useIcons();

  const stored = useSyncExternalStore(
    subscribe,
    () => (localStorage.getItem("theme") as ThemePref | null) ?? "system",
    () => "system",
  );

  function apply(pref: ThemePref) {
    const isDark = pref === "dark" || (pref === "system" && systemIsDark());
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.setProperty("color-scheme", isDark ? "dark" : "light");
    try {
      localStorage.setItem("theme", pref);
    } catch {
      // private mode — the in-memory class still works
    }
    setTheme(pref);
  }

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="inline-flex items-center gap-0.5 rounded-md border border-neutral-200 bg-neutral-50 p-1 dark:border-neutral-800 dark:bg-neutral-900/60"
    >
      {options.map((option) => {
        const Icon = icons[option.icon];
        const active = stored === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={option.label}
            title={option.label}
            onClick={() => apply(option.value)}
            className={
              active
                ? "flex size-7 items-center justify-center rounded-sm bg-white text-neutral-900 shadow-sm ring-1 ring-neutral-200 transition-colors dark:bg-neutral-800 dark:text-neutral-100 dark:ring-neutral-700"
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
