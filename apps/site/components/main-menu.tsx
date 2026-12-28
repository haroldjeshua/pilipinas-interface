"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LogoMark } from "@/components/site-header";
import { GithubMark } from "@/components/github-mark";
import {
  PreferencesIconButton,
  usePreferencesUI,
} from "@/components/preferences-menu";
import { CommandMenuTrigger } from "@/components/command-menu-trigger";
import { useIcons } from "@/lib/icon-context";
import { spring } from "@/lib/springs";

const SECTIONS = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs/introduction" },
  { label: "Systems", href: "/systems" },
  { label: "Patterns", href: "/patterns" },
  { label: "Implementation", href: "/implementation" },
  { label: "Showcase", href: "/showcase" },
  { label: "Research", href: "/research" },
] as const;

/**
 * Floating main-menu for routes that don't carry the pill nav (i.e. /docs).
 * America.gov pattern: pill trigger top-right → floating card with big
 * display links, preferences, search and close. Escape closes, focus
 * returns to the trigger, route change closes.
 */
export function MainMenu({
  floating = true,
  buttonClassName,
}: {
  /** true: fixed to the viewport corner (docs shell). false: flows inline, e.g. the mobile top-nav slot. */
  floating?: boolean;
  buttonClassName?: string;
}) {
  const pathname = usePathname();
  const icons = useIcons();
  const MenuIcon = icons["menu-09"];
  const XIcon = icons.x;
  const ArrowRightIcon = icons["arrow-right"];
  const reduceMotion = useReducedMotion() ?? false;
  const { open: preferencesOpen } = usePreferencesUI();
  // Read the nested state without re-running the focus effect: returning focus
  // to the menu's close button after preferences close would steal it back
  // from the trigger that opened the nested panel.
  const preferencesOpenRef = useRef(preferencesOpen);
  useEffect(() => {
    preferencesOpenRef.current = preferencesOpen;
  }, [preferencesOpen]);

  const [open, setOpen] = useState(false);
  // Portalled to <body> so a transformed ancestor (the auto-hiding sticky nav)
  // can never capture the panel or backdrop as their containing block.
  // No effect: the portal path renders on the client from the first render.
  const [mounted] = useState(() => typeof document !== "undefined");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);


  const close = useCallback(() => setOpen(false), []);

  // Close on navigation — render-phase reset, the sanctioned alternative to an effect.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
  }

  // Escape to close; initial focus lands on the close button; focus returns to the trigger.
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        // A nested preferences panel owns Escape while it is open.
        if (preferencesOpenRef.current) return;
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="pilipinas-main-menu"
        onClick={() => setOpen(true)}
        className={
          floating
            ? `fixed right-4 top-4 z-40 flex h-10 items-center gap-2 rounded-[var(--radius)] bg-neutral-900 px-4 pr-4 text-[13px] font-medium text-neutral-50 shadow-[var(--shadow-6)] transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white ${buttonClassName ?? ""}`.trim()
            : `flex h-10 items-center gap-2 rounded-[var(--radius)] px-3 text-[13px] font-medium text-neutral-500 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100 ${buttonClassName ?? ""}`.trim()
        }
      >
        <MenuIcon size={16} strokeWidth={2} aria-hidden />
        Menu
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open && (
          <>
            <motion.div
              key="backdrop"
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={close}
              className="fixed inset-0 z-40 bg-black/45"
            />
            <motion.div
              key="panel"
              id="pilipinas-main-menu"
              role="dialog"
              aria-modal={preferencesOpen ? false : true}
              aria-label="Main menu"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 64 }}
              animate={{ opacity: 1, x: 0, scale: preferencesOpen ? 0.97 : 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 64 }}
              transition={spring.fast}
              style={{ pointerEvents: preferencesOpen ? "none" : undefined }}
              className="fixed bottom-3 right-3 top-3 z-50 flex w-[min(92vw,400px)] flex-col overflow-hidden rounded-[var(--radius)] border border-neutral-200 bg-white p-5 shadow-[var(--shadow-6)] sm:bottom-4 sm:right-4 sm:top-4 dark:border-neutral-800 dark:bg-[var(--surface-1)]"
            >
              <div className="flex items-center justify-between gap-2">
                <Link href="/" className="flex w-fit items-center gap-2 rounded-md">
                  <LogoMark size={20} />
                  <span className="font-display text-[13px] font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
                    Pilipinas Interface
                  </span>
                </Link>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label="Close menu"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className="flex size-9 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
                >
                  <XIcon size={18} strokeWidth={2} aria-hidden />
                </button>
              </div>

              <div className="mt-4">
                <CommandMenuTrigger />
              </div>

              <nav aria-label="Sections" className="mt-5 min-h-0 flex-1 overflow-y-auto">
                <ul className="flex flex-col">
                  {SECTIONS.map((item) => {
                    const active =
                      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className="group flex items-baseline justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                        >
                          <span
                            className={`font-display text-[30px] font-medium leading-[1.15] tracking-[-0.02em] ${
                              active
                                ? "text-neutral-900 dark:text-neutral-50"
                                : "text-neutral-500 group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-neutral-100"
                            }`}
                          >
                            {item.label}
                          </span>
                          <ArrowRightIcon
                            size={20}
                            strokeWidth={2}
                            aria-hidden
                            className={`shrink-0 transition-all duration-200 ease-out ${
                              active
                                ? "translate-x-0 text-neutral-900 opacity-100 dark:text-neutral-100"
                                : "-translate-x-1 text-neutral-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                            }`}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
                <div className="flex items-center justify-between gap-2">
                  <PreferencesIconButton nested />
                  <a
                    href="https://github.com/haroldjeshua/pilipinas-interface"
                    rel="noreferrer"
                    aria-label="GitHub repository"
                    className="flex size-9 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                  >
                    <GithubMark size={17} />
                  </a>
                </div>
                <p className="mt-3 px-1 text-[11px] leading-4 text-neutral-400 dark:text-neutral-500">
                  An open design system for Filipino builders.{" "}
                  <Link href="/docs/foundations/installation" className="underline underline-offset-2 hover:text-neutral-700 dark:hover:text-neutral-300">
                    Installation
                  </Link>{" "}
                  ·{" "}
                  <Link href="/docs/registry" className="underline underline-offset-2 hover:text-neutral-700 dark:hover:text-neutral-300">
                    Registry
                  </Link>{" "}
                  ·{" "}
                  <Link href="/docs/changelog" className="underline underline-offset-2 hover:text-neutral-700 dark:hover:text-neutral-300">
                    Changelog
                  </Link>{" "}
                  · MIT
                </p>
              </div>
            </motion.div>
          </>
              )}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
