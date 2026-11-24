"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { spring } from "@/lib/springs";

const GROUPS: { title: string; items: { label: string; href: string }[] }[] = [
  {
    title: "Introduction",
    items: [{ label: "Introduction", href: "" }],
  },
];

// Foundation delta pages exist for PhilSys only. Other systems must not show
// links to routes that return 404.
const FOUNDATION_GROUP: { title: string; items: { label: string; href: string }[] } = {
  title: "Foundations",
  items: [
    { label: "Color", href: "/foundations/color" },
    { label: "Typography", href: "/foundations/typography" },
    { label: "Space", href: "/foundations/space" },
    { label: "Radius", href: "/foundations/radius" },
    { label: "Elevation", href: "/foundations/elevation" },
    { label: "Motion", href: "/foundations/motion" },
    { label: "Iconography", href: "/foundations/iconography" },
  ],
};

/**
 * Left nav for /systems/[slug] entry pages. Mirrors the docs sidebar's sliding
 * pill pattern, unique to the `/systems/[slug]` route so it never leaks into
 * /docs or other systems.
 */
export function EntrySystemNav({ slug }: { slug: string }) {
  const pathname = usePathname();
  const base = `/systems/${slug}`;
  const groups = slug === "philsys" ? [...GROUPS, FOUNDATION_GROUP] : GROUPS;

  return (
    <nav aria-label="System entry contents" className="hidden w-56 shrink-0 self-start lg:block">
      <Link
        href="/systems"
        className="flex items-center gap-2 border-b border-neutral-200 pb-4 text-[13px] text-neutral-800 transition-colors hover:text-neutral-950 dark:border-neutral-800 dark:text-neutral-200 dark:hover:text-neutral-50"
      >
        ← Systems
      </Link>
      <div className="mt-6 flex flex-col gap-6">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="px-1 text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
              {group.title}
            </p>
            <ul className="mt-1.5 flex flex-col gap-0.5">
              {group.items.map((item) => {
                const href = item.href === "" ? base : `${base}${item.href}`;
                const active = pathname === href;
                return (
                  <li key={item.label} className="relative">
                    {active && (
                      <motion.span
                        layoutId="entry-nav-pill"
                        className="absolute -left-2 bottom-1 top-1 w-[2px] rounded-full bg-neutral-900 dark:bg-neutral-100"
                        transition={spring.fast}
                      />
                    )}
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-sm px-1 py-1.5 text-[13px] transition-colors ${
                        active
                          ? "font-medium text-neutral-900 dark:text-neutral-50"
                          : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-200"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
