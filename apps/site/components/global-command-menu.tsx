"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandMenu,
  CommandMenuDialog,
  CommandMenuInput,
  CommandMenuList,
  CommandMenuEmpty,
  CommandMenuFooter,
  type CommandMenuItemData,
} from "@/components/ui/command-menu";
import { useIcons } from "@/lib/icon-context";
import { pages, OPEN_COMMAND_MENU_EVENT } from "@/lib/search-pages";

/**
 * The one command palette for the whole site, mounted once at the root.
 * Opens on ⌘K / Ctrl+K (CommandMenuDialog's built-in shortcut) or by any
 * trigger dispatching OPEN_COMMAND_MENU_EVENT. One instance, one combo
 * binding — every page gets the same palette.
 */
export function GlobalCommandMenu() {
  const router = useRouter();
  const icons = useIcons();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_COMMAND_MENU_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_COMMAND_MENU_EVENT, onOpen);
  }, []);

  const items = useMemo<readonly CommandMenuItemData[]>(
    () =>
      pages.map(({ iconKey, ...page }) => ({
        ...page,
        icon: iconKey ? icons[iconKey as keyof typeof icons] : undefined,
      })),
    [icons],
  );

  return (
    <CommandMenuDialog
      open={open}
      onOpenChange={setOpen}
      shortcut="mod+k"
      title="Search"
      description="Jump anywhere on the site"
    >
      <CommandMenu items={items} onSelect={(item) => router.push(item.value)}>
        <CommandMenuInput placeholder="Search the site…" />
        <CommandMenuEmpty>No page matches that.</CommandMenuEmpty>
        <CommandMenuList />
        <CommandMenuFooter />
      </CommandMenu>
    </CommandMenuDialog>
  );
}
