"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface PageEntry {
  href: string;
  title: string;
}

// Reading order for /docs pages only. Top-level routes (patterns,
// implementation, research, systems) are peer destinations, not a
// sequence, so no pager there.
const ORDER: PageEntry[] = [
  { href: "/docs", title: "Overview" },
  { href: "/docs/foundations/get-started", title: "Get Started" },
  { href: "/docs/foundations/colors", title: "Colors" },
  { href: "/docs/foundations/typography", title: "Typography" },
  { href: "/docs/foundations/icons", title: "Icons" },
  { href: "/docs/foundations/layout", title: "Layout & Spacing" },
  { href: "/docs/foundations/states", title: "States & Feedback" },
  { href: "/docs/foundations/motion", title: "Motion & Transitions" },
  { href: "/docs/foundations/expressions", title: "Expressions" },
  { href: "/docs/components", title: "Components Overview" },
  { href: "/docs/components/accordion", title: "Accordion" },
  { href: "/docs/components/alert", title: "Alert" },
  { href: "/docs/components/avatar", title: "Avatar" },
  { href: "/docs/components/badge", title: "Badge" },
  { href: "/docs/components/banner", title: "Banner" },
  { href: "/docs/components/breadcrumb", title: "Breadcrumb" },
  { href: "/docs/components/button", title: "Button" },
  { href: "/docs/components/card", title: "Card" },
  { href: "/docs/components/checkbox", title: "Checkbox" },
  { href: "/docs/components/code-block", title: "Code Block" },
  { href: "/docs/components/combobox", title: "Combobox" },
  { href: "/docs/components/command-menu", title: "Command Menu" },
  { href: "/docs/components/dialog", title: "Dialog" },
  { href: "/docs/components/popover", title: "Popover" },
  { href: "/docs/components/progress", title: "Progress" },
  { href: "/docs/components/radio-group", title: "Radio Group" },
  { href: "/docs/components/scroll-area", title: "Scroll Area" },
  { href: "/docs/components/select", title: "Select" },
  { href: "/docs/components/skeleton", title: "Skeleton" },
  { href: "/docs/components/switch", title: "Switch" },
  { href: "/docs/components/table", title: "Table" },
  { href: "/docs/components/tabs", title: "Tabs" },
  { href: "/docs/components/field", title: "Text Field" },
  { href: "/docs/components/tooltip", title: "Tooltip" },
  { href: "/docs/resources", title: "Resources" },
  { href: "/docs/registry", title: "Registry" },
];

/**
 * Flat sequence for docs pages. Two cards, per the Palermo reference:
 * previous on the left with a leftward arrow, next on the right with a
 * rightward arrow. Each side is omitted when there is nowhere to go.
 */
export function DocPager() {
  const pathname = usePathname();
  // Docs-only linear pager. Top-level pages are peers in the main nav,
  // not steps in a sequence.
  if (!pathname.startsWith("/docs/") && pathname !== "/docs") return null;
  const index = ORDER.findIndex((page) => page.href === pathname);
  if (index === -1) return null;

  const prev = index > 0 ? ORDER[index - 1] : null;
  const next = index < ORDER.length - 1 ? ORDER[index + 1] : null;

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
      ) : null}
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
      ) : null}
    </nav>
  );
}
