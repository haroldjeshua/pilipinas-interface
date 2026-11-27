import { cn } from "@/lib/utils";

/** Shared vocabulary for Dialog and Sheet. Each component renders its own
 *  backdrop element; only the treatment classes live here. */
export type OverlayBackdrop = "scrim" | "blur" | "transparent" | "none";

export function overlayBackdropClass(treatment: OverlayBackdrop, scoped = false) {
  return cn(
    scoped ? "absolute" : "fixed",
    "inset-0 z-[var(--z-overlay,40)]",
    treatment === "scrim" && "bg-black/40 dark:bg-black/80",
    treatment === "blur" && "bg-black/25 backdrop-blur-sm dark:bg-black/50",
    treatment === "transparent" && "bg-transparent"
  );
}
