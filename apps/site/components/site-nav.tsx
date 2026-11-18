"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { LogoMark } from "@/components/site-header";
import { ThemeToggle } from "@/components/theme-toggle";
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
 * The site-wide pill navigation. Active route is marked by a single
 * layoutId pill that travels between items. Used by top-level pages;
 * /docs keeps its own sidebar chrome instead.
 */
export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="relative z-10 grid h-14 shrink-0 grid-cols-[auto_1fr_auto] items-center gap-2 border-b border-neutral-200/70 px-4 sm:px-6 dark:border-neutral-800/70">
      <Link
        href="/"
        aria-label="Pilipinas Interface, home"
        className="flex w-fit items-center justify-self-start rounded-md"
      >
        <LogoMark size={22} />
      </Link>
      <nav
        aria-label="Site sections"
        className="flex items-center justify-self-center gap-1 overflow-x-auto text-[13px] text-neutral-600 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:text-neutral-400"
      >
        {ITEMS.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="relative shrink-0 rounded-full px-3 py-1 transition-colors hover:text-neutral-900 aria-[current=page]:font-medium aria-[current=page]:text-neutral-900 dark:hover:text-neutral-100 dark:aria-[current=page]:text-neutral-100"
            >
              {active && (
                <motion.span
                  layoutId="site-nav-active"
                  className="absolute inset-0 rounded-full bg-neutral-200/70 dark:bg-neutral-800"
                  transition={{ ...spring.fast }}
                />
              )}
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="justify-self-end">
        <ThemeToggle />
      </div>
    </header>
  );
}
