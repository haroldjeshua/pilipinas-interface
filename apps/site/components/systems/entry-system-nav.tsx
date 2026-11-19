"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { spring } from "@/lib/springs";

/**
 * Left nav for /systems/[slug] entry pages. Mirrors the docs sidebar's sliding
 * pill pattern, scoped to the active entry so it can't leak into other routes.
 */
const SECTIONS = [
  { label: "Introduction", href: "" },
  { label: "Foundations", href: "/foundations/color" },
  { label: "Anti-slop", href: "/anti-slop" },
  { label: "Components", href: "#components" },
];

export function EntrySystemNav({ slug }: { slug: string }) {
  const pathname = usePathname();
  const base = `/systems/${slug}`;

  return (
    <nav aria-label="System entry contents" className="hidden w-56 shrink-0 flex-col gap-5 self-start lg:flex">
      <div>
        <Link href="/systems" className="text-[13px] text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-200">
          ← Systems
        </Link>
      </div>
      <ul className="flex flex-col gap-1 border-l border-neutral-200 pl-3 dark:border-neutral-800">
        {SECTIONS.map((item) => {
          const href = `${base}${item.href}`;
          const active = pathname === href || (item.href === "" && pathname === base);
          return (
            <li key={item.label} className="relative">
              {active && (
                <motion.span
                  layoutId="entry-nav-pill"
                  className="absolute -left-[13px] bottom-1 top-1 w-[2px] rounded-full bg-neutral-900 dark:bg-neutral-100"
                  transition={spring.fast}
                />
              )}
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-sm px-1 py-1.5 text-[13px] transition-colors ${
                  active ? "font-medium text-neutral-900 dark:text-neutral-50" : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-200"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
