"use client";

// ---------------------------------------------------------------------------
// One wrapper for the whole system. Put it near the root, once, and every
// component follows the same four settings:
//
//   - motion: MotionConfig reducedMotion="user", so the OS "reduce motion"
//     setting drops transform and layout animations. Fades stay, since they
//     carry meaning.
//   - shape: rounded, pill or sharp corners (ShapeProvider).
//   - size: the 36px default step or the 28px compact one (SizeProvider).
//   - icons: HugeIcons for every component that reads from the slot map.
//
// Theme itself is handled by a tiny inline bootstrap in app/layout.tsx that
// sets the `.dark` class before paint, and by ThemeToggle, which uses
// `useSyncExternalStore` against `documentElement.classList` to stay honest
// on either mode. No library between the user and the CSS.
// ---------------------------------------------------------------------------

import type { ReactNode } from "react";
import { FluidProvider } from "@/lib/fluid-provider";
import { hugeiconsIcons } from "@/lib/icons-hugeicons";

export function Providers({ children }: { children: ReactNode }) {
  return <FluidProvider icons={hugeiconsIcons}>{children}</FluidProvider>;
}
