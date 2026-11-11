"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const surfaces = [
  { name: "Base", token: "--ph-surface-base" },
  { name: "Subtle", token: "--ph-surface-subtle" },
  { name: "Muted", token: "--ph-surface-muted" },
  { name: "Overlay", token: "--ph-surface-overlay" },
];

export default function TokenPalettePreview() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Theme state is unavailable until the client mounts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div className="not-prose my-8 overflow-hidden border border-[var(--site-line)] bg-[var(--site-paper-raised)]">
      <div className="flex min-h-11 items-center justify-between border-b border-[var(--site-line)] px-4">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.13em] text-[var(--site-ink-secondary)]">
          Semantic surface scale
        </span>
        <button
          type="button"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="min-h-11 px-2 text-xs font-medium text-[var(--site-ink-secondary)] transition-colors hover:text-[var(--site-ink)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ph-border-focus)]"
        >
          {mounted ? (isDark ? "Use light" : "Use dark") : "Theme"}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4">
        {surfaces.map((surface, index) => (
          <div
            key={surface.token}
            className="border-e border-b border-[var(--site-line)] p-3 last:border-e-0 sm:p-4"
          >
            <div
              className="aspect-[4/3] border border-black/10 dark:border-white/10"
              style={{ background: `var(${surface.token})` }}
            />
            <div className="mt-3 flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium">{surface.name}</p>
                <code className="mt-1 block text-[0.62rem] text-[var(--site-ink-tertiary)]">
                  {surface.token}
                </code>
              </div>
              <span className="font-mono text-[0.62rem] text-[var(--site-ink-tertiary)]">
                0{index}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
