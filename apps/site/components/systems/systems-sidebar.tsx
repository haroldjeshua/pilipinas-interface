"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { SYSTEM_ORDER, PILIPINAS_GOV, isActiveSystem } from "@/lib/systems";
import { spring } from "@/lib/springs";
import { cn } from "@/lib/utils";

/**
 * Left rail for /systems dossiers. Same sliding-pill pattern as the docs
 * sidebar, scoped to layoutId="systems-sidebar-active". The flagship
 * implementation gets its own section above the sector directions.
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

      {/* Flagship implementation */}
      <p className="mt-3 px-2 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-300 dark:text-neutral-600">
        Implementation
      </p>
      <ul className="mt-1 flex flex-col gap-0.5">
        {(() => {
          const href = "/implementation/pilipinas-gov";
          const active = pathname === href;
          return (
            <li className="relative">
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
                  className="size-2.5 shrink-0 rounded-full border border-dashed border-neutral-400 dark:border-neutral-500"
                />
                {PILIPINAS_GOV.name}
                <span className="ml-auto rounded-full border border-dashed border-neutral-300 px-1.5 py-px text-[8px] font-semibold uppercase tracking-[0.1em] text-neutral-400 dark:border-neutral-700 dark:text-neutral-500">
                  Soon
                </span>
              </Link>
            </li>
          );
        })()}
      </ul>

      {/* Sector directions */}
      <p className="mt-4 px-2 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-300 dark:text-neutral-600">
        Sector directions
      </p>
      <ul className="mt-1 flex flex-col gap-0.5">
        {SYSTEM_ORDER.map((system) => {
          const href = `/systems/${system.slug}`;
          const active = isActiveSystem(system.slug);
          const current = pathname === href;
          // Proposed entries with no validated palette get a dashed outline
          // instead of an invented swatch.
          const swatchHex = system.palette[2]?.hex;
          const swatch = (
            <span
              aria-hidden
              className={cn(
                "size-2.5 shrink-0 rounded-sm",
                swatchHex
                  ? "border border-black/10 dark:border-white/10"
                  : "border border-dashed border-neutral-400 dark:border-neutral-500"
              )}
              style={swatchHex ? { backgroundColor: swatchHex } : undefined}
            />
          );
          if (!active) {
            // Coming-soon: visible in the roadmap, deliberately not a link.
            return (
              <li key={system.slug}>
                <span
                  aria-disabled="true"
                  className="flex cursor-not-allowed items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-neutral-400 dark:text-neutral-500"
                >
                  {swatch}
                  {system.name}
                  <span className="ml-auto rounded-full border border-dashed border-neutral-300 px-1.5 py-px text-[8px] font-semibold uppercase tracking-[0.1em] text-neutral-400 dark:border-neutral-700 dark:text-neutral-500">
                    Soon
                  </span>
                </span>
              </li>
            );
          }
          return (
            <li key={system.slug} className="relative">
              {current && (
                <motion.span
                  layoutId="systems-sidebar-active"
                  className="absolute inset-0 rounded-md bg-[var(--hover)] dark:bg-neutral-800/60"
                  transition={{ ...spring.fast }}
                />
              )}
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className="relative flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 aria-[current=page]:font-medium aria-[current=page]:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 dark:aria-[current=page]:text-neutral-50"
              >
                {swatch}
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
