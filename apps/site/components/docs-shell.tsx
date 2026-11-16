"use client";

import { createContext, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DocsSidebar } from "@/components/docs-sidebar";
import { LogoMark } from "@/components/site-header";

interface SidebarCtx {
  hidden: boolean;
  toggle: () => void;
}
const DocsSidebarContext = createContext<SidebarCtx>({ hidden: false, toggle: () => {} });

const PAGE_TITLES: Record<string, string> = {
  "/docs": "Overview",
  "/docs/get-started": "Get Started",
  "/docs/colors": "Colors",
  "/docs/typography": "Typography",
  "/docs/icons": "Icons",
  "/docs/components/button": "Button",
  "/docs/components/combobox": "Combobox",
  "/docs/components/field": "Text Field",
};

function currentTitle(pathname: string): string {
  return PAGE_TITLES[pathname] ?? pathname.split("/").filter(Boolean).pop()?.replace(/-/g, " ") ?? "";
}

export function DocsShell({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  return (
    <DocsSidebarContext.Provider value={{ hidden, toggle: () => setHidden((v) => !v) }}>
      <div className="flex h-[100svh] overflow-hidden bg-[var(--surface-2)] dark:bg-[var(--surface-1)]">
        {!hidden && (
          <aside className="hidden w-[240px] shrink-0 flex-col overflow-y-auto px-3 md:flex">
            <DocsSidebar onHide={() => setHidden(true)} />
          </aside>
        )}

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 outline-none h-full p-2 sm:p-2">
          <div className="flex h-full w-full flex-col overflow-y-auto rounded-xl border border-black/5 bg-white shadow-[var(--shadow-6)] dark:border-white/10 dark:bg-[var(--surface-1)]">
            {children}
          </div>
        </main>

        {hidden && (
          <button
            type="button"
            aria-label="Show sidebar"
            onClick={() => setHidden(false)}
            className="fixed bottom-4 left-4 z-50 flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white py-1.5 pl-1.5 pr-3.5 shadow-[var(--shadow-4)] transition-transform hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-[var(--surface-2)]"
          >
            <LogoMark size={18} />
            <span className="text-[12px] font-medium text-neutral-700 dark:text-neutral-200">Pilipinas Interface</span>
            <span aria-hidden className="text-neutral-300 dark:text-neutral-600">/</span>
            <span className="text-[12px] text-neutral-500 dark:text-neutral-400">{currentTitle(pathname)}</span>
          </button>
        )}
      </div>
    </DocsSidebarContext.Provider>
  );
}
