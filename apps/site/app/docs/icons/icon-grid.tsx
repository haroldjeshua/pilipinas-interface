"use client";

import { defaultIcons, type IconName } from "@/lib/icon-context";

export function IconGrid() {
  const entries = Object.entries(defaultIcons) as [IconName, (typeof defaultIcons)[IconName]][];
  return (
    <div className="not-typeset my-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
      {entries.map(([name, Icon]) => (
        <div
          key={name}
          className="flex flex-col items-center gap-1.5 rounded-md border border-neutral-200 px-2 py-3 dark:border-neutral-800"
          aria-label={name}
          title={name}
        >
          <Icon size={16} strokeWidth={1.5} aria-hidden />
          <span className="font-mono text-[9px] leading-tight text-neutral-500 text-center">{name}</span>
        </div>
      ))}
    </div>
  );
}
