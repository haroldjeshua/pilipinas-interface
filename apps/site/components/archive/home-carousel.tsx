import type { ReactNode } from "react";

// ARCHIVED 2026-11-27. Replaced on the home page by the concept marquee in
// components/home-marquee.tsx. Kept for reference; not imported or built.
//
// One mini component sketch per @pilipinas item, tinted to our neutral theme.
interface CarouselItem {
  id: string;
  label: string;
  preview: ReactNode;
}

function Chip({ tone, children }: { tone: "ok" | "warn" | "info"; children: string }) {
  const styles = {
    ok: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    warn: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    info: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  } as const;
  return (
    <span className={`inline-flex h-5 items-center rounded-full px-2 text-[10px] font-medium ${styles[tone]}`}>
      {children}
    </span>
  );
}

const GROTESQUE: ReactNode = (
  <>
    <div className="flex items-center gap-2">
      <span className="inline-flex h-7 items-center rounded-md bg-neutral-900 px-3 text-[11px] font-medium text-white dark:bg-white dark:text-neutral-900">
        Publish
      </span>
      <span className="inline-flex h-7 items-center rounded-md border border-neutral-200 px-3 text-[11px] font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-300">
        Reject
      </span>
    </div>
    <p className="mt-3 font-mono text-[9px] text-neutral-400 dark:text-neutral-500">@pilipinas/button</p>
  </>
);

const BADGE: ReactNode = (
  <>
    <div className="flex flex-col items-start gap-1.5">
      <Chip tone="ok">VERIFIED</Chip>
      <Chip tone="warn">PENDING</Chip>
    </div>
    <p className="mt-3 font-mono text-[9px] text-neutral-400 dark:text-neutral-500">@pilipinas/badge</p>
  </>
);

const BANNER: ReactNode = (
  <>
    <div className="rounded-md border-l-4 border-amber-400 bg-amber-50 px-2 py-1.5 dark:bg-amber-400/5">
      <p className="text-[9px] font-semibold leading-snug text-amber-950 dark:text-amber-100">Your ePhilID is ready for pickup.</p>
    </div>
    <p className="mt-2.5 font-mono text-[9px] text-neutral-400 dark:text-neutral-500">@pilipinas/banner</p>
  </>
);

const TABLE: ReactNode = (
  <>
    <div className="w-full font-mono text-[9px] leading-relaxed text-neutral-500 dark:text-neutral-400">
      <div className="flex justify-between border-b border-neutral-200 pb-1 dark:border-neutral-700"><span>Dela Cruz, M.</span><span>verified</span></div>
      <div className="flex justify-between border-b border-neutral-200 py-1 dark:border-neutral-700"><span>Santos, J.</span><span>pending</span></div>
      <div className="flex justify-between py-1"><span>Reyes, A.</span><span>review</span></div>
    </div>
    <p className="mt-2.5 font-mono text-[9px] text-neutral-400 dark:text-neutral-500">@pilipinas/table</p>
  </>
);

const SWITCH: ReactNode = (
  <>
    <div className="flex items-center justify-between gap-3">
      <span className="text-[11px] text-neutral-700 dark:text-neutral-200">Consent to terms</span>
      <span className="flex h-5 w-9 items-center rounded-full bg-neutral-900 px-0.5 dark:bg-neutral-100">
        <span className="size-4 rounded-full bg-white dark:bg-neutral-900" />
      </span>
    </div>
    <p className="mt-3 font-mono text-[9px] text-neutral-400 dark:text-neutral-500">@pilipinas/switch</p>
  </>
);

const CHECKBOX: ReactNode = (
  <>
    <div className="space-y-1.5 text-[10px] text-neutral-600 dark:text-neutral-300">
      {["PSN verified", "Barangay cert attached", "2 of 3 done"].map((label, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <span className={`flex size-3 items-center justify-center rounded-[3px] border text-[8px] ${i < 2 ? "border-emerald-600 bg-emerald-600 text-white" : "border-neutral-300"}`}>{i < 2 ? "✓" : null}</span>
          {label}
        </div>
      ))}
    </div>
    <p className="mt-2.5 font-mono text-[9px] text-neutral-400 dark:text-neutral-500">@pilipinas/checkbox</p>
  </>
);

const CASCADE: ReactNode = (
  <>
    <div className="flex flex-col gap-1">
      {["Rehiyon", "Lalawigan", "Lungsod/Bayan"].map((label) => (
        <div key={label} className="w-28 rounded border border-neutral-200 px-1.5 py-0.5 text-[9px] text-neutral-500 dark:border-neutral-700">{label}</div>
      ))}
    </div>
    <p className="mt-2 font-mono text-[9px] text-neutral-400 dark:text-neutral-500">@pilipinas/location-selector</p>
  </>
);

const ID_INPUT: ReactNode = (
  <>
    <div>
      <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-neutral-400">UMID / SSS ID</p>
      <p className="mt-1 font-mono text-[11px] tabular-nums text-neutral-800 dark:text-neutral-100">12-3456789-0</p>
      <p className="mt-1 text-[9px] leading-3 text-emerald-700 dark:text-emerald-400">Format valid</p>
    </div>
    <p className="mt-2 font-mono text-[9px] text-neutral-400 dark:text-neutral-500">@pilipinas/government-id-input</p>
  </>
);

const BREADCRUMB: ReactNode = (
  <>
    <p className="font-mono text-[10px] text-neutral-500 dark:text-neutral-400">Home <span aria-hidden>/</span> Forms <span aria-hidden>/</span> Scholarship</p>
    <p className="mt-2 font-mono text-[9px] text-neutral-400 dark:text-neutral-500">@pilipinas/breadcrumb</p>
  </>
);

const CARD: ReactNode = (
  <>
    <div className="flex items-start gap-2">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-neutral-100 font-mono text-[10px] dark:bg-neutral-800">₱</span>
      <div className="flex flex-col items-start">
        <span className="text-[10px] font-medium leading-tight text-neutral-800 dark:text-neutral-100">₱7,500/mo</span>
        <span className="text-[9px] leading-tight text-neutral-400">4Ps release week</span>
      </div>
    </div>
    <p className="mt-2 font-mono text-[9px] text-neutral-400 dark:text-neutral-500">@pilipinas/card</p>
  </>
);

const TILES: CarouselItem[] = [
  { id: "button", label: "Button", preview: GROTESQUE },
  { id: "badge", label: "Badge", preview: BADGE },
  { id: "banner", label: "Banner", preview: BANNER },
  { id: "table", label: "Table", preview: TABLE },
  { id: "switch", label: "Switch", preview: SWITCH },
  { id: "checkbox", label: "Checkbox", preview: CHECKBOX },
  { id: "psgc", label: "Location Selector", preview: CASCADE },
  { id: "umid", label: "Government ID Input", preview: ID_INPUT },
  { id: "breadcrumb", label: "Breadcrumb", preview: BREADCRUMB },
  { id: "card", label: "Card", preview: CARD },
];

/**
 * The home hero's component marquee — replaces the scattered collage.
 * aria-hidden (the tiles out-shout the real copy otherwise); pauses on hover;
 * the reduced-motion branch is a static scrollable row, no travel.
 */
export function HomeCarousel() {
  return (
    <div className="pointer-events-auto relative w-full overflow-hidden py-6">
      <div className="marquee flex w-max items-stretch gap-4 px-4" style={{ animation: "marquee 70s linear infinite" }}>
        {[...TILES, ...TILES].map((tile, i) => (
          <div
            key={`${tile.id}-${i}`}
            aria-hidden
            className="flex w-52 shrink-0 flex-col justify-center rounded-xl border border-neutral-200 bg-white px-4 py-3 text-left shadow-sm dark:border-neutral-800 dark:bg-neutral-800/40"
          >
            {tile.preview}
          </div>
        ))}
      </div>
      {/* Edge fades so tiles dissolve into the page at both rims */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--surface-1)] to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--surface-1)] to-transparent" />
    </div>
  );
}
