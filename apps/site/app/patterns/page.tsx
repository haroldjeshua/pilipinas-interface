import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { Alert, AlertContent, AlertDescription, AlertIcon, AlertTitle } from "@/components/ui/alert";

export const metadata: Metadata = {
  title: "Patterns",
};

/**
 * Isometric document stages (layout test).
 *
 * Each pattern is a slanted interface sheet on its own tinted ground, cropped by
 * the stage and fading at the foot like a screenshot pulled forward in space.
 * The sheet is decorative dressing; the caption below carries the meaning.
 *
 * Hover is a pure screen-space lift: the sheet's tilt never changes, so its
 * projected size stays identical at every frame and nothing reads as resizing
 * or squishing. The floor shadow stays put and diffuses (lighter, softer) as
 * the sheet rises off it.
 */

const SHEET =
  "relative flex h-[460px] w-[340px] shrink-0 flex-col overflow-hidden rounded-[3px] bg-white text-neutral-900 ring-1 ring-black/[0.06] [translate:4%_7%] [transform:rotateX(54deg)_rotateZ(-38deg)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-[0_1px_2px_rgb(0_0_0/0.10),0_24px_48px_rgb(0_0_0/0.20),0_60px_120px_rgb(0_0_0/0.10)] motion-safe:group-hover:[transform:translateY(-8px)_rotateX(54deg)_rotateZ(-38deg)] motion-safe:group-focus-visible:[transform:translateY(-8px)_rotateX(54deg)_rotateZ(-38deg)]";

const SHEET_INK =
  "relative flex h-[460px] w-[340px] shrink-0 flex-col overflow-hidden rounded-[3px] bg-[#141414] text-[#F2F0EA] ring-1 ring-white/[0.08] [translate:4%_7%] [transform:rotateX(54deg)_rotateZ(-38deg)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-[0_1px_2px_rgb(0_0_0/0.20),0_24px_48px_rgb(0_0_0/0.35),0_60px_120px_rgb(0_0_0/0.18)] motion-safe:group-hover:[transform:translateY(-8px)_rotateX(54deg)_rotateZ(-38deg)] motion-safe:group-focus-visible:[transform:translateY(-8px)_rotateX(54deg)_rotateZ(-38deg)]";

function Stage({ tint, children }: { tint: string; children: ReactNode }) {
  return (
    <div
      aria-hidden
      className={`relative h-72 overflow-hidden rounded-xl ring-1 ring-black/[0.04] sm:h-80 dark:ring-white/[0.06] ${tint}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgb(255_255_255/0.55),transparent_62%)] dark:bg-[radial-gradient(120%_90%_at_50%_0%,rgb(255_255_255/0.06),transparent_62%)]" />
      <div className="absolute inset-0 flex items-center justify-center [perspective:1400px] [perspective-origin:50%_38%]">
        {children}
      </div>
    </div>
  );
}

function FloorShadow() {
  return (
    <div
      aria-hidden
      className="absolute left-1/2 top-[58%] h-24 w-[58%] -translate-x-1/2 rotate-[-38deg] rounded-[50%] bg-black/20 blur-2xl transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-70 group-focus-visible:opacity-70 motion-safe:group-hover:blur-3xl motion-safe:group-focus-visible:blur-3xl dark:bg-black/50"
    />
  );
}

function AddressSheet() {
  const rows: [string, string, string][] = [
    ["Rehiyon", "04", "CALABARZON"],
    ["Lalawigan", "0412", "LAGUNA"],
    ["Lungsod / Bayan", "041201", "SANTA CRUZ"],
    ["Barangay", "041201012", "POBLACION II"],
  ];
  return (
    <>
      <header className="flex items-start justify-between border-b border-neutral-200 px-6 pb-4 pt-6">
        <div>
          <p className="m-0 font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-500">Pilipinas Interface</p>
          <p className="m-0 mt-1 font-display text-[17px] leading-none text-neutral-900">Address record</p>
        </div>
        <span className="rounded-full bg-neutral-900 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white">
          PSGC
        </span>
      </header>

      <div className="px-6 py-5">
        <p className="m-0 font-mono text-[8px] leading-4 text-neutral-500">
          Stored codes and read labels stay in separate columns.
        </p>
        <div className="mt-4 flex flex-col gap-3">
          {rows.map(([label, code, value], i) => (
            <div key={label} className={i === 2 ? "-mx-2 rounded-md bg-[#F2EEE3] p-2" : ""}>
              <div className="flex items-baseline justify-between">
                <span className="text-[8px] uppercase tracking-[0.12em] text-neutral-500">{label}</span>
                <span className="font-mono text-[8px] tabular-nums text-neutral-500">{code}</span>
              </div>
              <p className="m-0 mt-0.5 text-[11px] font-medium text-neutral-800">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto border-t border-neutral-200 px-6 py-4">
        <div className="flex justify-between font-mono text-[8px] text-neutral-500">
          <span>RESOLVED</span>
          <span>04 OF 04</span>
        </div>
        <p className="m-0 mt-1 font-mono text-[9px] tabular-nums text-neutral-700">041201012 · SANTA CRUZ</p>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />
    </>
  );
}

function IdSheet() {
  const rows: [string, string, "ok" | "check" | "muted"][] = [
    ["SSS ID", "34-•••••••-•", "ok"],
    ["Passport", "P••••••••", "ok"],
    ["Driver's license", "N••-••-••••••", "check"],
    ["UMID", "••••-••••••••-•", "muted"],
  ];
  return (
    <>
      <header className="flex items-start justify-between border-b border-white/10 px-6 pb-4 pt-6">
        <div>
          <p className="m-0 font-mono text-[8px] uppercase tracking-[0.16em] text-white/50">Pilipinas Interface</p>
          <p className="m-0 mt-1 font-display text-[17px] leading-none text-[#F2F0EA]">Government ID</p>
        </div>
        <span className="rounded-full border border-white/15 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white/60">
          9 types
        </span>
      </header>

      <div className="px-6 py-5">
        <p className="m-0 font-mono text-[8px] leading-4 text-white/50">
          Per-type inline validation, never a shared guess.
        </p>
        <div className="mt-4 flex flex-col gap-3">
          {rows.map(([type, value, state]) => (
            <div key={type} className="border-b border-white/10 pb-2.5 last:border-b-0">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[10px] font-medium text-white/75">{type}</span>
                <span
                  className={
                    state === "check"
                      ? "font-mono text-[8px] text-[#E8B34B]"
                      : state === "ok"
                        ? "font-mono text-[8px] text-[#8FC7A2]"
                        : "font-mono text-[8px] text-white/50"
                  }
                >
                  {state === "check" ? "CHECK DIGIT" : state === "ok" ? "VALID" : "EMPTY"}
                </span>
              </div>
              <p className="m-0 mt-1 font-mono text-[10px] tracking-[0.04em] text-white/60">{value}</p>
            </div>
          ))}
        </div>
        <p className="m-0 mt-3 text-[8px] leading-[14px] text-[#E8B34B]/80">
          Driver&rsquo;s license: 12 characters expected, 11 entered.
        </p>
      </div>

      <div className="mt-auto flex items-end justify-between gap-4 border-t border-white/10 px-6 py-4">
        <div>
          <p className="m-0 font-mono text-[7px] uppercase tracking-[0.14em] text-white/50">Selected</p>
          <p className="m-0 mt-1 font-mono text-[9px] tracking-[0.08em] text-white/70">N••-••-••••••</p>
        </div>
        <div className="flex h-8 items-end gap-[2px]">
          {[4, 7, 3, 8, 5, 2, 7, 4, 6, 3, 8, 2, 5, 7, 3, 6].map((h, i) => (
            <span key={i} className="w-[2px] bg-white/45" style={{ height: `${h * 10}%` }} />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141414] via-[#141414]/80 to-transparent" />
    </>
  );
}

function ReceiptSheet() {
  const items: [string, string][] = [
    ["Barangay clearance", "120.00"],
    ["Business permit fee", "850.00"],
    ["Documentary stamp", "30.00"],
  ];
  return (
    <>
      <header className="flex items-start justify-between border-b border-neutral-200 px-6 pb-4 pt-6">
        <div>
          <p className="m-0 font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-500">Barangay San Roque</p>
          <p className="m-0 mt-1 font-display text-[17px] leading-none text-neutral-900">Official Receipt</p>
        </div>
        <span aria-hidden className="rounded-full bg-emerald-600 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white">
          Paid
        </span>
      </header>

      <div className="flex flex-1 flex-col px-6 py-5">
        <p className="m-0 font-mono text-[9px] tabular-nums text-neutral-400">OR No. 2026-08415 · Dec 16, 2026</p>
        <p className="m-0 mt-4 text-[11px] text-neutral-500">Received from</p>
        <p className="m-0 mt-0.5 text-[14px] font-medium text-neutral-900">Juan Dela Cruz</p>
        <div className="mt-5 flex flex-col">
          {items.map(([label, amount]) => (
            <div key={label} className="flex items-baseline justify-between gap-4 border-b border-neutral-100 py-3 text-[13px]">
              <span className="text-neutral-600">{label}</span>
              <span className="font-mono tabular-nums text-neutral-900">{amount}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-baseline justify-between border-t-2 border-neutral-900 pt-3">
          <span className="text-[13px] font-semibold text-neutral-900">Total paid</span>
          <span className="font-mono text-[15px] font-semibold tabular-nums text-neutral-900">₱1,000.00</span>
        </div>
        <div className="mt-3 flex items-baseline justify-between text-[11px]">
          <span className="text-neutral-500">Cash tendered</span>
          <span className="font-mono tabular-nums text-neutral-500">₱1,000.00 · Change ₱0.00</span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-dashed border-neutral-200 pt-4">
          <div>
            <p className="m-0 font-mono text-[8px] uppercase tracking-[0.14em] text-neutral-400">Received by</p>
            <p className="m-0 mt-1 text-[12px] font-medium text-neutral-900">M. Santos, Treasurer</p>
          </div>
          <p className="m-0 font-mono text-[9px] tabular-nums text-neutral-400">BRGY-2026-08415</p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />
    </>
  );
}

function BilingualSheet() {
  return (
    <>
      <header className="flex items-start justify-between border-b border-neutral-200 px-6 pb-4 pt-6">
        <div>
          <p className="m-0 font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-500">Pilipinas Interface</p>
          <p className="m-0 mt-1 font-display text-[17px] leading-none text-neutral-900">Application form</p>
        </div>
        <span className="rounded-full bg-neutral-900 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-[#F2F0EA]">
          fil · en
        </span>
      </header>
      <div className="flex flex-col gap-5 px-6 py-5">
        <div>
          <p className="m-0 text-[8px] uppercase tracking-[0.12em] text-neutral-500">
            Buong Pangalan <span className="normal-case text-neutral-400">(Full name)</span>
          </p>
          <div className="mt-1.5 h-6 rounded border border-neutral-300 bg-white" />
          <p className="m-0 mt-1 text-[8px] text-neutral-400">Tulad ng nakasulat sa iyong ID</p>
        </div>
        <div>
          <p className="m-0 text-[8px] uppercase tracking-[0.12em] text-neutral-500">
            Numero ng Telepono <span className="normal-case text-neutral-400">(Phone number)</span>
          </p>
          <div className="mt-1.5 h-6 rounded border border-neutral-300 bg-white" />
          <p className="m-0 mt-1 text-[8px] text-neutral-400">Halimbawa: 09171234567</p>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />
    </>
  );
}

function MultiStepSheet() {
  const steps = ["Eligibility", "Information", "Documents", "Review", "Confirmation"];
  return (
    <>
      <header className="flex items-start justify-between border-b border-neutral-200 px-6 pb-4 pt-6">
        <div>
          <p className="m-0 font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-500">Pilipinas Interface</p>
          <p className="m-0 mt-1 font-display text-[17px] leading-none text-neutral-900">Scholarship application</p>
        </div>
        <span className="rounded-full bg-emerald-600 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white">
          Saved
        </span>
      </header>
      <div className="flex flex-col gap-3 px-6 py-5">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-2.5">
            <span
              className={
                i === 0
                  ? "flex size-4 items-center justify-center rounded-full bg-emerald-600 text-[8px] text-white"
                  : "flex size-4 items-center justify-center rounded-full border border-neutral-300 text-[8px] text-neutral-500"
              }
            >
              {i === 0 ? "✓" : i + 1}
            </span>
            <span className={i === 0 ? "text-[10px] font-medium text-neutral-400 line-through" : "text-[10px] font-medium text-neutral-800"}>
              {label}
            </span>
          </div>
        ))}
        <p className="m-0 mt-2 text-[8px] leading-[14px] text-neutral-400">
          Progress is kept on this device. Close it and come back. You resume here.
        </p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />
    </>
  );
}

function NavigationSheet() {
  const stages: [string, string][] = [
    ["Default", "Full-width bar"],
    ["Floating", "Inset · sharp / round / pill"],
    ["Floating, divided", "Logo · nav · actions"],
    ["Nested sheet", "Layer 1 → layer 2"],
  ];
  return (
    <>
      <header className="flex items-start justify-between border-b border-neutral-200 px-6 pb-4 pt-6">
        <div>
          <p className="m-0 font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-500">Pilipinas Interface</p>
          <p className="m-0 mt-1 font-display text-[17px] leading-none text-neutral-900">Site header</p>
        </div>
        <span className="rounded-full bg-neutral-900 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white">
         3 stages
        </span>
      </header>
      <div className="px-6 py-5">
        <div className="flex flex-col gap-3">
          {stages.map(([name, note], i) => (
            <div key={name} className={i === 1 ? "-mx-2 rounded-md bg-[#F2EEE3] p-2" : ""}>
              <p className="m-0 text-[11px] font-medium text-neutral-800">{name}</p>
              <p className="m-0 mt-0.5 text-[8px] text-neutral-500">{note}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-auto border-t border-neutral-200 px-6 py-4">
        <p className="m-0 font-mono text-[8px] text-neutral-500">GOV.PH GRID · HEADER TRIGGER</p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />
    </>
  );
}



function DialogSheet() {
  return (
    <>
      <header className="flex items-start justify-between border-b border-neutral-200 px-6 pb-4 pt-6">
        <div>
          <p className="m-0 font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-500">Pilipinas Interface</p>
          <p className="m-0 mt-1 font-display text-[17px] leading-none text-neutral-900">Confirm action</p>
        </div>
        <span className="rounded-full bg-neutral-900 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white">Dialog</span>
      </header>
      <div className="px-6 py-5">
        <div className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
          <p className="m-0 text-[11px] font-semibold text-neutral-900">Delete this record?</p>
          <p className="m-0 mt-1 text-[9px] leading-4 text-neutral-500">The application record will be removed permanently.</p>
          <div className="mt-4 flex justify-end gap-2">
            <span className="rounded border border-neutral-200 px-2 py-1 text-[8px] text-neutral-700">Cancel</span>
            <span className="rounded bg-neutral-900 px-2 py-1 text-[8px] text-white">Delete</span>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />
    </>
  );
}
function LoadingSheet() {
  return (
    <>
      <header className="flex items-start justify-between border-b border-neutral-200 px-6 pb-4 pt-6">
        <div>
          <p className="m-0 font-mono text-[8px] uppercase tracking-[0.16em] text-neutral-500">Pilipinas Interface</p>
          <p className="m-0 mt-1 font-display text-[17px] leading-none text-neutral-900">Application status</p>
        </div>
        <span className="rounded-full bg-neutral-100 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-neutral-600">
          Checking
        </span>
      </header>
      <div className="flex flex-col gap-5 px-6 py-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-4 items-center justify-center">
            <span className="size-3.5 rounded-full border-[1.5px] border-neutral-200 border-t-neutral-700" />
          </span>
          <p className="m-0 text-[10px] text-neutral-600">Checking your reference number</p>
        </div>
        <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
          <p className="m-0 text-[8px] uppercase tracking-[0.1em] text-neutral-500">Documents reviewed</p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
            <div className="h-full w-2/5 rounded-full bg-neutral-800" />
          </div>
          <p className="m-0 mt-1.5 text-[8px] text-neutral-400">2 of 5</p>
        </div>
        <div className="space-y-2">
          <div className="h-2 w-full rounded bg-neutral-100" />
          <div className="h-2 w-4/5 rounded bg-neutral-100" />
          <div className="h-2 w-2/3 rounded bg-neutral-100" />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />
    </>
  );
}
export default function PatternsIndexPage() {
  return (
    <DocsArticle
      title="Patterns"
      lede="Researched, reusable flows for problems Filipino interfaces keep re-solving. Each pattern teaches one repeatable solution with a live demo, built from registry components. For complete flows assembled end to end, see Implementations."
    >
      <div className="not-typeset my-6">
        <Alert variant="warning">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Still under construction</AlertTitle>
            <AlertDescription>
              These patterns are drafts. They have not been fully audited, refined, or polished
              yet, so treat the demos as direction, not final guidance. Contributions are open
              through the same pipelines as the rest of the taxonomy.
            </AlertDescription>
          </AlertContent>
        </Alert>
      </div>
      <div className="not-typeset mt-8 flex items-baseline justify-between border-t border-border pt-3">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Registry</p>
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">06 patterns</p>
      </div>

      <div className="not-typeset my-6 grid gap-10 sm:grid-cols-2">
        <Link
          href="/patterns/ph-address-input"
          className="group block rounded-xl outline-none transition-transform duration-150 active:scale-[0.995]"
          aria-label="Address and Location"
        >
          <Stage tint="bg-[#EDE9E1] dark:bg-[#181715]">
            <FloorShadow />
            <div className={SHEET}>
              <AddressSheet />
            </div>
          </Stage>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <p className="m-0 text-[15px] font-semibold text-foreground">Address &amp; Location</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">01</span>
          </div>
          <p className="m-0 mt-0.5 text-[13px] leading-5 text-muted-foreground">
            PSGC cascade, optional local detail, and a clear split between stored codes and read labels.
          </p>
          <p className="m-0 mt-3 font-mono text-[10px] text-muted-foreground">@pilipinas/location-selector</p>
        </Link>

        <Link
          href="/patterns/government-id-input"
          className="group block rounded-xl outline-none transition-transform duration-150 active:scale-[0.995]"
          aria-label="Government ID Input"
        >
          <Stage tint="bg-[#E5E6E8] dark:bg-[#141414]">
            <FloorShadow />
            <div className={SHEET_INK}>
              <IdSheet />
            </div>
          </Stage>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <p className="m-0 text-[15px] font-semibold text-foreground">Government ID Input</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">02</span>
          </div>
          <p className="m-0 mt-0.5 text-[13px] leading-5 text-muted-foreground">
            Nine PH IDs with per-type inline validation. UMID, PhilHealth, DFA, LTO and more.
          </p>
          <p className="m-0 mt-3 font-mono text-[10px] text-muted-foreground">@pilipinas/government-id-input</p>
        </Link>

        <Link
          href="/patterns/official-receipt"
          className="group block rounded-xl outline-none transition-transform duration-150 active:scale-[0.995]"
          aria-label="Official Receipt"
        >
          <Stage tint="bg-[#EFE9DC] dark:bg-[#171512]">
            <FloorShadow />
            <div className={SHEET}>
              <ReceiptSheet />
            </div>
          </Stage>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <p className="m-0 text-[15px] font-semibold text-foreground">Official Receipt</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">03</span>
          </div>
          <p className="m-0 mt-0.5 text-[13px] leading-5 text-muted-foreground">
            Itemized fees, tendered amount and a verifiable reference. A record the payer can
            check, not a screenshot of success.
          </p>
          <p className="m-0 mt-3 font-mono text-[10px] text-muted-foreground">pattern · Card + Table + Badge</p>
        </Link>

        <Link
          href="/patterns/bilingual-field-labels"
          className="group block rounded-xl outline-none transition-transform duration-150 active:scale-[0.995]"
          aria-label="Bilingual Field Labels"
        >
          <Stage tint="bg-[#EDE9E1] dark:bg-[#181715]">
            <FloorShadow />
            <div className={SHEET}>
              <BilingualSheet />
            </div>
          </Stage>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <p className="m-0 text-[15px] font-semibold text-foreground">Bilingual Field Labels</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">04</span>
          </div>
          <p className="m-0 mt-0.5 text-[13px] leading-5 text-muted-foreground">
            Filipino primary, English one glance away, errors in the language the applicant
            chose. One switch for the whole form.
          </p>
          <p className="m-0 mt-3 font-mono text-[10px] text-muted-foreground">pattern · Field + Input + SegmentedControl</p>
        </Link>

        <Link
          href="/patterns/multi-step-service-flow"
          className="group block rounded-xl outline-none transition-transform duration-150 active:scale-[0.995]"
          aria-label="Multi-Step Service Flow"
        >
          <Stage tint="bg-[#E5E6E8] dark:bg-[#141414]">
            <FloorShadow />
            <div className={SHEET}>
              <MultiStepSheet />
            </div>
          </Stage>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <p className="m-0 text-[15px] font-semibold text-foreground">Multi-Step Service Flow</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">05</span>
          </div>
          <p className="m-0 mt-0.5 text-[13px] leading-5 text-muted-foreground">
            Eligibility first, progress saved as you go, review before submit. Then a
            read-only tracker instead of a reopened wizard.
          </p>
          <p className="m-0 mt-3 font-mono text-[10px] text-muted-foreground">pattern · Stepper + StatusTracker</p>
        </Link>

        <Link
          href="/patterns/navigation"
          className="group block rounded-xl outline-none transition-transform duration-150 active:scale-[0.995]"
          aria-label="Header and Navigation"
        >
          <Stage tint="bg-[#EDE9E1] dark:bg-[#181715]">
            <FloorShadow />
            <div className={SHEET}>
              <NavigationSheet />
            </div>
          </Stage>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <p className="m-0 text-[15px] font-semibold text-foreground">Header &amp; Navigation</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">06</span>
          </div>
          <p className="m-0 mt-0.5 text-[13px] leading-5 text-muted-foreground">
            Default, floating and floating-divided headers; a nested sheet for small screens; a
            gov.ph directory grid off the header.
          </p>
          <p className="m-0 mt-3 font-mono text-[10px] text-muted-foreground">pattern · NavigationMenu + Sheet + Dialog</p>
        </Link>


        <Link
          href="/patterns/dialogs-modals-sheets"
          className="group block rounded-xl outline-none transition-transform duration-150 active:scale-[0.995]"
          aria-label="Dialogs, Modals and Sheets"
        >
          <Stage tint="bg-[#ECEAE6] dark:bg-[#171716]">
            <FloorShadow />
            <div className={SHEET}>
              <DialogSheet />
            </div>
          </Stage>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <p className="m-0 text-[15px] font-semibold text-foreground">Dialogs, Modals &amp; Sheets</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">08</span>
          </div>
          <p className="m-0 mt-0.5 text-[13px] leading-5 text-muted-foreground">
            Pick the right surface: dialog, alert dialog, sheet, or a full page when the work needs room.
          </p>
          <p className="m-0 mt-3 font-mono text-[10px] text-muted-foreground">pattern · Dialog + AlertDialog + Sheet</p>
        </Link>
        <Link
          href="/patterns/loading"
          className="group block rounded-xl outline-none transition-transform duration-150 active:scale-[0.995]"
          aria-label="Loading"
        >
          <Stage tint="bg-[#E7E8EA] dark:bg-[#151515]">
            <FloorShadow />
            <div className={SHEET}>
              <LoadingSheet />
            </div>
          </Stage>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <p className="m-0 text-[15px] font-semibold text-foreground">Loading</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">07</span>
          </div>
          <p className="m-0 mt-0.5 text-[13px] leading-5 text-muted-foreground">
            Spinner, progress, and skeleton used in the right place. Show work is happening
            without making people watch it.
          </p>
          <p className="m-0 mt-3 font-mono text-[10px] text-muted-foreground">pattern · Spinner + Progress + Skeleton</p>
        </Link>
      </div>

      <h2>Next up</h2>
      <div className="not-typeset my-4 divide-y divide-border border-y border-border">
        {[
          { title: "Offline capture and resume", note: "Saving a resolved cascade on low-bandwidth or shared devices." },
        ].map(({ title, note }, i) => (
          <div key={title} className="flex gap-4 py-3">
            <span className="shrink-0 pt-0.5 font-mono text-[10px] tabular-nums text-muted-foreground">
              {String(i + 9).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="m-0 text-[12px] font-semibold text-foreground">{title}</p>
              <p className="m-0 mt-0.5 text-[11px] leading-4 text-muted-foreground">{note}</p>
            </div>
          </div>
        ))}
      </div>

      <p>
        Patterns ship in this order: research note, admission sentence, component, registry item,
        docs. Anything genuinely new to the Philippines ships here when a barangay, LGU or agency
        can use it without modification.
      </p>
    </DocsArticle>
  );
}
