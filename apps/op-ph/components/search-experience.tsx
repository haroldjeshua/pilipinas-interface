"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  ANNOUNCEMENTS,
  CHARTER_URL,
  FOI_URL,
  GAZETTE_URL,
  MC_141,
  MC_LIST_URL,
  OP_HOME,
  REGISTER_TILES,
} from "@/lib/documents";

type SearchEntry = {
  title: string;
  group: string;
  note: string;
  href: string;
  external?: boolean;
  keywords: string;
};

const INDEX: readonly SearchEntry[] = [
  {
    title: "The office",
    group: "Institution",
    note: "Eight places to understand the Office.",
    href: "/institution",
    keywords: "institution about office mandate history organization charter",
  },
  {
    title: "Mandate and functions, in plain order",
    group: "Institution",
    note: "Illustration, not official text.",
    href: "/announcements/mandate-and-functions",
    keywords: "mandate functions office does",
  },
  {
    title: MC_141.type + " " + MC_141.number,
    group: "Issuances",
    note: "Signed " + MC_141.signedDate + ". Summary, not official text.",
    href: MC_141.href,
    keywords:
      "memorandum circular 141 2026 ra 12009 procurement gazette pdf signed",
  },
  {
    title: "Issuances register",
    group: "Issuances",
    note: "Documents kept with type, number, date, office and source.",
    href: "/issuances",
    keywords: "issuances register administrative executive proclamations circulars orders acts",
  },
  {
    title: "Procurement",
    group: "Procurement",
    note: "Seventeen notice categories in four lifecycle stages.",
    href: "/procurement",
    keywords: "procurement bid bulletin notice award proceed rfq disposal",
  },
  {
    title: "Resources",
    group: "Resources",
    note: "FOI documents, forms and transparency material.",
    href: "/resources",
    keywords: "resources foi forms transparency charter documents manual annex",
  },
  ...ANNOUNCEMENTS.map((item) => ({
    title: item.title,
    group: "Announcements",
    note: item.note,
    href: item.href,
    keywords: `${item.type} ${item.date} ${item.title}`,
  })),
  ...REGISTER_TILES.map((tile) => ({
    title: tile.title,
    group: tile.kind,
    note: tile.sub,
    href: tile.href,
    external: tile.external,
    keywords: `${tile.mark} ${tile.title} ${tile.meta} ${tile.sub}`,
  })),
  {
    title: "Official Gazette",
    group: "Sources",
    note: "Official texts and the full archive.",
    href: GAZETTE_URL,
    external: true,
    keywords: "official gazette issuances archive pdf",
  },
  {
    title: "All memorandum circulars",
    group: "Sources",
    note: "Full list on the Gazette.",
    href: MC_LIST_URL,
    external: true,
    keywords: "memorandum circulars list gazette",
  },
  {
    title: "FOI portal",
    group: "Sources",
    note: "File a request on the official portal.",
    href: FOI_URL,
    external: true,
    keywords: "foi freedom information request portal",
  },
  {
    title: "OP Proper",
    group: "Sources",
    note: "The official site this study is based on.",
    href: OP_HOME,
    external: true,
    keywords: "op proper office president malacanang official site",
  },
  {
    title: "Citizen’s Charter",
    group: "Resources",
    note: "PDF on op-proper.gov.ph.",
    href: CHARTER_URL,
    external: true,
    keywords: "citizens charter services requirements pdf",
  },
];

function matches(entry: SearchEntry, query: string) {
  const haystack = `${entry.title} ${entry.group} ${entry.note} ${entry.keywords}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

export function SearchExperience() {
  const [query, setQuery] = useState("");
  const trimmed = query.trim();

  const results = useMemo(() => {
    if (!trimmed) return [];
    return INDEX.filter((entry) => matches(entry, trimmed));
  }, [trimmed]);

  return (
    <div className="flex flex-col gap-8">
      <Field>
        <FieldLabel htmlFor="op-search">Search this exploration</FieldLabel>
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
          Searches only the records modelled here. It does not search the live
          government archive.
        </FieldDescription>
      </Field>

      <p aria-live="polite" className="sr-only">
        {trimmed
          ? `${results.length} ${results.length === 1 ? "result" : "results"} for ${trimmed}`
          : ""}
      </p>

      {trimmed ? (
        results.length > 0 ? (
          <ul className="m-0 flex list-none flex-col p-0">
            {results.map((entry) => (
              <li key={entry.title + entry.href} className="border-b border-[var(--op-line)]">
                {entry.external ? (
                  <a
                    href={entry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col gap-1 py-4 outline-none hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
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
                      {entry.group.toUpperCase()} · EXTERNAL
                    </span>
                  </a>
                ) : (
                  <Link
                    href={entry.href}
                    className="flex flex-col gap-1 py-4 outline-none hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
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
                      {entry.group.toUpperCase()}
                    </span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="border border-[var(--op-line)] bg-[var(--op-paper)] p-6">
            <p data-op-display className="text-2xl leading-tight">
              No matches in this exploration.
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
