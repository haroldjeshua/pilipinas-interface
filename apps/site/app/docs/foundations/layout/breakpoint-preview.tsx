"use client";

import { useState } from "react";
import { LabChip, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

// Each breakpoint keeps a screen-like aspect — phone portrait, tablet 4:3,
// desktop widescreen — so the shell reads as a screen, not a squat strip.
const WIDTHS = [
  { label: "Mobile", px: 390, aspect: "9 / 16", active: [] },
  { label: "sm", px: 640, aspect: "4 / 3", active: ["sm"] },
  { label: "md", px: 768, aspect: "4 / 3", active: ["sm", "md"] },
  { label: "lg", px: 1024, aspect: "16 / 10", active: ["sm", "md", "lg"] },
  { label: "xl", px: 1280, aspect: "16 / 9", active: ["sm", "md", "lg", "xl"] },
  { label: "Wide", px: 1440, aspect: "21 / 9", active: ["sm", "md", "lg", "xl"] },
] as const;

type InterfaceKind = "docs" | "form" | "records" | "app";

const INTERFACES: { value: InterfaceKind; label: string }[] = [
  { value: "docs", label: "Docs shell" },
  { value: "form", label: "Service form" },
  { value: "records", label: "Records" },
  { value: "app", label: "Mobile app" },
];

/** The docs shell itself: rails arrive at the breakpoints the real shell
 *  uses, so the rule is visible. Mobile is shown at a reduced width so its
 *  portrait screen fits the lab. */
function DocsShellPreview({ px }: { px: number }) {
  const showLeft = px >= 1024;
  const showRight = px >= 1280;
  const floatingMenu = px < 768;

  return (
    <>
      <div
        aria-hidden
        className="w-16 shrink-0 flex-col gap-1.5 border-r border-neutral-200 p-3 dark:border-neutral-700"
        style={{ display: showLeft ? "flex" : "none" }}
      >
        {["w-full", "w-3/4", "w-5/6", "w-2/3"].map((w, i) => (
          <span key={i} className={cn("h-1.5 rounded-sm bg-neutral-200 dark:bg-neutral-700", w)} />
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="h-2 w-16 rounded-sm bg-neutral-300 dark:bg-neutral-600" />
          <span
            className="h-4 w-10 rounded-md bg-neutral-900 dark:bg-neutral-100"
            style={{ display: floatingMenu ? "block" : "none" }}
          />
        </div>
        {["w-1/2", "w-full", "w-11/12", "w-4/5", "w-3/4", "w-2/3"].map((w, i) => (
          <span key={i} className={cn("h-1.5 rounded-sm bg-neutral-100 dark:bg-neutral-800", w)} />
        ))}
        <span className="mt-auto h-5 w-20 rounded-md bg-neutral-200 dark:bg-neutral-700" />
      </div>
      <div
        aria-hidden
        className="w-12 shrink-0 flex-col gap-1.5 border-l border-neutral-200 p-3 dark:border-neutral-700"
        style={{ display: showRight ? "flex" : "none" }}
      >
        {["w-full", "w-2/3", "w-5/6"].map((w, i) => (
          <span key={i} className={cn("h-1.5 rounded-sm bg-neutral-200 dark:bg-neutral-700", w)} />
        ))}
      </div>
    </>
  );
}

/** A resumable application form (Research 05): one column, fields sized to
 *  their information, primary action full width on phones, and a summary
 *  rail that only joins at lg. Step dots name the place in the flow. */
function FormPreview({ px }: { px: number }) {
  const showAside = px >= 1024;
  return (
    <div aria-hidden className="flex min-w-0 flex-1">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-neutral-200 px-3 py-2.5 dark:border-neutral-700">
          <span className="text-[11px] font-semibold text-neutral-900 dark:text-neutral-100">
            Scholarship application
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-neutral-900 dark:bg-neutral-100" />
            <span className="size-2.5 rounded-full border-2 border-neutral-900 dark:border-neutral-100" />
            <span className="size-2 rounded-full border border-neutral-300 dark:border-neutral-600" />
            <span className="size-2 rounded-full border border-neutral-300 dark:border-neutral-600" />
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-2.5 p-3">
          <div className="mx-auto flex w-full max-w-[340px] flex-col gap-2.5">
            {["w-2/3", "w-full", "w-3/5"].map((w, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className={cn("h-1.5 rounded-sm bg-neutral-300 dark:bg-neutral-600", w === "w-full" ? "w-16" : "w-20")} />
                <span className={cn("h-8 rounded-md border border-neutral-300 bg-white dark:border-neutral-600 dark:bg-neutral-900", w)} />
              </div>
            ))}
            <span className="h-1.5 w-3/5 rounded-sm bg-neutral-200 dark:bg-neutral-700" />
          </div>
        </div>
        <div className="border-t border-neutral-200 p-3 dark:border-neutral-700">
          <div
            className={cn(
              "h-9 rounded-md bg-neutral-900 dark:bg-neutral-100",
              px < 640 ? "w-full" : "ml-auto w-28"
            )}
          />
        </div>
      </div>
      <div
        className="w-44 shrink-0 flex-col gap-1.5 border-l border-neutral-200 p-3 dark:border-neutral-700"
        style={{ display: showAside ? "flex" : "none" }}
      >
        <span className="h-1.5 w-16 rounded-sm bg-neutral-300 dark:bg-neutral-600" />
        {["w-full", "w-4/5", "w-3/5"].map((w, i) => (
          <span key={i} className={cn("h-1.5 rounded-sm bg-neutral-100 dark:bg-neutral-800", w)} />
        ))}
        <span className="mt-auto h-5 w-full rounded-md bg-neutral-200 dark:bg-neutral-700" />
      </div>
    </div>
  );
}

const RECORDS = [
  { name: "Juan Dela Cruz", amount: "₱1,200.00", date: "Dec 12", status: "Approved" },
  { name: "Maria Clara Santos", amount: "₱850.00", date: "Dec 11", status: "Pending" },
  { name: "Jose Rizal Reyes", amount: "₱2,400.00", date: "Dec 10", status: "Approved" },
];

/** A barangay ledger: the table sheds columns as space shrinks (amount at
 *  md, date at sm) instead of scrolling sideways or crushing text. Numbers
 *  stay right-aligned at every width. */
function RecordsPreview({ px }: { px: number }) {
  const showAmount = px >= 768;
  const showDate = px >= 640;
  const cols = `minmax(0,1fr)${showAmount ? " 76px" : ""}${showDate ? " 56px" : ""} 64px`;

  return (
    <div aria-hidden className="flex min-w-0 flex-1 flex-col gap-2 p-3">
      <div className="flex items-center gap-2">
        <span className="flex h-8 flex-1 items-center rounded-md border border-neutral-300 px-2 text-[11px] text-neutral-400 dark:border-neutral-600">
          Search records…
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-md border border-neutral-300 text-[10px] font-medium dark:border-neutral-600">
          Filter
        </span>
      </div>
      <div className="overflow-hidden rounded-md border border-neutral-200 dark:border-neutral-700">
        <div
          className="grid gap-2 border-b border-neutral-200 bg-neutral-50 px-2 py-1.5 text-[10px] font-medium text-neutral-500 dark:border-neutral-800 dark:bg-neutral-800/60"
          style={{ gridTemplateColumns: cols }}
        >
          <span>Applicant</span>
          {showAmount ? <span className="text-right">Amount</span> : null}
          {showDate ? <span>Date</span> : null}
          <span className="text-right">Status</span>
        </div>
        {RECORDS.map((row) => (
          <div
            key={row.name}
            className="grid items-center gap-2 border-b border-neutral-100 px-2 py-1.5 text-[11px] last:border-b-0 dark:border-neutral-800"
            style={{ gridTemplateColumns: cols }}
          >
            <span className="truncate font-medium text-neutral-800 dark:text-neutral-200">{row.name}</span>
            {showAmount ? <span className="text-right tabular-nums">{row.amount}</span> : null}
            {showDate ? <span className="tabular-nums text-neutral-500">{row.date}</span> : null}
            <span className="justify-self-end rounded-full bg-neutral-900 px-1.5 py-0.5 text-[8px] font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">
              {row.status}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between gap-2">
        <span className="font-mono text-[9px] text-neutral-400">1–3 of 128</span>
        <span className="flex gap-1">
          <span className="flex size-5 items-center justify-center rounded border border-neutral-300 text-[10px] dark:border-neutral-600">‹</span>
          <span className="flex size-5 items-center justify-center rounded bg-neutral-900 text-[10px] font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">1</span>
          <span className="flex size-5 items-center justify-center rounded border border-neutral-300 text-[10px] dark:border-neutral-600">›</span>
        </span>
      </div>
    </div>
  );
}

/** A phone-first app shell: bottom navigation under md becomes a slim icon
 *  rail at md and up, the same content reorganized rather than shrunk. */
function AppPreview({ px }: { px: number }) {
  const icons = useIcons();
  const HomeIcon = icons.home;
  const FileIcon = icons.file;
  const BellIcon = icons.bell;
  const UserIcon = icons.user;
  const wide = px >= 768;
  const navItems = [
    { Icon: HomeIcon, label: "Home", active: true },
    { Icon: FileIcon, label: "Records", active: false },
    { Icon: BellIcon, label: "Alerts", active: false },
    { Icon: UserIcon, label: "Profile", active: false },
  ];

  return (
    <div aria-hidden className="flex min-w-0 flex-1">
      {wide ? (
        <div className="flex w-12 shrink-0 flex-col items-center gap-3 border-r border-neutral-200 py-3 dark:border-neutral-700">
          <span className="size-6 rounded-md bg-neutral-900 dark:bg-neutral-100" />
          {navItems.map(({ Icon, label, active }) => (
            <span
              key={label}
              className={cn(
                "flex size-7 items-center justify-center rounded-md",
                active ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900" : "text-neutral-500"
              )}
            >
              <Icon size={15} strokeWidth={2} />
            </span>
          ))}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b border-neutral-200 px-3 py-2.5 dark:border-neutral-700">
          <span className="size-5 rounded-full bg-neutral-300 dark:bg-neutral-600" />
          <span className="h-1.5 w-20 rounded-sm bg-neutral-300 dark:bg-neutral-600" />
          <BellIcon size={14} className="ml-auto opacity-50" />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3">
          <div className="rounded-lg bg-neutral-900 p-3 dark:bg-neutral-100">
            <span className="block h-1.5 w-16 rounded-sm bg-white/40 dark:bg-neutral-400" />
            <span className="mt-1.5 block text-[13px] font-semibold text-white dark:text-neutral-900">₱12,480.00</span>
          </div>
          {["w-4/5", "w-3/5", "w-2/3"].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="size-6 shrink-0 rounded-md bg-neutral-200 dark:bg-neutral-700" />
              <span className={cn("flex flex-col gap-1", w)}>
                <span className="h-1.5 w-full rounded-sm bg-neutral-200 dark:bg-neutral-700" />
                <span className="h-1.5 w-2/3 rounded-sm bg-neutral-100 dark:bg-neutral-800" />
              </span>
            </div>
          ))}
        </div>
        {!wide ? (
          <div className="grid grid-cols-4 border-t border-neutral-200 py-1.5 dark:border-neutral-700">
            {navItems.map(({ Icon, label, active }) => (
              <span key={label} className="flex flex-col items-center gap-0.5">
                <Icon size={16} strokeWidth={2} className={active ? "" : "opacity-45"} />
                <span className={cn("text-[8px]", active ? "font-medium" : "opacity-60")}>{label}</span>
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function BreakpointPreview() {
  const [index, setIndex] = useState(3);
  const [kind, setKind] = useState<InterfaceKind>("docs");
  const current = WIDTHS[index];
  const px = current.px;

  return (
    <LabFrame>
      <div className="flex flex-wrap items-center gap-1.5 border-b border-neutral-200 px-4 py-2.5 dark:border-neutral-800 sm:px-5">
        <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">Interface</span>
        {INTERFACES.map((item) => (
          <LabChip key={item.value} selected={kind === item.value} onClick={() => setKind(item.value)}>
            {item.label}
          </LabChip>
        ))}
      </div>
      <LabToolbar>
        <div className="flex flex-wrap gap-1.5">
          {WIDTHS.map((item, i) => (
            <LabChip key={item.label} selected={i === index} onClick={() => setIndex(i)}>
              {item.label}
            </LabChip>
          ))}
        </div>
        <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
          {current.px}px · {current.aspect}
        </span>
      </LabToolbar>

      <div className="overflow-x-auto bg-neutral-50 p-4 dark:bg-neutral-900/30 sm:p-5">
        <div
          className="mx-auto flex overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[var(--shadow-2)] transition-[width,aspect-ratio] duration-200 ease-out dark:border-neutral-700 dark:bg-neutral-900"
          style={{
            width: current.label === "Mobile" ? "min(100%, 240px)" : `min(100%, ${current.px}px)`,
            aspectRatio: current.aspect,
          }}
        >
          {kind === "docs" ? (
            <DocsShellPreview px={px} />
          ) : kind === "form" ? (
            <FormPreview px={px} />
          ) : kind === "records" ? (
            <RecordsPreview px={px} />
          ) : (
            <AppPreview px={px} />
          )}
        </div>
      </div>

      <LabReadout>
        <span>breakpoints: {current.active.join(" · ") || "base"}</span>
        {kind === "docs" ? (
          <>
            <span>left rail: {px >= 1024 ? "lg" : "hidden"}</span>
            <span>right rail: {px >= 1280 ? "xl" : "hidden"}</span>
            <span>menu: {px < 768 ? "floating" : "header"}</span>
          </>
        ) : kind === "form" ? (
          <>
            <span>fields: sized to content</span>
            <span>summary rail: {px >= 1024 ? "lg" : "hidden"}</span>
            <span>primary action: {px < 640 ? "full width" : "inline"}</span>
          </>
        ) : kind === "records" ? (
          <>
            <span>amount column: {px >= 768 ? "md+" : "hidden"}</span>
            <span>date column: {px >= 640 ? "sm+" : "hidden"}</span>
            <span>numbers: right-aligned</span>
          </>
        ) : (
          <>
            <span>bottom nav: {px < 768 ? "below md" : "replaced"}</span>
            <span>icon rail: {px >= 768 ? "md+" : "hidden"}</span>
          </>
        )}
      </LabReadout>
    </LabFrame>
  );
}
