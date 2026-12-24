"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandMenu,
  CommandMenuDialog,
  CommandMenuEmpty,
  CommandMenuFooter,
  CommandMenuInput,
  CommandMenuList,
  type CommandMenuItemData,
} from "@/components/ui/command-menu";
import { SEARCH_INDEX } from "@/lib/search-index";

/**
 * Site search on the shared CommandMenu primitive. One dialog instance,
 * opened by the header button or Ctrl/Cmd+K (the dialog binds the combo).
 * Fluid highlight, grouping and keyboard movement come from the primitive.
 */
export function SearchCommand() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const items = useMemo<readonly CommandMenuItemData[]>(
    () =>
      SEARCH_INDEX.map((entry, index) => ({
        value: `${entry.href}#${index}`,
        label: entry.title,
        description: entry.note,
        group: entry.group,
        keywords: entry.keywords.split(/\s+/).filter(Boolean),
        onSelect: () => {
          if (entry.external) {
            window.open(entry.href, "_blank", "noopener,noreferrer");
          } else {
            router.push(entry.href);
          }
        },
      })),
    [router],
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="flex items-center gap-2 text-[13px] text-[var(--op-graphite)] outline-none transition-colors duration-150 hover:text-[var(--op-ink)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
      >
        <span aria-hidden>⌕</span>
        <span>Search</span>
        <kbd
          data-op-mono
          className="hidden border border-[var(--op-line)] px-1.5 py-0.5 text-[9px] text-[var(--op-graphite)] sm:inline-block"
        >
          Ctrl K
        </kbd>
      </button>

      <CommandMenuDialog
        open={open}
        onOpenChange={setOpen}
        shortcut="mod+k"
        backdrop="blur"
        title="Search"
        description="Search pages, announcements and issuances"
      >
        <CommandMenu items={items}>
          <CommandMenuInput placeholder="Search the site…" />
          <CommandMenuEmpty>No matches on this site.</CommandMenuEmpty>
          <CommandMenuList />
          <CommandMenuFooter />
        </CommandMenu>
      </CommandMenuDialog>
    </>
  );
}
