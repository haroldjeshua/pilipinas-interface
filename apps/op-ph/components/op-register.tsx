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
      className="flex h-[158px] w-[118px] flex-col gap-2 border border-[var(--op-line)] bg-[var(--op-paper)] p-3.5 shadow-[0_14px_30px_rgba(21,21,21,0.08)]"
    >
      <div className="h-[3px] w-[26px] bg-[var(--op-oxide)]" />
      <p data-op-mono className="text-[7px] tracking-[0.08em]">
        {mark}
      </p>
      {[80, 62, 70, 54].map((width) => (
        <div
          key={width}
          className="h-[3px] bg-[#D9D9D0]"
          style={{ width: `${width}%` }}
        />
      ))}
    </div>
  );
}

function Tile({ tile }: { tile: RegisterTileData }) {
  const inner = (
    <>
      <div className="flex h-[210px] items-center justify-center bg-[var(--op-tile)] transition-colors duration-150 group-hover:bg-[#D8D8CD] motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-active:scale-[0.98]">
        <Sheet mark={tile.mark} />
      </div>
      <p data-op-display className="mt-4 text-xl leading-tight">
        {tile.title}
      </p>
      <p className="mt-1 font-serif text-[15px] leading-snug text-[#4E4E47]">
        {tile.meta}
      </p>
      <p
        data-op-mono
        className="mt-0.5 text-[9px] leading-snug text-[var(--op-graphite)]"
      >
        {tile.sub}
      </p>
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
 * OP PH archive register. Tiles, not cards: a quiet field, a document sheet,
 * and a plain caption with provenance. Filters are real controls; the tile
 * grid narrows and announces the count.
 */
export function OpRegister() {
  const [filter, setFilter] = useState<Filter>("All");
  const tiles =
    filter === "All" ? REGISTER_TILES : REGISTER_TILES.filter((t) => t.kind === filter);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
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
        <p
          data-op-mono
          className="text-[9px] tracking-[0.06em] text-[var(--op-graphite)]"
        >
          SAMPLES · LABELLED SUMMARIES
        </p>
      </div>

      <p aria-live="polite" className="sr-only">
        {tiles.length} {tiles.length === 1 ? "record" : "records"} shown
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {tiles.map((tile) => (
          <Tile key={tile.title} tile={tile} />
        ))}
      </div>

      <p className="mt-10 font-serif text-base text-[var(--op-graphite)]">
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
