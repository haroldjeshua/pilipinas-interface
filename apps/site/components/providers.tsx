"use client";

import { ThemeProvider } from "next-themes";
import { FluidProvider } from "@/lib/fluid-provider";
import { hugeiconsIcons } from "@/lib/icons-hugeicons";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <FluidProvider icons={hugeiconsIcons}>{children}</FluidProvider>
    </ThemeProvider>
  );
}
