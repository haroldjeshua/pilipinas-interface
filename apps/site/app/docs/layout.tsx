import type { ReactNode } from "react";
import { DocsSidebar } from "@/components/docs-sidebar";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-[100svh] overflow-hidden bg-[var(--surface-2)] dark:bg-[var(--surface-1)]">
      {/* Docs rail — no divider, shell carries the separation */}
      <aside className="hidden w-[240px] shrink-0 flex-col overflow-y-auto px-3 md:flex">
        <DocsSidebar />
      </aside>

      {/* Document pane: white rounded panel, capped width, centered */}
      <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 outline-none h-full p-2 sm:p-2">
        <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col overflow-y-auto rounded-xl border border-neutral-200 bg-white shadow-[var(--shadow-6)] dark:border-neutral-800 dark:bg-[var(--surface-1)]">
          {children}
        </div>
      </main>
    </div>
  );
}
