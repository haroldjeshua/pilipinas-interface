"use client";

import { useLayoutEffect, useRef, useState } from "react";

type CloseActions = { close: () => void };

/**
 * Base UI unmounts a closing popup once the animations it can detect on the
 * popup element end. It misses the Motion exit spring, which it cuts.
 * A close that calls preventUnmountOnClose() in onOpenChange stays mounted
 * until the content calls actionsRef.unmount(). A close made by setting
 * `open` never reaches onOpenChange, so the root stays open until that close
 * is replayed through actionsRef.close(), which does.
 *
 * The action type is a parameter because each Base UI primitive names its own
 * actions object; only `close` is needed here.
 */
export function usePopupExit<A extends CloseActions>(
  open: boolean,
  setOpen: (open: boolean) => void,
) {
  const actionsRef = useRef<A | null>(null);
  const [rootOpen, setRootOpen] = useState(open);
  if (open && !rootOpen) setRootOpen(true);
  useLayoutEffect(() => {
    if (open || !rootOpen) return;
    // The root fills actionsRef before this effect runs; without it, close
    // straight away rather than stay open.
    if (actionsRef.current) actionsRef.current.close();
    else setRootOpen(false);
  }, [open, rootOpen]);
  const onOpenChange = (
    next: boolean,
    details: { preventUnmountOnClose: () => void },
  ) => {
    if (!next) {
      details.preventUnmountOnClose();
      setRootOpen(false);
    }
    // A replayed close finds `open` already false: nothing to report.
    if (next !== open) setOpen(next);
  };
  return { actionsRef, rootOpen: open || rootOpen, onOpenChange };
}
