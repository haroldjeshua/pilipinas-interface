import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Documentation",
};

const catalog = [
  {
    group: "Foundation",
    items: [
      { label: "Get Started", href: "/docs/get-started", note: "Install the CLI, requirements, first install", status: "Ready" as const },
      { label: "Colors", href: "/docs/colors", note: "Surface ladder, accent, destructive", status: "Ready" as const },
      { label: "Typography", href: "/docs/typography", note: "Display, text and mono roles", status: "Ready" as const },
      { label: "Icons", href: "/docs/icons", note: "HugeIcons slot map", status: "Ready" as const },
      { label: "Expressions", href: "/docs/foundations/expressions", note: "Opt-in PH-GOV theme layer; never the default", status: "Ready" as const },
    ],
  },
  {
    group: "Research",
    items: [
      { label: "Research index", href: "/docs/research", note: "Five notes; assumptions before components", status: "Ready" as const },
    ],
  },
  {
    group: "Implementations",
    items: [
      { label: "Scholarship Application", href: "/docs/implementation", note: "Worked flow, registry-composed, PH-service shaped", status: "Ready" as const },
    ],
  },
  {
    group: "Patterns",
    items: [
      { label: "Location Selector", href: "/docs/patterns/ph-address-input", note: "PSGC address cascade, consumer-injected", status: "Ready" as const },
    ],
  },
  {
    group: "Components",
    items: [
      { label: "Accordion", href: "/docs/components/accordion", note: "FAQ-style progressive disclosure, spring chevron", status: "Ready" as const },
      { label: "Badge", href: "/docs/components/badge", note: "Status label for tables and lists", status: "Ready" as const },
      { label: "Banner", href: "/docs/components/banner", note: "Citizen advisories, dismiss collapses cleanly", status: "Ready" as const },
      { label: "Breadcrumb", href: "/docs/components/breadcrumb", note: "Overflow trail for nested admin surfaces", status: "Ready" as const },
      { label: "Button", href: "/docs/components/button", note: "Primary action; press-flatten, no layout shift", status: "Ready" as const },
      { label: "Card", href: "/docs/components/card", note: "One shape for dashboard tiles and records", status: "Ready" as const },
      { label: "Checkbox", href: "/docs/components/checkbox", note: "Requirement checklists, consent rows", status: "Ready" as const },
      { label: "Table", href: "/docs/components/table", note: "Applicant ledger, dense by default", status: "Ready" as const },
      { label: "Radio Group", href: "/docs/components/radio-group", note: "Single-select channel choice", status: "Ready" as const },
      { label: "Scroll Area", href: "/docs/components/scroll-area", note: "Bespoke scrollbars; scroll-fade edges", status: "Ready" as const },
      { label: "Switch", href: "/docs/components/switch", note: "Preference toggle, mobile-holdable", status: "Ready" as const },
      { label: "Combobox", href: "/docs/components/combobox", note: "Type to filter, keyboard-first pick", status: "Draft" as const },
      { label: "Text Field", href: "/docs/components/field", note: "Label / helper / error contract, aria-wired", status: "Ready" as const },
    ],
  },
];

export default function DocsIndexPage() {
  return (
    <DocsArticle kicker="Documentation" title="Pilipinas Interface" titleClassName="font-display">
      <div className="my-6 flex flex-col gap-8">
        {catalog.map((group) => (
          <section key={group.group} aria-labelledby={`group-${group.group.toLowerCase()}`}>
            <h2
              id={`group-${group.group.toLowerCase()}`}
              className="m-0 text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500"
            >
              {group.group}
            </h2>
            <ul className="m-0 mt-2 list-none divide-y divide-neutral-200 overflow-hidden rounded-lg border border-neutral-200 p-0 dark:divide-neutral-800 dark:border-neutral-800">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-baseline justify-between gap-4 px-4 py-3 transition-colors hover:bg-[var(--hover)]"
                  >
                    <span>
                      <span className="text-[13px] font-medium text-neutral-900 dark:text-neutral-100">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[12px] text-neutral-500 dark:text-neutral-400">
                        {item.note}
                      </span>
                    </span>
                    <span
                      className={
                        item.status === "Ready"
                          ? "rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                          : "rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400"
                      }
                    >
                      {item.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="text-[12px] text-neutral-500">More components land as they pass review.</p>
    </DocsArticle>
  );
}
