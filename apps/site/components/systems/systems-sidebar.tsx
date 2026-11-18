"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { SYSTEM_ORDER } from "@/lib/systems";
import { spring } from "@/lib/springs";

/**
 * Left rail for /systems dossiers. Same sliding-pill pattern as the docs
 * sidebar, scoped to layoutId="systems-sidebar-active".
 */
export function SystemsSidebar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Systems"
      className="sticky top-8 hidden h-fit w-56 shrink-0 self-start lg:block"
    >
      <p className="px-2 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
        Systems
      </p>
      <p className="mt-1 px-2 text-[11px] leading-4 text-neutral-400 dark:text-neutral-500">
        Proposed design directions for citizen-facing Philippine systems.
      </p>
      <ul className="mt-3 flex flex-col gap-0.5">
        {SYSTEM_ORDER.map((system) => {
          const href = `/systems/${system.slug}`;
          const active = pathname === href;
          return (
            <li key={system.slug} className="relative">
              {active && (
                <motion.span
                  layoutId="systems-sidebar-active"
                  className="absolute inset-0 rounded-md bg-[var(--hover)] dark:bg-neutral-800/60"
                  transition={{ ...spring.fast }}
                />
              )}
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className="relative flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 aria-[current=page]:font-medium aria-[current=page]:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 dark:aria-[current=page]:text-neutral-50"
              >
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 rounded-sm border border-black/10 dark:border-white/10"
                  style={{ backgroundColor: system.palette[2].hex }}
                />
                {system.name}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 border-t border-neutral-200 pt-4 dark:border-neutral-800">
        <Link
          href="/systems"
          className="block rounded-md px-2 py-1 text-[12px] text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-neutral-400 dark:hover:text-neutral-100"
        >
          ← All systems
        </Link>
      </div>
    </nav>
  );
}
