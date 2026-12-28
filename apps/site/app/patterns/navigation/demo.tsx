"use client";

import { useState } from "react";
import Link from "next/link";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

type Shape = "sharp" | "rounded" | "pill";
const SHAPE_RADIUS: Record<Shape, string> = {
  sharp: "rounded-none",
  rounded: "rounded-xl",
  pill: "rounded-full",
};

const NAV_ITEMS = ["The Office", "Issuances", "Announcements", "About"] as const;

function LogoBlock({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center gap-2 bg-neutral-900 px-3 text-[12px] font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900",
        className,
      )}
    >
      op-ph logo
    </span>
  );
}

function HeaderBar({ radius, divided = false }: { radius: string; divided?: boolean }) {
  if (divided) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2">
        <LogoBlock className={radius} />
        <nav aria-hidden className={cn("flex items-center gap-1 bg-white p-1.5 dark:bg-[var(--surface-3)]", radius)}>
          {NAV_ITEMS.map((item) => (
            <span key={item} className="px-2.5 py-1.5 text-[12px] text-neutral-600 dark:text-neutral-300">
              {item}
            </span>
          ))}
        </nav>
        <span className={cn("flex items-center gap-1.5 bg-white p-1.5 dark:bg-[var(--surface-3)]", radius)}>
          <span className="size-7 rounded-md bg-neutral-200 dark:bg-neutral-700" aria-hidden />
          <span className="size-7 rounded-md bg-neutral-200 dark:bg-neutral-700" aria-hidden />
        </span>
      </div>
    );
  }
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-2 bg-white px-3 py-2 dark:bg-[var(--surface-3)]", radius)}>
      <LogoBlock className="rounded-[4px]" />
      <nav aria-hidden className="flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <span key={item} className="px-2.5 py-1.5 text-[12px] text-neutral-600 dark:text-neutral-300">
            {item}
          </span>
        ))}
      </nav>
      <span className="flex items-center gap-1.5">
        <span className="size-7 rounded-md bg-neutral-200 dark:bg-neutral-700" aria-hidden />
        <span className="size-7 rounded-md bg-neutral-200 dark:bg-neutral-700" aria-hidden />
      </span>
    </div>
  );
}

/** Item 2/10 sketch: header evolution, default, floating (shape variants),
 *  floating divided. A composition pattern over the existing shape system,
 *  not a new primitive. */
export function HeaderVariantsDemo() {
  const [shape, setShape] = useState<Shape>("rounded");
  return (
    <div className="not-typeset rounded-2xl border border-neutral-200 bg-[var(--surface-0)] p-5 dark:border-neutral-800 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Floating shape variant">
        {(Object.keys(SHAPE_RADIUS) as Shape[]).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={shape === value}
            onClick={() => setShape(value)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-[12px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
              shape === value
                ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                : "border-neutral-300 bg-white text-neutral-600 hover:text-neutral-900 dark:border-neutral-700 dark:bg-transparent dark:text-neutral-300",
            )}
          >
            {value}
          </button>
        ))}
        <span className="ml-1 text-[12px] text-neutral-400">shape applies to the floating stages</span>
      </div>

      <div className="flex flex-col gap-8">
        <figure className="m-0">
          <HeaderBar radius="rounded-none" />
          <figcaption className="mt-2 text-[12px] text-neutral-500 dark:text-neutral-400">
            <strong className="text-neutral-700 dark:text-neutral-200">Default.</strong> Full-width bar, edge to edge.
          </figcaption>
        </figure>
        <figure className="m-0">
          <HeaderBar radius={SHAPE_RADIUS[shape]} />
          <figcaption className="mt-2 text-[12px] text-neutral-500 dark:text-neutral-400">
            <strong className="text-neutral-700 dark:text-neutral-200">Floating.</strong> One inset bar. Shape variant <em>{shape}</em>.
          </figcaption>
        </figure>
        <figure className="m-0">
          <HeaderBar radius={SHAPE_RADIUS[shape]} divided />
          <figcaption className="mt-2 text-[12px] text-neutral-500 dark:text-neutral-400">
            <strong className="text-neutral-700 dark:text-neutral-200">Floating, divided.</strong> Logo, nav and actions as separate segments.
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

const SHEET_GROUPS = [
  { label: "The Office", items: ["Mandate & functions", "History", "Organizational directory", "Citizens Charter"] },
  { label: "Issuances", items: ["Memorandum Circulars", "Executive Orders", "Proclamations", "Administrative Orders"] },
  { label: "Announcements", items: ["Latest announcements", "Public advisories", "Schedules"] },
] as const;

/** Item 3 sketch: responsive nav as a nested side-panel sheet. Layer 1
 *  groups, layer 2 the drilled-in links, one sheet, back navigation. */
export function NestedSheetDemo() {
  const icons = useIcons();
  const ChevronRight = icons["chevron-right"];
  const ChevronLeft = icons["arrow-left"];
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<number | null>(null);

  return (
    <div className="not-typeset rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-[var(--surface-2)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--surface-0)] px-4 py-3 dark:bg-[var(--surface-1)]">
        <LogoBlock className="rounded-[4px]" />
        <button
          type="button"
          onClick={() => {
            setGroup(null);
            setOpen(true);
          }}
          aria-haspopup="dialog"
          className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-[13px] font-medium text-neutral-800 outline-none transition-colors hover:border-neutral-400 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-700 dark:bg-[var(--surface-3)] dark:text-neutral-100"
        >
          Menu
          <ChevronRight size={15} strokeWidth={2} aria-hidden />
        </button>
      </div>
      <p className="m-0 mt-3 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
        Below the header breakpoint the default bar collapses into this sheet instead of a second modal.
      </p>

      <Sheet
        side="right"
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setGroup(null);
        }}
      >
        <SheetContent size="sm" className="overflow-y-auto">
          {group === null ? (
            <>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <ul className="m-0 flex list-none flex-col p-0">
                {SHEET_GROUPS.map((entry, index) => (
                  <li key={entry.label}>
                    <button
                      type="button"
                      onClick={() => setGroup(index)}
                      className="flex w-full items-center justify-between border-b border-neutral-100 px-1 py-3.5 text-left text-[14px] font-medium text-neutral-800 outline-none transition-colors hover:text-neutral-950 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:text-neutral-100"
                    >
                      {entry.label}
                      <ChevronRight size={16} aria-hidden className="text-neutral-400" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <SheetHeader>
                <SheetTitle>{SHEET_GROUPS[group].label}</SheetTitle>
              </SheetHeader>
              <button
                type="button"
                onClick={() => setGroup(null)}
                className="mb-2 inline-flex items-center gap-1 text-[13px] font-medium text-neutral-600 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-300"
              >
                <ChevronLeft size={15} strokeWidth={2} aria-hidden />
                Back to menu
              </button>
              <ul className="m-0 flex list-none flex-col p-0">
                {SHEET_GROUPS[group].items.map((item) => (
                  <li key={item}>
                    <Link
                      href="/systems/op-ph"
                      onClick={() => setOpen(false)}
                      className="block border-b border-neutral-100 px-1 py-3 text-[14px] text-neutral-700 outline-none transition-colors hover:text-neutral-950 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:text-neutral-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

const GOV_SITES = [
  { name: "SSS", label: "Social Security System", domain: "sss.gov.ph", href: "https://www.sss.gov.ph" },
  { name: "PhilHealth", label: "Philippine Health Insurance", domain: "philhealth.gov.ph", href: "https://www.philhealth.gov.ph" },
  { name: "Pag-IBIG", label: "Home Development Mutual Fund", domain: "pagibigfund.gov.ph", href: "https://www.pagibigfund.gov.ph" },
  { name: "PhilSys · PSA", label: "Philippine Statistics Authority", domain: "psa.gov.ph", href: "https://psa.gov.ph" },
  { name: "DFA", label: "Foreign Affairs, passports", domain: "dfa.gov.ph", href: "https://dfa.gov.ph" },
  { name: "LTO", label: "Land Transportation Office", domain: "lto.gov.ph", href: "https://www.lto.gov.ph" },
] as const;

/** Item 9 sketch: gov.ph grid command menu. Raycast-like, but a logo-card
 *  grid. Sample directory with initials avatars (no seals): a real list must
 *  be verified site by site before it ships. */
export function GovGridDemo() {
  const icons = useIcons();
  const SearchIcon = icons.search;
  const ExternalIcon = icons.external;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const visible = GOV_SITES.filter((site) =>
    `${site.name} ${site.label} ${site.domain}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="not-typeset rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-[var(--surface-2)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 text-[13px] leading-5 text-neutral-600 dark:text-neutral-300">
          Left-side header trigger opens the directory as a grid dialog, a composition of the
          existing Dialog, not a second Cmd+K palette.
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-neutral-900 px-3.5 py-2 text-[13px] font-medium text-white outline-none transition-colors hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
        >
          gov.ph sites
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent size="xl" position="top" className="p-0">
          <div className="border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
            <DialogTitle>Philippine government websites</DialogTitle>
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-neutral-100 px-3 py-2.5 dark:bg-[var(--surface-2)]">
              <SearchIcon size={16} aria-hidden className="shrink-0 text-neutral-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search agencies, e.g. sss, passport…"
                aria-label="Search government websites"
                className="w-full bg-transparent text-[14px] text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-neutral-100"
              />
            </div>
          </div>
          {visible.length === 0 ? (
            <p className="m-0 px-5 py-10 text-center text-[13px] text-neutral-500 dark:text-neutral-400">
              No agency matches “{query}”.
            </p>
          ) : (
            <ul className="m-0 grid list-none grid-cols-2 gap-3 p-5 sm:grid-cols-3" aria-label="Government websites">
              {visible.map((site) => (
                <li key={site.domain}>
                  <a
                    href={site.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col items-center gap-2 rounded-xl border border-neutral-200 p-4 text-center outline-none transition-colors hover:border-neutral-300 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:hover:border-neutral-700"
                  >
                    <Avatar shape="square" size="lg">
                      <AvatarFallback>
                        {site.name
                          .split(/[\s·-]+/)
                          .filter(Boolean)
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-[13px] font-semibold leading-4 text-neutral-900 dark:text-neutral-50">
                      {site.name}
                    </span>
                    <span className="text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">
                      {site.label}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1 font-mono text-[10px] text-neutral-400">
                      {site.domain}
                      <ExternalIcon size={11} aria-hidden className="opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="m-0 border-t border-neutral-200 px-5 py-3 text-[11px] leading-4 text-neutral-400 dark:border-neutral-800 dark:text-neutral-500">
            Sample directory for the pattern demo. Initials stand in for seals. A shipped directory
            needs a verified site list and clear logo usage per agency.
          </p>
          <div className="px-5 pb-4">
            <Badge color="gray" variant="dot">Prototype, sample data</Badge>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
