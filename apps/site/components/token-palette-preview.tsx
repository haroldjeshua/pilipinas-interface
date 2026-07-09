"use client";

import { useTheme } from "next-themes";
import { useCallback, useEffect, useState } from "react";

const swatches = [
  { name: "Brand", light: "#2563eb", dark: "#3b82f6" },
  { name: "Surface", light: "#ffffff", dark: "#0a0a0a" },
  { name: "Text", light: "#171717", dark: "#fafafa" },
  { name: "Border", light: "#e5e5e5", dark: "#404040" },
  { name: "Success", light: "#22c55e", dark: "#22c55e" },
  { name: "Warning", light: "#eab308", dark: "#eab308" },
  { name: "Error", light: "#ef4444", dark: "#ef4444" },
  { name: "Info", light: "#3b82f6", dark: "#3b82f6" },
];

export default function TokenPalettePreview() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const toggle = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  if (!mounted) return <div className="h-16" />;

  const isDark = theme === "dark";

  return (
    <div className="not-prose rounded-xl border border-border-subtle overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-surface-muted border-b border-border-subtle">
        <span className="text-xs font-medium text-text-tertiary uppercase tracking-wider">
          Semantic Tokens
        </span>
        <button
          onClick={toggle}
          className="text-xs text-text-secondary hover:text-text-primary transition-colors"
        >
          {isDark ? "Light mode" : "Dark mode"}
        </button>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-8 divide-x divide-border-subtle">
        {swatches.map((s) => (
          <div key={s.name} className="flex flex-col items-center gap-1.5 px-2 py-4">
            <div
              className="size-8 sm:size-10 rounded-lg border border-border-subtle shadow-xs"
              style={{ backgroundColor: isDark ? s.dark : s.light }}
            />
            <span className="text-[10px] font-medium text-text-tertiary text-center leading-tight">
              {s.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
