"use client";

import { Tooltip, TooltipGroup, TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

export function TooltipDemo() {
  return (
    <TooltipProvider>
      <div className="not-typeset flex flex-wrap items-center gap-2">
        <TooltipGroup>
          <Tooltip content="Copy the reference number" shortcut="⌘C">
            <Button variant="tertiary" size="compact">Copy</Button>
          </Tooltip>
          <Tooltip content="Opens the full schedule" side="bottom">
            <Button variant="tertiary" size="compact">Schedule</Button>
          </Tooltip>
          <Tooltip content="Saves a draft on this device" side="right">
            <Button variant="tertiary" size="compact">Save</Button>
          </Tooltip>
        </TooltipGroup>
      </div>
    </TooltipProvider>
  );
}
