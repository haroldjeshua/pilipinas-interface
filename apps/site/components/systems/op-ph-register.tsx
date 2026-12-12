"use client";

import { useState } from "react";

const FILTERS = ["All", "Issuances", "Notices", "References"] as const;
type Filter = (typeof FILTERS)[number];

const OP_HOME = "https://op-proper.gov.ph/";
const MC_LIST =
  "https://www.officialgazette.gov.ph/section/laws/executive-issuances/memorandum-circulars/";
const MC_141 =
  "https://www.officialgazette.gov.ph/2026/11/23/memorandum-circular-no-141-s-2026/";

interface Tile {
  mark: string;
  kind: Exclude<Filter, "All">;
  title: string;
  meta: string;
  sub: string;
  href: string;
}

const TILES: Tile[] = [
  {
    mark: "MC · 2026",
    kind: "Issuances",
    title: "Memorandum Circular No. 141",
    meta: "Signed 23 Nov 2026",
    sub: "Office of the President · Official Gazette",
    href: MC_141,
  },
  {
    mark: "NOTICE",
    kind: "Notices",
    title: "Bid bulletin, common-use supplies",
    meta: "Procurement notice",
    sub: "Official notice holds deadlines",
    href: MC_LIST,
  },
  {
    mark: "REF",
    kind: "References",
    title: "2026 holidays",
    meta: "Reference",
    sub: "No action needed",
    href: OP_HOME,
  },
];

const ALLO = "var(--font-allo), 'Allo', ui-sans-serif, system-ui, sans-serif";

/** Mini document sheet inside a tile. Decorative: the caption carries the facts. */
function Sheet({ mark }: { mark: string }) {
  return (
    <div
      aria-hidden
      style={{
        background: "#FFFFFF",
        width: 92,
        height: 124,
        borderRadius: 2,
        boxShadow: "0 2px 10px rgb(21 21 21 / 0.12)",
        padding: 12,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div style={{ height: 3, width: 30, background: "#8C2F2F" }} />
      <p
        style={{
          fontFamily: "var(--font-paper-mono), ui-monospace, monospace",
          fontSize: 9,
          letterSpacing: "0.08em",
          color: "#151515",
          margin: 0,
        }}
      >
        {mark}
      </p>
      {[80, 62, 70].map((w, i) => (
        <div key={i} style={{ height: 4, width: `${w}%`, background: "#D9D9D0", borderRadius: 2 }} />
      ))}
    </div>
  );
}

/**
 * OP PH archive register. Tiles, not cards: a quiet field, a document sheet,
 * and a plain caption with provenance. Filters are real controls; the tile
 * grid narrows and announces the count. Samples only, summaries labeled.
 */
export function OpRegister() {
  const [filter, setFilter] = useState<Filter>("All");
  const tiles = filter === "All" ? TILES : TILES.filter((t) => t.kind === filter);

  return (
    <div>
      <div data-op-filters role="group" aria-label="Archive filters">
        {FILTERS.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {tiles.length} {tiles.length === 1 ? "record" : "records"} shown
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {tiles.map((tile) => (
          <a
            key={tile.title}
            href={tile.href}
            target="_blank"
            rel="noopener noreferrer"
            className="op-ph-press block outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <div
              className="op-ph-tilefield flex h-[180px] items-center justify-center rounded"
              style={{ background: "#E1E1D9" }}
            >
              <Sheet mark={tile.mark} />
            </div>
            <p style={{ fontFamily: ALLO }} className="mt-4 text-[16px] font-medium leading-snug text-foreground">
              {tile.title}
            </p>
            <p style={{ fontFamily: ALLO, color: "#4E4E47" }} className="mt-1 text-[14px] leading-snug">
              {tile.meta}
            </p>
            <p style={{ fontFamily: ALLO, color: "#6B6B6B" }} className="mt-0.5 text-[13px] leading-snug">
              {tile.sub}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
