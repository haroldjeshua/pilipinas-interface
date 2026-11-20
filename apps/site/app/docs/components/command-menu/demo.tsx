"use client";

import { useMemo, useState } from "react";
import {
  CommandMenu,
  CommandMenuDialog,
  CommandMenuInput,
  CommandMenuList,
  CommandMenuEmpty,
  CommandMenuFooter,
  type CommandMenuItemData,
} from "@/components/ui/command-menu";
import { Button } from "@/components/ui/button";

const ITEMS: CommandMenuItemData[] = [
  { value: "color", label: "Colors", group: "Foundation", keywords: ["palette", "tokens"] },
  { value: "type", label: "Typography", group: "Foundation", keywords: ["fonts", "scale"] },
  { value: "button", label: "Button", group: "Components", keywords: ["action", "cta"] },
  { value: "select", label: "Select", group: "Components", keywords: ["choice", "dropdown"] },
];

export function CommandMenuDemo() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState("nothing yet");
  const items = useMemo(() => ITEMS, []);

  return (
    <div className="not-typeset w-full">
      <div className="flex flex-wrap items-center gap-3">
        <Button size="compact" onClick={() => setOpen(true)}>Open palette</Button>
        <span className="font-mono text-[11px] text-neutral-500">picked: {picked}</span>
      </div>
      <CommandMenuDialog
        open={open}
        onOpenChange={setOpen}
        shortcut={null}
        title="Example palette"
        description="Find a documentation page"
      >
        <CommandMenu items={items} onSelect={(item) => setPicked(item.label)}>
          <CommandMenuInput placeholder="Search the example pages…" />
          <CommandMenuEmpty>No example matches.</CommandMenuEmpty>
          <CommandMenuList />
          <CommandMenuFooter />
        </CommandMenu>
      </CommandMenuDialog>
    </div>
  );
}
