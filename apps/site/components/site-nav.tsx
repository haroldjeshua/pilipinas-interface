"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { LogoMark } from "@/components/site-header";
import { ThemeToggle } from "@/components/theme-toggle";
import { MainMenu } from "@/components/main-menu";
import { useIcons } from "@/lib/icon-context";
import { openCommandMenu } from "@/lib/search-pages";
import { spring } from "@/lib/springs";

const ITEMS = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "Systems", href: "/systems" },
  { label: "Patterns", href: "/patterns" },
  { label: "Implementation", href: "/implementation" },
  { label: "Research", href: "/research" },
] as const;

/**
 * The site-wide pill navigation. Three-column grid so the center column
 * sits at the optical center whatever the logo or the controls weigh.
 * Every control shares our button shape (rounded-lg, 8px). Below md the
 * pill nav hides and the floating Menu button takes over (same component
 * as the docs shell).
 */
export function SiteNav() {
  const pathname = usePathname();
  const icons = useIcons();
  const SearchIcon = icons.search;

  return (
    <header className="relative z-10 grid h-14 shrink-0 grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
      <Link
        href="/"
        aria-label="Pilipinas Interface, home"
        className="flex w-fit items-center justify-self-start rounded-md"
      >
        <LogoMark size={22} />
      </Link>

      <nav
        aria-label="Site sections"
        className="hidden items-center gap-1 justify-self-center overflow-x-auto text-[13px] text-neutral-600 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex dark:text-neutral-400"
      >
        {ITEMS.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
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

      <div className="flex items-center justify-self-end gap-1.5">
        <button
          type="button"
          onClick={openCommandMenu}
          aria-label="Search the site"
          title="Search the site (⌘K)"
          className="hidden size-8 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:flex dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <SearchIcon size={16} strokeWidth={1.5} aria-hidden />
        </button>
        <ThemeToggle />
        <MainMenu floating={false} buttonClassName="md:hidden" />
      </div>
    </header>
  );
}
