import type { ReactNode } from "react";
import Image from "next/image";

/**
 * Faux app windows for the systems gallery — built to the Stageshow still-frame
 * rules with this codebase's own primitives and slot-map icons (no kit, no hand-drawn
 * glyphs): quiet centered-pill window chrome, real words on the subject,
 * bars where filler is, one accent per sector, one family per scene.
 */

/** Window controls in the national reference colors (crimson, sun, cobalt).
 *  Decorative chrome inside aria-hidden faux windows, so they carry no
 *  semantic role. A hairline inset ring keeps them from floating flat. */
function WindowDots() {
  return (
    <div className="flex items-center gap-1.5">
      <span className="size-2 rounded-full bg-[var(--ph-crimson)] ring-1 ring-inset ring-black/10" />
      <span className="size-2 rounded-full bg-[var(--ph-sun)] ring-1 ring-inset ring-black/10" />
      <span className="size-2 rounded-full bg-[var(--ph-cobalt)] ring-1 ring-inset ring-black/10" />
    </div>
  );
}

function Window({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      // Nudged down from center so the tile reads as a ground the panel sits
      // on, heavier at the foot — the reference's bleed, without cropping
      // panel content at small tile sizes.
      className={`flex w-[76%] max-w-[340px] translate-y-[6%] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-surface-4 ${className ?? ""}`}
    >
      {/* Title bar: national-color controls + centered rounded title pill */}
      <div className="flex h-7 shrink-0 items-center justify-between border-b border-border bg-surface-2 px-3">
        <WindowDots />
        <span className="rounded-full bg-active px-2 py-1 text-[10px] font-medium leading-3 text-muted-foreground">
          {title}
        </span>
        <span className="w-9" />
      </div>
      <div className="flex flex-1 flex-col gap-2 px-4 pt-4 pb-7">{children}</div>
    </div>
  );
}

const iconProps = {
  width: 11,
  height: 11,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function DocumentIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 1.5h5L13 5.5v9H4z" />
      <path d="M9 1.5V6h4" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2.5" y="3.5" width="11" height="10" rx="1" />
      <path d="M2.5 6.5h11M5.5 1.5v3M10.5 1.5v3" />
    </svg>
  );
}

/** Document-workspace window shell: header, filter pills and a tinted ground
 *  holding document cards. Decorative; the card copy carries the facts. */
function DocumentsWindow({
  title,
  tabs,
  children,
}: {
  title: string;
  tabs: [string, boolean][];
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden
      className="flex w-[76%] min-w-[76%] max-w-[340px] shrink-0 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-surface-4"
    >
      {/* Window chrome: national-color controls + centered title pill. */}
      <div className="flex h-7 shrink-0 items-center justify-between border-b border-border bg-surface-2 px-3">
        <WindowDots />
        <span className="rounded-full bg-active px-2 py-1 text-[10px] font-medium leading-3 text-muted-foreground">
          {title}
        </span>
        <span className="w-9" />
      </div>
      {/* The issuance register lives inside its own tinted container:
          outer 12px radius minus the 6px inset = 6px inner. */}
      <div className="m-1.5 flex flex-1 flex-col overflow-hidden rounded-md bg-surface-2/70">
        <div className="flex shrink-0 items-center gap-1 overflow-hidden px-2 pb-1 pt-1.5">
          {tabs.map(([label, active]) => (
            <span
              key={label}
              className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[8px] leading-3 ${
                active
                  ? "border-transparent bg-active font-medium text-foreground"
                  : "border-border text-muted-foreground"
              }`}
            >
              {label}
            </span>
          ))}
        </div>
        <div className="flex flex-1 gap-1 overflow-hidden px-1 pb-1">{children}</div>
      </div>
    </div>
  );
}

/** One white document card on the tinted ground. */
function DocumentCard({
  icon,
  title,
  meta,
  children,
}: {
  icon: ReactNode;
  title: string;
  meta: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xs border border-border/60 bg-card px-2 py-1.5 shadow-surface-1">
      <span className="text-muted-foreground">{icon}</span>
      <p className="mt-0.5 line-clamp-1 text-[9px] font-semibold leading-[1.25] text-foreground">{title}</p>
      <p className="text-[8px] leading-3 text-muted-foreground">{meta}</p>
      <div className="mt-1 flex flex-col gap-0.5">{children}</div>
    </div>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-1 text-[8px] leading-[1.35] text-muted-foreground">
      <span aria-hidden className="mt-[3px] size-[2px] shrink-0 rounded-full bg-muted-foreground" />
      <span className="line-clamp-1">{children}</span>
    </p>
  );
}

const WINDOWS: Record<string, ReactNode> = {
  "pilipinas-gov": (
    <Window title="pilipinas.harv.computer">
      <div className="flex h-6 items-center gap-1.5 rounded-md border border-border bg-surface-2 px-2">
        <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
        <span className="text-[9px] text-muted-foreground">Search services…</span>
      </div>
      {[
        ["National ID — PhilSys", true],
        ["Passport appointment", false],
        ["Driver's license renewal", false],
        ["PSA birth certificate", false],
      ].map(([label, active]) => (
        <div
          key={label as string}
          className={`-mx-2.5 flex items-center justify-between gap-2 rounded px-2.5 py-1 ${active ? "bg-active" : ""}`}
        >
          <span className={`text-[10px] leading-tight ${active ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
            {label as string}
          </span>
          <span className="font-mono text-[8px] text-muted-foreground">↵</span>
        </div>
      ))}
      <p className="mt-auto text-right font-mono text-[8px] text-muted-foreground">4 of 1,240 services</p>
    </Window>
  ),
  philsys: (
    <Window title="philsysid.gov.ph">
      <div className="flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-full bg-[#1B3A5F]">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#C9A227" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 4 4L19 7" /></svg>
        </span>
        <div className="flex flex-col">
          <span className="text-[10px] font-semibold leading-tight">ePhilID ready for pickup</span>
          <span className="text-[8px] text-muted-foreground">Robinsons Place Manila</span>
        </div>
      </div>
      <div className="mt-1 rounded-md border border-border bg-surface-2 p-2">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground">Reference</p>
        <p className="font-mono text-[12px] font-medium tabular-nums">2026-0271-8891</p>
        <p className="mt-1 text-[8px] text-muted-foreground">Bring one valid ID and this reference.</p>
      </div>
    </Window>
  ),
  philhealth: (
    <Window title="philhealth.gov.ph">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold">Claims · Nov 2026</span>
        <span className="font-mono text-[9px] text-muted-foreground">3 rows</span>
      </div>
      {[
        ["Maternity benefit", "Approved"],
        ["Outpatient consultation", "Processing"],
        ["Annual physical", "Paid"],
      ].map(([title, status]) => (
        <div key={title as string} className="flex items-center justify-between gap-2 border-b border-border pb-1 last:border-b-0">
          <div className="flex flex-col">
            <span className="text-[9px] font-medium leading-tight text-foreground">{title as string}</span>
            <span className="text-[8px] text-muted-foreground">₱8,200.00</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-active px-1.5 py-0.5 text-[8px] font-semibold text-foreground">
            <span
              aria-hidden
              className={`size-1.5 rounded-full ${status === "Approved" ? "bg-success" : status === "Processing" ? "bg-warning" : "bg-muted-foreground"}`}
            />
            {status as string}
          </span>
        </div>
      ))}
      <p className="mt-auto text-right font-mono text-[10px] font-medium">₱24,600<span className="text-[8px] text-muted-foreground"> total</span></p>
    </Window>
  ),
  "op-ph": (
    <Window title="op-proper.gov.ph">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">Independent study</p>
      <p className="text-[11px] font-semibold leading-[1.25] text-foreground">
        What the office does, and where the paper is.
      </p>
      {[
        ["The office", "01"],
        ["Announcements", "02"],
        ["Issuances", "03"],
      ].map(([label, n]) => (
        <div key={n as string} className="-mx-2.5 flex items-center justify-between gap-2 border-t border-border px-2.5 py-1">
          <span className="text-[9px] font-medium leading-tight text-foreground">{label as string}</span>
          <span className="font-mono text-[8px] text-muted-foreground">{n as string}</span>
        </div>
      ))}
    </Window>
  ),
  /** Centered faux window over the OP PH photograph: the issuance register as
   *  a document workspace, grounded in the OP PH entry's own register. */
  "op-ph-entry": (
    <DocumentsWindow
      title="op-proper.gov.ph"
      tabs={[
        ["Issuances", true],
        ["Notices", false],
        ["References", false],
      ]}
    >
      <DocumentCard
        icon={<DocumentIcon />}
        title="Memorandum Circular No. 141"
        meta="Office of the President ? 23 Nov 2026"
      >
        <Bullet>Directing agencies on common-use procurement</Bullet>
        <Bullet>Summary only; read the official source</Bullet>
      </DocumentCard>
      {/* One card below 340px: two would shrink to slivers. */}
      <div className="hidden min-w-0 flex-1 @[340px]/faux:flex">
        <DocumentCard
          icon={<DocumentIcon />}
          title="Memorandum Circular No. 140"
          meta="Office of the President ? 05 Nov 2026"
        >
          <Bullet>Administrative matters for executive offices</Bullet>
          <Bullet>Official copy on the Gazette</Bullet>
        </DocumentCard>
      </div>
    </DocumentsWindow>
  ),
  /** Centered faux window over the Official Gazette photograph: a print
   *  edition slip with the masthead, issue record and layered pages. Its own
   *  composition, deliberately unlike the OP document workspace. */
  "official-gazette-entry": (
    <div
      aria-hidden
      className="flex w-[76%] min-w-[76%] max-w-[340px] shrink-0 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-surface-4"
    >
      <div className="flex h-7 shrink-0 items-center justify-between border-b border-border bg-surface-2 px-3">
        <WindowDots />
        <span className="rounded-full bg-active px-2 py-1 text-[10px] font-medium leading-3 text-muted-foreground">
          officialgazette.gov.ph
        </span>
        <span className="w-9" />
      </div>
      <div className="flex flex-col items-center gap-1 px-4 pt-4 text-center">
        <Image
          src="/systems/official-gazette-title.webp"
          alt=""
          width={150}
          height={29}
          className="h-7 w-auto object-contain"
        />
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
          Republic of the Philippines
        </p>
        <div className="mt-1 flex w-full items-baseline justify-between gap-2 border-t border-border pt-1.5">
          <p className="font-display text-[14px] leading-none text-foreground">
            Vol. 115 <span className="text-muted-foreground">·</span> No. 39
          </p>
          <p className="font-mono text-[8px] tabular-nums text-muted-foreground">30 Sep 2019</p>
        </div>
      </div>
      {/* Layered print pages, flush to the window foot. Each sheet steps in
          by 6px so the stack reads as one bound edition. */}
      <div className="relative mt-3 h-10">
        <div className="absolute inset-x-5 top-2 bottom-0 rounded-t-md border border-border bg-card shadow-surface-1" />
        <div className="absolute inset-x-3.5 top-1 bottom-0 rounded-t-md border border-border bg-card shadow-surface-2" />
        <div className="absolute inset-x-2 top-0 bottom-0 rounded-t-md border border-border bg-card px-3 pt-2 shadow-surface-3">
          <div className="space-y-1">
            <span className="block h-px w-3/4 bg-border" />
            <span className="block h-px w-full bg-border" />
            <span className="block h-px w-2/3 bg-border" />
          </div>
        </div>
      </div>
    </div>
  ),
  pagibig: (
    <Window title="pagibigfund.gov.ph">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">Housing loan</p>
      <p className="font-mono text-[18px] font-medium leading-none tabular-nums">₱8,412<span className="text-[11px] text-muted-foreground">.00/mo</span></p>
      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-active">
        <div className="h-full w-[89%] rounded-full bg-warning" />
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-[9px] text-muted-foreground">214 of 240 months</span>
        <span className="font-mono text-[9px] font-medium">89%</span>
      </div>
      <p className="mt-auto flex items-center justify-center gap-1 rounded-md bg-active px-2 py-1.5 text-center text-[9px] font-semibold text-foreground">
        <span aria-hidden className="size-1.5 rounded-full bg-success" />
        On track to payoff 2044
      </p>
    </Window>
  ),
  lto: (
    <Window title="lto.gov.ph">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">Vehicle registration</p>
      <p className="font-mono text-[18px] font-medium leading-none tracking-[0.1em]">NBA 2041</p>
      <div className="flex items-baseline justify-between">
        <span className="text-[9px] text-muted-foreground">Due 2026-07-31</span>
        <span className="text-[9px] text-muted-foreground">₱390.00</span>
      </div>
      <div className="mt-1 flex h-6 items-center justify-center rounded-md bg-warning text-[10px] font-semibold text-neutral-950">
        Renew online
      </div>
      <p className="text-center text-[8px] text-muted-foreground">Surcharge ₱500 applies after deadline</p>
    </Window>
  ),
  dfa: (
    <Window title="passport.gov.ph">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">Passport appointment</p>
      <p className="font-mono text-[16px] font-medium leading-none">Dec 3 · 09:40<span className="text-[10px] text-muted-foreground"> AM</span></p>
      <p className="text-[9px] leading-3 text-muted-foreground">ASEANA site · ref 2603-114-7781</p>
      <p className="text-[9px] leading-3 text-muted-foreground">Bring this confirmation + one valid ID</p>
      <div className="mt-auto flex h-6 items-center justify-center rounded-md border border-border text-[9px] font-medium text-foreground">Add to calendar</div>
    </Window>
  ),
  dswd: (
    <Window title="dswd.gov.ph">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">4Ps · Health grant</p>
      <p className="font-mono text-[20px] font-medium leading-none tabular-nums">₱750.00</p>
      <p className="text-[9px] leading-3 text-muted-foreground">Release week: Dec 8</p>
      <p className="text-[9px] leading-3 text-muted-foreground">Barangay Rizal hall · Quezon City</p>
      <div className="mt-auto flex h-6 items-center justify-center rounded-md bg-foreground text-[9px] font-semibold text-background">See full schedule</div>
    </Window>
  ),
};

/**
 * Faux app window per system — a real, quiet window with the sector's subject
 * as the one thing that is words; everything else bars, dots or numbers.
 */
export function FauxWindow({ slug }: { slug: string }) {
  return (
    <div className="@container/faux relative flex h-full w-full items-center justify-center overflow-hidden">
      {WINDOWS[slug] ?? WINDOWS["pilipinas-gov"]}
    </div>
  );
}
