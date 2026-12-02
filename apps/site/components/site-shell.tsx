import type { ReactNode } from "react";
import { SiteNav } from "@/components/site-nav";

/**
 * Standalone top-level chrome: pill nav up top, scrolling page below.
 * /docs keeps DocsShell instead; this is the chrome for Patterns,
 * Implementation, Research and other marketing-shaped routes.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-[var(--surface-1)] font-sans text-neutral-900 antialiased dark:text-neutral-100">
      <SiteNav />
      <main id="main-content" className="min-w-0 flex-1">
        {children}
      </main>
      <footer className="flex items-center justify-center border-t border-neutral-200/70 px-6 py-5 text-[12px] text-neutral-500 dark:border-neutral-800/70 dark:text-neutral-400">
        Pilipinas Interface · Open source · MIT
      </footer>
    </div>
  );
}
