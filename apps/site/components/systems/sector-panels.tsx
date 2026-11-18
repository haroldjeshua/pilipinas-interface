import type { ReactNode } from "react";

function PanelShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-56 flex-col gap-1.5 rounded-lg border border-black/[0.06] bg-white/95 p-2.5 text-neutral-900 shadow-[0_10px_30px_oklch(0_0_0/0.18)] backdrop-blur-sm sm:w-64 sm:p-3 dark:text-neutral-900">
      {children}
    </div>
  );
}

const ROWS: Record<string, ReactNode> = {
  "pilipinas-gov": (
    <PanelShell>
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">
        National portal
      </p>
      <p className="text-[11px] font-semibold leading-tight">Find a service</p>
      <div className="mt-0.5 flex h-6 items-center gap-1.5 rounded-md border border-neutral-200 bg-neutral-50 px-2">
        <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-400">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span className="text-[9px] text-neutral-400">Search services…</span>
      </div>
      {["National ID", "Passport appointment"].map((label) => (
        <div key={label} className="flex items-center justify-between gap-2 pl-0.5">
          <span className="text-[9px] text-neutral-500">{label}</span>
          <svg viewBox="0 0 24 24" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2" className="text-neutral-400"><path d="m9 6 6 6-6 6" /></svg>
        </div>
      ))}
    </PanelShell>
  ),
  philsys: (
    <PanelShell>
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">Reference</p>
      <p className="font-mono text-[11px] font-medium tabular-nums tracking-[0.08em]">2026-0271-8891</p>
      <p className="text-[11px] font-semibold leading-tight">Your ePhilID is ready for pickup</p>
      <p className="text-[8px] leading-3 text-neutral-400">Robinsons Place Manila · bring one valid ID</p>
      <span className="mt-0.5 inline-flex w-fit items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-700">
        <span className="size-1 rounded-full bg-emerald-600" /> Verified
      </span>
    </PanelShell>
  ),
  philhealth: (
    <PanelShell>
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">PhilHealth</p>
      <p className="text-[11px] font-semibold leading-tight">2 dependents need verification</p>
      <p className="text-[8px] leading-3 text-neutral-400">Upload PSA birth certificates to keep coverage active</p>
      <div className="mt-0.5 flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full ${i < 2 ? "bg-[#0E5A72]" : "bg-neutral-200"}`}
          />
        ))}
      </div>
    </PanelShell>
  ),
  pagibig: (
    <PanelShell>
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">Housing loan</p>
      <p className="font-mono text-[13px] font-medium tabular-nums">₱8,412<span className="text-[9px] text-neutral-400">.00 / mo</span></p>
      <p className="text-[8px] leading-3 text-neutral-400">Month 214 of 240 · on track</p>
      <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-neutral-200">
        <div className="h-full w-[89%] rounded-full bg-[#D9A441]" />
      </div>
    </PanelShell>
  ),
  lto: (
    <PanelShell>
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">Registration due</p>
      <p className="font-mono text-[13px] font-medium tracking-[0.12em]">NBA 2041</p>
      <p className="text-[8px] leading-3 text-neutral-400">Due 2026-07-31 · ₱390.00</p>
      <span className="mt-0.5 inline-flex w-fit items-center rounded-full bg-[#F2B705] px-1.5 py-0.5 text-[8px] font-semibold text-neutral-900">
        Due soon
      </span>
    </PanelShell>
  ),
  dfa: (
    <PanelShell>
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">Passport appointment</p>
      <p className="font-mono text-[13px] font-medium">DEC 3 · 09:40</p>
      <p className="text-[8px] leading-3 text-neutral-400">ASEANA site · ref 2603-114-7781</p>
      <p className="text-[8px] leading-3 text-neutral-500">Bring this confirmation and one valid ID</p>
    </PanelShell>
  ),
  dswd: (
    <PanelShell>
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-400">4Ps · Health grant</p>
      <p className="font-mono text-[13px] font-medium tabular-nums">₱750<span className="text-[9px] text-neutral-400">.00</span></p>
      <p className="text-[8px] leading-3 text-neutral-400">Release week: Dec 8 · Barangay hall</p>
      <span className="mt-0.5 inline-flex w-fit items-center gap-1 rounded-full bg-[#E7EEE3] px-1.5 py-0.5 text-[8px] font-semibold text-[#5F7A5A]">
        <span className="size-1 rounded-full bg-[#5F7A5A]" /> Confirmed
      </span>
    </PanelShell>
  ),
};

const WASHES: Record<string, [string, string]> = {
  "pilipinas-gov": ["#C6A13B", "#101114"],
  philsys: ["#C6A13B", "#1B3A5F"],
  philhealth: ["#57A99A", "#0E5A72"],
  pagibig: ["#D9A441", "#173F5F"],
  lto: ["#F2B705", "#141A1F"],
  dfa: ["#B98A2F", "#123F3C"],
  dswd: ["#E0A526", "#C2410C"],
};

/**
 * Faux "product shot" for each system — an abstracted, blurred wash of the
 * sector's accent tones with a small white app panel floating on top, the
 * composition used by AI-product galleries. Pure CSS, no images.
 */
export function SectorPanel({ slug }: { slug: string }) {
  const [a, b] = WASHES[slug] ?? WASHES["pilipinas-gov"];
  return (
    <div
      aria-hidden
      className="pointer-events-none relative h-full overflow-hidden"
      style={{
        background: `radial-gradient(85% 85% at 18% 14%, ${a}4d 0%, transparent 55%), radial-gradient(75% 80% at 82% 22%, ${b}40 0%, transparent 55%), radial-gradient(90% 90% at 50% 100%, ${a}33 0%, transparent 55%)`,
      }}
    >
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {ROWS[slug]}
      </div>
    </div>
  );
}
