"use client";

// ---------------------------------------------------------------------------
// One wrapper for the whole system. Put it near the root, once, and every
// component follows the same settings:
//
//   - motion: MotionConfig reducedMotion="user", so the OS "reduce motion"
//     setting drops transform and layout animations. Fades stay, since they
//     carry meaning.
//   - preferences: one persisted object (appearance, density, shape, accent,
//     text size, direction) bridged into the DOM tokens and the shape/size
//     contexts below. PreferencesProvider sits inside FluidProvider so it can
//     drive setShape() and setSize() directly.
//   - shape: rounded, pill or sharp corners (ShapeProvider).
//   - size: the 36px default step or the 28px compact one (SizeProvider).
//   - icons: HugeIcons for every component that reads from the slot map.
//
// Theme is painted by a tiny inline bootstrap in app/layout.tsx before first
// paint, then kept in sync by PreferencesProvider. No library between the
// user and the CSS.
// ---------------------------------------------------------------------------

import type { ReactNode } from "react";
import { FluidProvider } from "@/lib/fluid-provider";
import { PreferencesProvider } from "@/lib/preferences-context";
import { PreferencesUIProvider } from "@/components/preferences-menu";
import { hugeiconsIcons } from "@/lib/icons-hugeicons";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <FluidProvider icons={hugeiconsIcons}>
      <PreferencesProvider>
        <PreferencesUIProvider>{children}</PreferencesUIProvider>
      </PreferencesProvider>
    </FluidProvider>
  );
}
