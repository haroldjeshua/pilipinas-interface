"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { LabChip } from "@/components/docs-lab";
import { ComponentThumb } from "./component-thumbs";
import type { ComponentCategory, DocsNavItem } from "@/lib/docs-nav";

export interface OverviewGroup {
  title: string;
  items: readonly DocsNavItem[];
}

// Concentric: 24px outer radius, 8px shell padding, 16px specimen canvas.
const cardClass =
  "group flex h-full flex-col gap-2 overflow-hidden rounded-3xl border border-neutral-200 bg-white p-2 transition-[border-color,transform] duration-150 ease-out hover:border-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] active:scale-[0.995] dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-600";

function ComponentCard({ item }: { item: DocsNavItem }) {
  return (
    <Link href={`/docs/components/${item.slug}`} className={cardClass}>
      <ComponentThumb slug={item.slug} />
      <span className="flex flex-1 flex-col px-2.5 pb-2 pt-1">
        <span className="flex items-start justify-between gap-3">
          <span className="text-[14px] font-semibold text-neutral-900 dark:text-neutral-100">{item.label}</span>
          <span
            aria-hidden
            className="font-mono text-[11px] text-neutral-400 transition-transform duration-200 ease-out group-hover:translate-x-1"
          >
            &rarr;
          </span>
        </span>
        {item.note ? (
          <span className="mt-1 line-clamp-2 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{item.note}</span>
        ) : null}
        {item.category ? (
          <span className="mt-auto pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
            {item.category}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

export function ComponentsOverview({ groups }: { groups: readonly OverviewGroup[] }) {
  const [category, setCategory] = useState<"All" | ComponentCategory>("All");
  const [query, setQuery] = useState("");

  const allItems = groups.flatMap((group) => group.items);
  const needle = query.trim().toLowerCase();
  const matches = (item: DocsNavItem) =>
    (category === "All" || item.category === category) &&
    (!needle ||
      `${item.label} ${item.slug} ${item.note ?? ""}`.toLowerCase().includes(needle));
  const filtered = allItems.filter(matches);
  const grouped = category === "All" && !needle;

  return (
    <div>
      <div className="not-typeset mt-6 flex flex-wrap items-center gap-3">
        <Input
          aria-label="Search components"
          placeholder="Search components…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full sm:w-60"
        />
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
          {(["All", ...groups.map((group) => group.title)] as const).map((title) => {
            const count =
              title === "All"
                ? allItems.length
                : groups.find((group) => group.title === title)?.items.length ?? 0;
            return (
              <LabChip
                key={title}
                selected={category === title}
                onClick={() => setCategory(title as "All" | ComponentCategory)}
              >
                {title} · {count}
              </LabChip>
            );
          })}
        </div>
        <span className="ml-auto font-mono text-[11px] text-neutral-400" aria-live="polite">
          {filtered.length} of {allItems.length}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="not-typeset mt-6">
          <EmptyState
            variant="icon"
            icon="search"
            title="No components match"
            description="Try a different search, or clear the filters."
            action={
              <Button
                size="compact"
                variant="tertiary"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                Clear filters
              </Button>
            }
          />
        </div>
      ) : grouped ? (
        groups.map((group) => (
          <section key={group.title}>
            <h2 className="mt-12">{group.title}</h2>
            <div className="not-typeset mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <ComponentCard key={item.slug} item={item} />
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="not-typeset mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ComponentCard key={item.slug} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
