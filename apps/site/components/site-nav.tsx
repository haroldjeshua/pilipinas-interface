"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { LogoMark } from "@/components/site-header";
import { PreferencesIconButton } from "@/components/preferences-menu";
import { MainMenu } from "@/components/main-menu";
import { useIcons } from "@/lib/icon-context";
import { openCommandMenu } from "@/lib/search-pages";
import { spring } from "@/lib/springs";

const ITEMS = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs/introduction" },
  { label: "Systems", href: "/systems" },
  { label: "Patterns", href: "/patterns" },
  { label: "Implementation", href: "/implementation" },
  { label: "Showcase", href: "/showcase" },
  { label: "Research", href: "/research" },
] as const;

/** Distance scrolled before the auto-hide engages. */
const HIDE_AFTER = 96;

/**
 * The site-wide pill navigation. Sticky, and it gets out of the way: hides on
 * scroll down, slides back in on scroll up. Three-column grid so the center
 * column sits at the optical center whatever the logo or the controls weigh.
 * Below md the pill nav hides and the inline Menu button takes that center
 * column, leaving the logo left and the search and appearance controls right.
 */
export function SiteNav() {
  const pathname = usePathname();
  const icons = useIcons();
  const SearchIcon = icons.search;
  const lastY = useRef(0);
  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const prev = lastY.current;
      lastY.current = y;
      if (y < HIDE_AFTER) {
        setNavHidden(false);
        return;
      }
      // Hide descending, reveal on the way back up.
      setNavHidden(y > prev);
    };
    lastY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{ y: navHidden ? "-110%" : 0 }}
      transition={{ ...spring.fast }}
      data-site-nav
      className="sticky top-0 z-40 grid h-14 shrink-0 grid-cols-[1fr_auto_1fr] items-center bg-[var(--surface-1)]/85 px-4 backdrop-blur-md sm:px-6"
    >
      <Link
        href="/"
        aria-label="Pilipinas Interface, home"
        className="flex w-fit items-center justify-self-start rounded-md"
      >
        <LogoMark size={22} />
      </Link>

      <div className="flex justify-center">
        <nav
          aria-label="Site sections"
          className="hidden items-center gap-1 overflow-x-auto text-[13px] text-neutral-600 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex dark:text-neutral-400"
        >
          {ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/docs/introduction"
                  ? pathname.startsWith("/docs")
                  : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="relative shrink-0 rounded-lg px-3 py-1.5 transition-colors hover:text-neutral-900 aria-[current=page]:font-medium aria-[current=page]:text-neutral-900 dark:hover:text-neutral-100 dark:aria-[current=page]:text-neutral-100"
              >
                {active && (
                  <motion.span
                    layoutId="site-nav-active"
                    className="absolute inset-0 rounded-lg bg-neutral-200/70 dark:bg-neutral-800"
                    transition={{ ...spring.fast }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <MainMenu floating={false} buttonClassName="md:hidden" />
      </div>

      <div className="flex items-center justify-self-end gap-1.5">
        <button
          type="button"
          onClick={openCommandMenu}
          aria-label="Search the site"
          title="Search the site (⌘K)"
          className="hidden size-8 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:flex dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <SearchIcon size={16} strokeWidth={2} aria-hidden />
        </button>
        <PreferencesIconButton />
      </div>
    </motion.header>
  );
}
