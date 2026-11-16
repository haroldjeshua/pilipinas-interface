"use client";

import { ThemeProvider } from "next-themes";
import { FluidProvider } from "@/lib/fluid-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <FluidProvider>{children}</FluidProvider>
    </ThemeProvider>
  );
}
