"use client";

import { useIcons } from "@/lib/icon-context";

/** Preview tile for Icons on the /docs index. Renders six slots from the shared icon context. */
export function IconsTile() {
  const icons = useIcons();
  const slots = ["search", "bell", "file", "check", "users", "settings"] as const;
  return (
    <div className="flex h-28 items-center justify-center gap-5 text-neutral-700 dark:text-neutral-200">
      {slots.map((slot) => {
        const Icon = icons[slot];
        return <Icon key={slot} size={22} strokeWidth={1.6} aria-hidden />;
      })}
    </div>
  );
}
