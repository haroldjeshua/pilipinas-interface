"use client";

import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";

type Backdrop = "scrim" | "blur" | "transparent" | "none";

/** Opens over the page, not inside the specimen, so the treatment can be
 *  judged against the real chrome. The specimen only holds the controls. */
export function DialogDemo() {
  const [backdrop, setBackdrop] = useState<Backdrop>("scrim");

  return (
    <div className="not-typeset flex w-full flex-wrap items-center gap-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
      <SegmentedControl
        label="Backdrop treatment"
        options={[
          { value: "scrim", label: "Scrim" },
          { value: "blur", label: "Blur" },
          { value: "transparent", label: "Clear" },
          { value: "none", label: "None" },
        ]}
        value={backdrop}
        onChange={(value) => setBackdrop(value as Backdrop)}
      />
      <Dialog>
        <DialogTrigger render={<Button size="compact">Request a document</Button>} />
        <DialogContent size="sm" backdrop={backdrop}>
          <DialogHeader>
            <DialogTitle>Request a document</DialogTitle>
            <DialogDescription>
              We will create a reference number. You can review the details before submitting.
            </DialogDescription>
          </DialogHeader>
          <p className="m-0 text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
            Bring one valid ID when you claim it at the office.
          </p>
          <DialogFooter>
            <DialogClose render={<Button variant="tertiary" size="compact">Cancel</Button>} />
            <DialogClose render={<Button size="compact">Continue</Button>} />
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p className="w-full font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
        The dialog covers the page. Escape and outside press return focus here.
      </p>
    </div>
  );
}
