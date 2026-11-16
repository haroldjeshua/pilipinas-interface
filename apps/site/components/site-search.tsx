"use client";

import { useState } from "react";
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
import { KeyCaps } from "@/lib/key-cap";

const pages: readonly CommandMenuItemData[] = [
  { value: "/", label: "Home", description: "Overview and highlights", group: "Pages", keywords: ["overview", "landing"] },
  { value: "/docs/get-started", label: "Get Started", description: "Install the CLI and your first component", group: "Pages", keywords: ["install", "shadcn", "setup"] },
  { value: "/docs/foundation", label: "Foundation", description: "Surfaces, type scale and motion", group: "Pages", keywords: ["surfaces", "colors", "typography", "motion"] },
  { value: "/docs/components/button", label: "Button", description: "Variants, sizes, press behavior", group: "Components", keywords: ["cta", "action"] },
  { value: "/docs/components/field", label: "Text Field", description: "Label, helper, error contract", group: "Components", keywords: ["input", "form", "label"] },
  { value: "/docs/components/combobox", label: "Combobox", description: "Type to filter, keyboard highlight", group: "Components", keywords: ["filter", "select", "search"] },
];

export function SiteSearch() {
  const router = useRouter();
  const icons = useIcons();
  const SearchIcon = icons.search;
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search documentation"
        className="flex h-8 items-center gap-2 rounded-md border border-neutral-200 px-2 text-[12px] text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none dark:border-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-100"
      >
        <SearchIcon size={14} strokeWidth={1.5} aria-hidden />
        <span className="hidden sm:inline">Search</span>
        <span className="hidden items-center md:inline-flex">
          <KeyCaps keys="mod+k" />
        </span>
      </button>
      <CommandMenuDialog
        open={open}
        onOpenChange={setOpen}
        shortcut="mod+k"
        title="Search"
        description="Jump to any page in the documentation"
      >
        <CommandMenu
          items={pages}
          onSelect={(item) => router.push(item.value)}
        >
          <CommandMenuInput placeholder="Search the docs…" />
          <CommandMenuEmpty>No page matches that.</CommandMenuEmpty>
          <CommandMenuList />
          <CommandMenuFooter />
        </CommandMenu>
      </CommandMenuDialog>
    </>
  );
}
