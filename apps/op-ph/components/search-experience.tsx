"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { FOI_URL, GAZETTE_URL, OP_HOME } from "@/lib/documents";
import { SEARCH_INDEX, matchesEntry } from "@/lib/search-index";
export function SearchExperience() {
  const [query, setQuery] = useState("");
  const trimmed = query.trim();

  const results = useMemo(() => {
    if (!trimmed) return [];
    return SEARCH_INDEX.filter((entry) => matchesEntry(entry, trimmed));
  }, [trimmed]);

  return (
    <div className="flex flex-col gap-8">
      <Field>
        <FieldLabel htmlFor="op-search">Search the site</FieldLabel>
        <Input
          id="op-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Number, title or office"
          className="text-base sm:text-sm"
          autoComplete="off"
        />
        <FieldDescription>
          Searches pages, announcements and issuances on this site.
        </FieldDescription>
      </Field>

      <p aria-live="polite" className="sr-only">
        {trimmed
          ? `${results.length} ${results.length === 1 ? "result" : "results"} for ${trimmed}`
          : ""}
      </p>

      {trimmed ? (
        results.length > 0 ? (
          <ul className="m-0 flex list-none flex-col overflow-hidden rounded-xl border border-[var(--op-line)] bg-[var(--op-paper)] p-0">
            {results.map((entry) => (
              <li key={entry.title + entry.href} className="border-b border-[var(--op-line)] last:border-b-0">
                {entry.external ? (
                  <a
                    href={entry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-1 px-5 py-4 outline-none transition-colors duration-150 hover:bg-[var(--op-archive)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-6"
                  >
                    <span>
                      <span data-op-display className="text-xl leading-tight">
                        {entry.title}
                      </span>
                      <span className="mt-1 block font-serif text-base text-[var(--op-graphite)]">
                        {entry.note}
                      </span>
                    </span>
                    <span
                      data-op-mono
                      className="shrink-0 text-[9px] tracking-[0.06em] text-[var(--op-graphite)]"
                    >
                      {entry.group.toUpperCase()} · EXTERNAL →
                    </span>
                  </a>
                ) : (
                  <Link
                    href={entry.href}
                    className="group flex flex-col gap-1 px-5 py-4 outline-none transition-colors duration-150 hover:bg-[var(--op-archive)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-6"
                  >
                    <span>
                      <span data-op-display className="text-xl leading-tight">
                        {entry.title}
                      </span>
                      <span className="mt-1 block font-serif text-base text-[var(--op-graphite)]">
                        {entry.note}
                      </span>
                    </span>
                    <span
                      data-op-mono
                      className="shrink-0 text-[9px] tracking-[0.06em] text-[var(--op-graphite)]"
                    >
                      {entry.group.toUpperCase()} →
                    </span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="border border-[var(--op-line)] bg-[var(--op-paper)] p-6">
            <p data-op-display className="text-2xl leading-tight">
              No matches on this site.
            </p>
            <p className="mt-2 max-w-xl font-serif text-base leading-6 text-[var(--op-graphite)]">
              Try a document number. Otherwise use the official sources below.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a
                href={GAZETTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                Official Gazette
              </a>
              <a
                href={OP_HOME}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                OP Proper
              </a>
              <a
                href={FOI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                FOI portal
              </a>
            </div>
          </div>
        )
      ) : null}
    </div>
  );
}
