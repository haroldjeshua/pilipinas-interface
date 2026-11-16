"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { useIcons } from "@/lib/icon-context";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  const { setTheme } = useTheme();
  const icons = useIcons();
  const MoonIcon = icons.moon;
  const SunIcon = icons.sun;
  const isDark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => null,
  );

  if (isDark === null) {
    return <button aria-hidden="true" className="size-8" tabIndex={-1} />;
  }

  function toggle() {
    const next = isDark ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.setProperty("color-scheme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // private mode — fine, next-themes will re-derive from system
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="flex size-8 items-center justify-center rounded-md text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none dark:text-neutral-400 dark:hover:text-neutral-100"
    >
      {isDark ? <SunIcon size={16} strokeWidth={1.5} className="size-4" /> : <MoonIcon size={16} strokeWidth={1.5} className="size-4" />}
    </button>
  );
}
