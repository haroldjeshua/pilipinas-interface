"use client";

import { useIcons } from "@/lib/icon-context";

/** Icons tile artwork: a small cluster from the slot map, not one search glyph. */
export function DocsIconsTile() {
  const icons = useIcons();
  const items = [icons.search, icons.check, icons.clock, icons.star, icons.calendar];
  return (
    <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-200">
      {items.map((Icon, index) => (
        <span
          key={index}
          className="inline-flex"
          style={index === 1 ? { color: "var(--fluid-accent)" } : undefined}
        >
          <Icon size={22} strokeWidth={1.5} />
        </span>
      ))}
    </div>
  );
}
