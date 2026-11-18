"use client";

import { useIcons } from "@/lib/icon-context";
import { KeyCaps } from "@/lib/key-cap";
import { openCommandMenu } from "@/lib/search-pages";

/** How every search affordance on the site opens the one global palette. */
export function CommandMenuTrigger({ label = "Search" }: { label?: string }) {
  const icons = useIcons();
  const SearchIcon = icons.search;

  return (
    <button
      type="button"
      onClick={openCommandMenu}
      aria-label="Search the site"
      className="flex h-8 w-full items-center justify-between rounded-md border border-neutral-200 bg-neutral-50 px-2 text-[12px] text-neutral-500 transition-colors hover:bg-neutral-100 focus-visible:outline-none dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400 dark:hover:bg-neutral-800"
    >
      <span className="flex items-center gap-2">
        <SearchIcon size={13} strokeWidth={1.5} aria-hidden />
        {label}
      </span>
      <KeyCaps keys="⌘+K" />
    </button>
  );
}
