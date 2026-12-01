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
//   - icons: Keyline for every component that reads from the slot map.
//
// PreferencesProvider reads stored settings after hydration and keeps the DOM
// tokens in sync. No inline script is rendered inside the React tree.
// ---------------------------------------------------------------------------

import type { ReactNode } from "react";
import { FluidProvider } from "@/lib/fluid-provider";
import { PreferencesProvider } from "@/lib/preferences-context";
import { PreferencesUIProvider } from "@/components/preferences-menu";
import { keylineIcons } from "@/lib/icons-keyline";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <FluidProvider icons={keylineIcons}>
      <PreferencesProvider>
        <PreferencesUIProvider>{children}</PreferencesUIProvider>
      </PreferencesProvider>
    </FluidProvider>
  );
}
