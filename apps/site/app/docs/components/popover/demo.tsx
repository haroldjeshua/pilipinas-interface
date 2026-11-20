"use client";

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
  PopoverClose,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function PopoverDemo() {
  return (
    <div className="not-typeset flex flex-wrap items-center gap-3">
      <Popover>
        <PopoverTrigger render={<Button variant="tertiary" size="compact">Open popover</Button>} />
        <PopoverContent side="bottom" align="start">
          <PopoverTitle>Find a reference</PopoverTitle>
          <PopoverDescription>
            Enter the number printed on your receipt. It stays on this device.
          </PopoverDescription>
          <Input aria-label="Reference number" placeholder="2026-0271-8891" className="mt-3" />
          <div className="mt-3 flex gap-2">
            <PopoverClose render={<Button size="compact">Look up</Button>} />
            <PopoverClose render={<Button variant="ghost" size="compact">Cancel</Button>} />
          </div>
        </PopoverContent>
      </Popover>
      <span className="text-[12px] text-neutral-500">Anchored to the trigger, never a modal.</span>
    </div>
  );
}
