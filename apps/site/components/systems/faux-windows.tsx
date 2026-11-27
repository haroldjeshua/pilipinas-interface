import type { ReactNode } from "react";

/**
 * Faux app windows for the systems gallery — built to the Stageshow still-frame
 * rules with this codebase's own primitives and slot-map icons (no kit, no hand-drawn
 * glyphs): quiet centered-pill window chrome, real words on the subject,
 * bars where filler is, one accent per sector, one family per scene.
 */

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
      className={`mx-auto flex w-64 flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_10px_30px_rgb(0_0_0/0.18)] ${className ?? ""}`}
    >
      {/* Title bar: three quiet dots + centered rounded title pill */}
      <div className="flex h-6 shrink-0 items-center justify-between border-b border-black/5 bg-neutral-50 px-2">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-neutral-300" />
          <span className="size-2 rounded-full bg-neutral-300" />
        </div>
        <span className="rounded-full bg-neutral-200/80 px-2 py-px text-[9px] font-medium leading-3 text-neutral-500">
          {title}
        </span>
        <span className="w-7" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-2.5">{children}</div>
    </div>
  );
}

const WINDOWS: Record<string, ReactNode> = {
  "pilipinas-gov": (
    <Window title="pilipinas.harv.computer">
      <div className="flex h-6 items-center gap-1.5 rounded-md border border-neutral-200 bg-neutral-50 px-1.5">
        <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-400"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
        <span className="text-[9px] text-neutral-400">Search services…</span>
      </div>
      {[
        ["National ID — PhilSys", true],
        ["Passport appointment", false],
        ["Driver's license renewal", false],
        ["PSA birth certificate", false],
      ].map(([label, active]) => (
        <div
          key={label as string}
          className={`-mx-1.5 flex items-center justify-between gap-2 rounded px-1.5 py-1 ${active ? "bg-blue-50" : ""}`}
        >
          <span className={`text-[10px] leading-tight ${active ? "font-semibold text-blue-900" : "text-neutral-600"}`}>
            {label as string}
          </span>
          <span className="font-mono text-[8px] text-neutral-400">↵</span>
        </div>
      ))}
      <p className="mt-auto text-right font-mono text-[8px] text-neutral-400">4 of 1,240 services</p>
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
          <span className="text-[8px] text-neutral-400">Robinsons Place Manila</span>
        </div>
      </div>
      <div className="mt-1 rounded-md border border-neutral-200 bg-neutral-50 p-2">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-neutral-400">Reference</p>
        <p className="font-mono text-[12px] font-medium tabular-nums">2026-0271-8891</p>
        <p className="mt-1 text-[8px] text-neutral-500">Bring one valid ID and this reference.</p>
      </div>
    </Window>
  ),
  philhealth: (
    <Window title="philhealth.gov.ph">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold">Claims · Nov 2026</span>
        <span className="font-mono text-[9px] text-neutral-400">3 rows</span>
      </div>
      {[
        ["Maternity benefit", "Approved"],
        ["Outpatient consultation", "Processing"],
        ["Annual physical", "Paid"],
      ].map(([title, status]) => (
        <div key={title as string} className="flex items-center justify-between gap-2 border-b border-neutral-100 pb-1 last:border-b-0">
          <div className="flex flex-col">
            <span className="text-[9px] font-medium leading-tight text-neutral-700">{title as string}</span>
            <span className="text-[8px] text-neutral-400">₱8,200.00</span>
          </div>
          <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${status === "Approved" ? "bg-emerald-50 text-emerald-700" : status === "Processing" ? "bg-amber-50 text-amber-700" : "bg-neutral-100 text-neutral-500"}`}>
            {status as string}
          </span>
        </div>
      ))}
      <p className="mt-auto text-right font-mono text-[10px] font-medium">₱24,600<span className="text-[8px] text-neutral-400"> total</span></p>
    </Window>
  ),
  pagibig: (
    <Window title="pagibigfund.gov.ph">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">Housing loan</p>
      <p className="font-mono text-[18px] font-medium leading-none tabular-nums">₱8,412<span className="text-[11px] text-neutral-400">.00/mo</span></p>
      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
        <div className="h-full w-[89%] rounded-full bg-[#D9A441]" />
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-[9px] text-neutral-500">214 of 240 months</span>
        <span className="font-mono text-[9px] font-medium">89%</span>
      </div>
      <p className="mt-auto rounded-md bg-emerald-50 px-1.5 py-1 text-center text-[8px] font-semibold text-emerald-700">On track to payoff 2044</p>
    </Window>
  ),
  lto: (
    <Window title="lto.gov.ph">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">Vehicle registration</p>
      <p className="font-mono text-[18px] font-medium leading-none tracking-[0.1em]">NBA 2041</p>
      <div className="flex items-baseline justify-between">
        <span className="text-[9px] text-neutral-500">Due 2026-07-31</span>
        <span className="text-[9px] text-neutral-400">₱390.00</span>
      </div>
      <div className="mt-1 flex h-6 items-center justify-center rounded-md bg-[#F2B705] text-[10px] font-semibold text-neutral-900">
        Renew online
      </div>
      <p className="text-center text-[8px] text-neutral-400">Surcharge ₱500 applies after deadline</p>
    </Window>
  ),
  dfa: (
    <Window title="passport.gov.ph">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">Passport appointment</p>
      <p className="font-mono text-[16px] font-medium leading-none">Dec 3 · 09:40<span className="text-[10px] text-neutral-400"> AM</span></p>
      <p className="text-[9px] leading-3 text-neutral-500">ASEANA site · ref 2603-114-7781</p>
      <p className="text-[9px] leading-3 text-neutral-500">Bring this confirmation + one valid ID</p>
      <div className="mt-auto flex h-6 items-center justify-center rounded-md border border-neutral-300 text-[9px] font-medium text-neutral-700">Add to calendar</div>
    </Window>
  ),
  dswd: (
    <Window title="dswd.gov.ph">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">4Ps · Health grant</p>
      <p className="font-mono text-[20px] font-medium leading-none tabular-nums">₱750.00</p>
      <p className="text-[9px] leading-3 text-neutral-500">Release week: Dec 8</p>
      <p className="text-[9px] leading-3 text-neutral-500">Barangay Rizal hall · Quezon City</p>
      <div className="mt-auto flex h-6 items-center justify-center rounded-md bg-neutral-900 text-[9px] font-semibold text-white">See full schedule</div>
    </Window>
  ),
};

/**
 * Faux app window per system — a real, quiet window with the sector's subject
 * as the one thing that is words; everything else bars, dots or numbers.
 */
export function FauxWindow({ slug }: { slug: string }) {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden pb-6 pt-3">
      {WINDOWS[slug] ?? WINDOWS["pilipinas-gov"]}
    </div>
  );
}
