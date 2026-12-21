"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { REGISTER_TILES, MC_LIST_URL, type RegisterTileData } from "@/lib/documents";

const FILTERS = ["All", "Issuances", "Notices", "References"] as const;
type Filter = (typeof FILTERS)[number];

/** Mini document sheet inside a tile. Decorative: the caption carries the facts. */
function Sheet({ mark }: { mark: string }) {
  return (
    <div
      aria-hidden
      className="flex h-[124px] w-[92px] flex-col gap-2 rounded-[2px] bg-white p-3 shadow-[0_2px_10px_rgb(21_21_21/0.12)]"
    >
      <div className="h-[3px] w-[30px] bg-[var(--op-oxide)]" />
      <p data-op-mono className="m-0 text-[9px] tracking-[0.08em]">
        {mark}
      </p>
      {[80, 62, 70].map((w) => (
        <div key={w} className="h-1 rounded-[2px] bg-[#d9d9d0]" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

function Tile({ tile }: { tile: RegisterTileData }) {
  const inner = (
    <>
      <div className="flex h-[180px] items-center justify-center rounded bg-[var(--op-tile)] transition-colors group-hover:bg-[#d8d8cd] motion-safe:group-active:scale-[0.98]">
        <Sheet mark={tile.mark} />
      </div>
      <p className="mt-4 text-base leading-snug font-medium">{tile.title}</p>
      <p className="mt-1 text-sm leading-snug text-[#4e4e47]">{tile.meta}</p>
      <p className="mt-0.5 text-[13px] leading-snug text-[var(--op-graphite)]">{tile.sub}</p>
    </>
  );
  const className =
    "group block outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]";
  return tile.external ? (
    <a href={tile.href} target="_blank" rel="noopener noreferrer" className={className}>
      {inner}
    </a>
  ) : (
    <Link href={tile.href} className={className}>
      {inner}
    </Link>
  );
}

/**
 * OP PH archive register — tiles, not cards (DESIGN.md). Filters are real
 * toggle buttons; the grid narrows and announces the count.
 */
export function OpRegister() {
  const [filter, setFilter] = useState<Filter>("All");
  const tiles = filter === "All" ? REGISTER_TILES : REGISTER_TILES.filter((t) => t.kind === filter);

  return (
    <div>
      <div role="group" aria-label="Archive filters" className="flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <Button
            key={item}
            type="button"
            size="compact"
            variant="outline"
            aria-pressed={filter === item}
            active={filter === item}
            onClick={() => setFilter(item)}
            className="rounded-full"
          >
            {item}
          </Button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {tiles.length} {tiles.length === 1 ? "record" : "records"} shown
      </p>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {tiles.map((tile) => (
          <Tile key={tile.title} tile={tile} />
        ))}
      </div>
      <p className="mt-10 text-sm text-[var(--op-graphite)]">
        Sample records only; summaries are labelled. Browse the full archive on the{" "}
        <a
          href={MC_LIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          Official Gazette
        </a>
        .
      </p>
    </div>
  );
}
