import type { ReactNode } from "react";
import { DocsSidebar } from "@/components/docs-sidebar";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="hidden border-r border-neutral-200 px-3 dark:border-neutral-800 md:block md:sticky md:top-0 md:h-screen">
        <DocsSidebar />
      </aside>
      <main id="main-content" tabIndex={-1} className="min-w-0 px-5 py-8 outline-none md:px-10 lg:px-14">
        {children}
      </main>
    </div>
  );
}
