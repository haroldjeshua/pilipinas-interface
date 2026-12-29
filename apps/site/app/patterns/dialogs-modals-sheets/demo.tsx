"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger render={<Button>Open dialog</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit contact number</DialogTitle>
          <DialogDescription>Update the mobile number used for application updates.</DialogDescription>
        </DialogHeader>
        <div className="text-[13px] text-muted-foreground">Form content goes here.</div>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">Cancel</Button>} />
          <DialogClose render={<Button>Save</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AlertDialogExample() {
  const [open, setOpen] = useState(false);
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button variant="destructive">Delete record</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this record?</AlertDialogTitle>
          <AlertDialogDescription>
            The application record will be removed permanently. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel render={<Button variant="secondary">Cancel</Button>} />
          <AlertDialogAction render={<Button variant="destructive">Delete record</Button>} onClick={() => setOpen(false)} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function BottomSheetExample() {
  return (
    <Sheet side="bottom">
      <SheetTrigger render={<Button variant="secondary">Open bottom sheet</Button>} />
      <SheetContent size="md">
        <SheetHeader>
          <SheetTitle>Filter applications</SheetTitle>
          <SheetDescription>Choose the status you want to see.</SheetDescription>
        </SheetHeader>
        <div className="text-[13px] text-muted-foreground">Filter controls go here.</div>
        <SheetFooter>
          <SheetClose render={<Button>Apply</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function SideSheetExample() {
  return (
    <Sheet side="right">
      <SheetTrigger render={<Button variant="secondary">Open side sheet</Button>} />
      <SheetContent size="lg">
        <SheetHeader>
          <SheetTitle>Application details</SheetTitle>
          <SheetDescription>Review the record without leaving the list.</SheetDescription>
        </SheetHeader>
        <div className="space-y-2 text-[13px] text-muted-foreground">
          <p>Reference: APP-2026-00142</p>
          <p>Status: Under review</p>
          <p>Submitted: 2026-03-12</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function InsetSheetExample() {
  return (
    <Sheet side="right">
      <SheetTrigger render={<Button variant="secondary">Open inset sheet</Button>} />
      <SheetContent size="md" presentation="inset">
        <SheetHeader>
          <SheetTitle>Quick note</SheetTitle>
          <SheetDescription>A floating panel with space around the edges.</SheetDescription>
        </SheetHeader>
        <div className="text-[13px] text-muted-foreground">Context stays visible behind the panel.</div>
      </SheetContent>
    </Sheet>
  );
}

export function FullscreenDialogExample() {
  return (
    <Dialog>
      <DialogTrigger render={<Button>Open full-screen dialog</Button>} />
      <DialogContent presentation="fullscreen">
        <DialogHeader>
          <DialogTitle>Review application</DialogTitle>
          <DialogDescription>Use the full screen when the task needs room but should stay in an overlay flow.</DialogDescription>
        </DialogHeader>
        <div className="flex-1 text-[13px] text-muted-foreground">A larger workflow can live here.</div>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">Close</Button>} />
          <DialogClose render={<Button>Submit review</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
