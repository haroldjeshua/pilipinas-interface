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
          <SheetTrigger render={<Button size="sm">Open sheet</Button>} />
          <SheetContent size="sm">
            <SheetHeader>
              <SheetTitle>Reference details</SheetTitle>
              <SheetDescription>
                A panel that enters from the {side} edge and keeps the page context visible.
              </SheetDescription>
            </SheetHeader>
            <p className="text-[13px] leading-6 text-muted-foreground">
              Bring one valid ID when you claim the document at the office.
            </p>
            <SheetFooter>
              <SheetClose render={<Button variant="tertiary" size="sm">Close</Button>} />
              <SheetClose render={<Button size="sm">Continue</Button>} />
            </SheetFooter>
          </SheetContent>
        </Sheet>

        <Sheet side={side}>
          <SheetTrigger render={<Button size="sm" variant="secondary">Open inset sheet</Button>} />
          <SheetContent size="sm" presentation="inset">
            <SheetHeader>
              <SheetTitle>Quick note</SheetTitle>
              <SheetDescription>
                Inset presentation floats the panel with space from the viewport edges.
              </SheetDescription>
            </SheetHeader>
            <p className="text-[13px] leading-6 text-muted-foreground">
              The page remains visible around the panel.
            </p>
            <SheetFooter>
              <SheetClose render={<Button size="sm">Done</Button>} />
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
