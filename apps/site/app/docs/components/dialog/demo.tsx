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

/** Scoped to a bounded preview using the documented container prop, so the
 *  example does not cover the whole documentation page. */
export function DialogDemo() {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <div
      ref={setContainer}
      className="not-typeset relative min-h-64 overflow-hidden rounded-xl border border-neutral-200 p-5 dark:border-neutral-800"
    >
      <p className="m-0 max-w-sm text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
        A confirmation dialog should interrupt only the task that needs it. This preview scopes the
        overlay to the panel instead of the viewport.
      </p>
      <div className="mt-4">
        <Dialog modal={false}>
          <DialogTrigger render={<Button size="compact">Request a document</Button>} />
          <DialogContent size="sm" container={container} position="top">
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
      </div>
    </div>
  );
}
