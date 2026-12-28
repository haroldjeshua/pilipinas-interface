import type { ReactNode } from "react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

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
      <SiteFooter />
    </div>
  );
}
