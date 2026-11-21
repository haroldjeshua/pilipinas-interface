"use client";

import { createContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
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
  "/docs/foundations/get-started": "Get Started",
  "/docs/foundations/colors": "Colors",
  "/docs/foundations/typography": "Typography",
  "/docs/foundations/icons": "Icons",
  "/docs/foundations/layout": "Layout & Spacing",
  "/docs/foundations/states": "States & Feedback",
  "/docs/foundations/motion": "Motion & Transitions",
  "/docs/foundations/expressions": "Expressions",
  "/docs/components/alert": "Alert",
  "/docs/components/avatar": "Avatar",
  "/docs/components/button": "Button",
  "/docs/components/combobox": "Combobox",
  "/docs/components/code-block": "Code Block",
  "/docs/components/dialog": "Dialog",
  "/docs/components/popover": "Popover",
  "/docs/components/progress": "Progress",
  "/docs/components/skeleton": "Skeleton",
  "/docs/components/command-menu": "Command Menu",
  "/docs/components/field": "Text Field",
  "/docs/components/select": "Select",
  "/docs/components/tabs": "Tabs",
  "/docs/components/tooltip": "Tooltip",
};

function currentTitle(pathname: string): string {
  return PAGE_TITLES[pathname] ?? pathname.split("/").filter(Boolean).pop()?.replace(/-/g, " ") ?? "";
}

/** Below this width the sidebar is a drawer, not a fixed column. */
const BELOW_MD = "(max-width: 47.98rem)";
const subscribeBelowMd = (callback: () => void) => {
  const mq = window.matchMedia(BELOW_MD);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

export function DocsShell({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  // SSR assumes desktop (no breadcrumb until hydration flips this on small screens).
  const belowMd = useSyncExternalStore(
    subscribeBelowMd,
    () => window.matchMedia(BELOW_MD).matches,
    () => false
  );

  // Close the mobile drawer on navigation — render-phase reset.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (drawerOpen) setDrawerOpen(false);
  }

  // Escape closes the drawer before any control-level handling.
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [drawerOpen]);

  // Breadcrumb shows on desktop only when collapsed, and on mobile whenever
  // the drawer is closed — this is the below-md sidebar's entry point.
  const showBreadcrumb = !drawerOpen && (hidden || belowMd);

  const toggleNav = () => {
    if (window.matchMedia(BELOW_MD).matches) setDrawerOpen((v) => !v);
    else setHidden((v) => !v);
  };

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

        {/* Breadcrumb / sidebar reveal */}
        {showBreadcrumb && (
          <motion.button
            key="breadcrumb"
            type="button"
            aria-label="Show sidebar"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={spring.fast}
            onClick={toggleNav}
            className="fixed left-4 top-4 z-50 flex h-10 items-center gap-2 rounded-[var(--radius)] border border-neutral-200 bg-white px-3 shadow-[var(--shadow-3)] transition-colors hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-[var(--surface-2)]"
          >
            <LogoMark size={16} />
            <span className="text-[12px] font-semibold text-neutral-800 dark:text-neutral-100">Docs</span>
            <span aria-hidden className="text-neutral-300 dark:text-neutral-600">/</span>
            <span className="text-[12px] text-neutral-500 dark:text-neutral-400">{currentTitle(pathname)}</span>
          </motion.button>
        )}

        {/* Mobile drawer: the sidebar's only entry point below md. */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div
                key="drawer-backdrop"
                aria-hidden
                onClick={() => setDrawerOpen(false)}
                className="fixed inset-0 z-30 bg-black/45 md:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              />
              <motion.aside
                key="drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Documentation navigation"
                className="fixed left-0 top-0 z-40 flex h-full w-[280px] max-w-[85vw] flex-col border-r border-neutral-200 bg-white px-3 py-2 dark:border-neutral-800 dark:bg-[var(--surface-1)] md:hidden"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={spring.fast}
              >
                <DocsSidebar onHide={() => setDrawerOpen(false)} />
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </div>
    </DocsSidebarContext.Provider>
  );
}
