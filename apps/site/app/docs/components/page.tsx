import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { COMPONENT_OVERVIEW_GROUPS } from "@/lib/docs-nav";

export const metadata: Metadata = { title: "Components" };

const tileClass =
  "group flex h-full min-h-28 flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-700";

export default function ComponentsIndexPage() {
  return (
    <DocsArticle
      title="Components"
      lede="Reusable building blocks. Each page has a live specimen, copyable code and usage rules."
    >
      {COMPONENT_OVERVIEW_GROUPS.map((group) => (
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
