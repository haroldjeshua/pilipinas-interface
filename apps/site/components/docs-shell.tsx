"use client";

import { createContext, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { DocsSidebar } from "@/components/docs-sidebar";
import { MainMenu } from "@/components/main-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LogoMark } from "@/components/site-header";
import { spring } from "@/lib/springs";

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
        <AnimatePresence initial={false} mode="popLayout">
          {!hidden && (
            <motion.aside
              key="sidebar"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={spring.fast}
              className="hidden h-full w-[240px] shrink-0 flex-col overflow-hidden px-3 md:flex"
            >
              <DocsSidebar onHide={() => setHidden(true)} />
            </motion.aside>
          )}
        </AnimatePresence>

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 outline-none h-full p-2 sm:p-2">
          <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-[var(--shadow-6)] dark:border-white/10 dark:bg-[var(--surface-1)]">
            <ScrollArea className="h-full min-h-0 flex-1" viewportClassName="scroll-fade h-full">
              {/* Permanent top clearance so the floating breadcrumb / Menu never cover content */}
              <div aria-hidden className="h-12 shrink-0" />
              {children}
            </ScrollArea>
          </div>
        </main>

        <MainMenu />

        <AnimatePresence initial={false}>
          {hidden && (
            <motion.button
              key="breadcrumb"
              type="button"
              aria-label="Show sidebar"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={spring.fast}
              onClick={() => setHidden(false)}
              className="fixed left-4 top-4 z-50 flex h-10 items-center gap-2 rounded-[var(--radius)] border border-neutral-200 bg-white px-3 shadow-[var(--shadow-3)] transition-colors hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-[var(--surface-2)]"
            >
              <LogoMark size={16} />
              <span className="text-[12px] font-semibold text-neutral-800 dark:text-neutral-100">Docs</span>
              <span aria-hidden className="text-neutral-300 dark:text-neutral-600">/</span>
              <span className="text-[12px] text-neutral-500 dark:text-neutral-400">{currentTitle(pathname)}</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </DocsSidebarContext.Provider>
  );
}
