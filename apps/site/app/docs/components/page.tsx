import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = { title: "Components" };

const GROUPS: { title: string; items: { slug: string; label: string; note: string }[] }[] = [
  {
    title: "Actions and feedback",
    items: [
      { slug: "alert", label: "Alert", note: "Inline callout for information, warnings, success and errors." },
      { slug: "avatar", label: "Avatar", note: "Identity mark with image, initials or icon fallback." },
      { slug: "button", label: "Button", note: "One affirmative action, with press and loading states." },
      { slug: "badge", label: "Badge", note: "Short status labels with solid, dot and ghost forms." },
      { slug: "banner", label: "Banner", note: "Advisories that collapse on dismiss." },
      { slug: "progress", label: "Progress", note: "Determinate and indeterminate task progress." },
      { slug: "skeleton", label: "Skeleton", note: "Placeholders that hold the shape of loading content." },
      { slug: "dialog", label: "Dialog", note: "A focused interruption for one decision." },
      { slug: "popover", label: "Popover", note: "A small anchored surface for secondary content." },
      { slug: "tooltip", label: "Tooltip", note: "A short hint on hover or focus." },
    ],
  },
  {
    title: "Forms",
    items: [
      { slug: "field", label: "Text Field", note: "Label, control, description and error as one contract." },
      { slug: "checkbox", label: "Checkbox", note: "Independent choices, including partial select-all." },
      { slug: "radio-group", label: "Radio Group", note: "Mutually exclusive choices with long labels." },
      { slug: "switch", label: "Switch", note: "Boolean preferences that take effect immediately." },
      { slug: "select", label: "Select", note: "A closed set of choices with typeahead." },
      { slug: "combobox", label: "Combobox", note: "Searchable options and a create row." },
    ],
  },
  {
    title: "Content and navigation",
    items: [
      { slug: "accordion", label: "Accordion", note: "Progressive disclosure for requirements and FAQs." },
      { slug: "card", label: "Card", note: "A surface for one record or tile." },
      { slug: "table", label: "Table", note: "Dense ledgers with merged selection fills." },
      { slug: "tabs", label: "Tabs", note: "Peer views of one object." },
      { slug: "breadcrumb", label: "Breadcrumb", note: "A collapsible locator for nested admin surfaces." },
      { slug: "scroll-area", label: "Scroll Area", note: "Thin scrollbars and edge fades for nested overflow." },
      { slug: "code-block", label: "Code Block", note: "Copyable source and command snippets." },
      { slug: "command-menu", label: "Command Menu", note: "An app-wide palette. Documented, site-only." },
    ],
  },
];

const tileClass =
  "group flex h-full min-h-28 flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-700";

export default function ComponentsIndexPage() {
  return (
    <DocsArticle
      title="Components"
      lede="Reusable building blocks. Each page has a live specimen, copyable code and usage rules."
    >
      {GROUPS.map((group) => (
        <section key={group.title}>
          <h2 className="mt-12">{group.title}</h2>
          <div className="not-typeset mt-5 grid gap-3 sm:grid-cols-2">
            {group.items.map((item) => (
              <Link key={item.slug} href={`/docs/components/${item.slug}`} className={tileClass}>
                <span className="flex items-start justify-between gap-3">
                  <span className="text-[14px] font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.label}
                  </span>
                  <span aria-hidden className="font-mono text-[11px] text-neutral-400 transition-transform duration-200 ease-out group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
                <span className="mt-2 block text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
                  {item.note}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </DocsArticle>
  );
}
