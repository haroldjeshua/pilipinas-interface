"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOCS_PAGER } from "@/lib/docs-nav";

/**
 * Flat sequence for docs pages. Two cards, per the Palermo reference:
 * previous on the left with a leftward arrow, next on the right with a
 * rightward arrow. Each side is omitted when there is nowhere to go,
 * but the two-column layout stays: a lone card keeps its half of the
 * row and the other half stays blank.
 */
export function DocPager() {
  const pathname = usePathname();
  // Docs-only linear pager. Top-level pages are peers in the main nav,
  // not steps in a sequence.
  if (!pathname.startsWith("/docs/") && pathname !== "/docs") return null;
  const index = DOCS_PAGER.findIndex((page) => page.href === pathname);
  if (index === -1) return null;

  const prev = index > 0 ? DOCS_PAGER[index - 1] : null;
  const next = index < DOCS_PAGER.length - 1 ? DOCS_PAGER[index + 1] : null;

  return (
    <nav aria-label="Pagination" className="not-typeset mt-10 flex items-stretch gap-3 border-t border-neutral-200 pt-6 dark:border-neutral-800">
      {prev ? (
        <Link
          href={prev.href}
          className="group flex-1 rounded-xl border border-neutral-200 p-4 text-left transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
        >
          <span className="block text-[10px] uppercase tracking-[0.12em] text-neutral-400 transition-transform duration-200 ease-out group-hover:-translate-x-1 dark:text-neutral-500">
            <span aria-hidden>&larr;</span> Previous
          </span>
          <span className="mt-1 block text-[13px] font-semibold text-neutral-900 transition-transform duration-200 ease-out group-hover:-translate-x-1 dark:text-neutral-100">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div aria-hidden className="flex-1" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group flex-1 rounded-xl border border-neutral-200 p-4 text-right transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
        >
          <span className="block text-[10px] uppercase tracking-[0.12em] text-neutral-400 transition-transform duration-200 ease-out group-hover:translate-x-1 dark:text-neutral-500">
            Next <span aria-hidden>&rarr;</span>
          </span>
          <span className="mt-1 block text-[13px] font-semibold text-neutral-900 transition-transform duration-200 ease-out group-hover:translate-x-1 dark:text-neutral-100">
            {next.title}
          </span>
        </Link>
      ) : (
        <div aria-hidden className="flex-1" />
      )}
    </nav>
  );
}
