"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { RootProvider } from "fumadocs-ui/provider/next";

function ThemeSync() {
  useEffect(() => {
    const html = document.documentElement;
    const sync = () => {
      const isDark = html.classList.contains("dark");
      html.setAttribute("data-ph-theme", isDark ? "dark" : "light");
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ defaultTheme: "light" }}>
      <ThemeSync />
      {children}
    </RootProvider>
  );
}
