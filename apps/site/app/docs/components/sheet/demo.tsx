"use client";

import { useState } from "react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";

type Side = "bottom" | "top" | "left" | "right";

export function SheetDemo() {
  const [side, setSide] = useState<Side>("right");
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <div className="not-typeset flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <SegmentedControl
          label="Sheet side"
          options={[
            { value: "bottom", label: "Bottom" },
            { value: "top", label: "Top" },
            { value: "left", label: "Left" },
            { value: "right", label: "Right" },
          ]}
          value={side}
          onChange={(value) => setSide(value as Side)}
        />
        <Sheet side={side}>
          <SheetTrigger render={<Button size="compact">Open side sheet</Button>} />
          <SheetContent size="sm">
            <SheetHeader>
              <SheetTitle>Reference details</SheetTitle>
              <SheetDescription>
                A panel that enters from the {side} edge and keeps the page context visible.
              </SheetDescription>
            </SheetHeader>
            <p className="text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
              Bring one valid ID when you claim the document at the office.
            </p>
            <SheetFooter>
              <SheetClose render={<Button variant="tertiary" size="compact">Close</Button>} />
              <SheetClose render={<Button size="compact">Continue</Button>} />
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      <div
        ref={setContainer}
        className="relative min-h-52 overflow-hidden rounded-xl border border-neutral-200 p-5 dark:border-neutral-800"
      >
        <p className="m-0 max-w-sm text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
          Inset sheets stay inside this panel. The backdrop and panel are scoped to the container.
        </p>
        <div className="mt-3">
          <Sheet side="bottom">
            <SheetTrigger render={<Button size="compact" variant="tertiary">Open inset sheet</Button>} />
            <SheetContent container={container} size="180px" backdrop="transparent">
              <SheetHeader>
                <SheetTitle>Quick filters</SheetTitle>
                <SheetDescription>Scoped to this preview, not the viewport.</SheetDescription>
              </SheetHeader>
              <SheetFooter>
                <SheetClose render={<Button size="compact">Done</Button>} />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
