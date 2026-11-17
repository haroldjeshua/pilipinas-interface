import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Patterns",
};

const tileClass =
  "group flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-700";

export default function PatternsIndexPage() {
  return (
    <DocsArticle
      kicker="Patterns"
      title="Patterns"
      lede="Solutions to problems Filipino products keep re-solving. Each pattern is a documented, installable block: research first, then a registry item, then the changelog."
    >
      <div className="not-typeset my-6 grid gap-3 sm:grid-cols-2">
        <Link href="/docs/patterns/ph-address-input" className={tileClass} aria-label="Location Selector">
          <div className="flex h-28 flex-col items-center justify-center gap-1">
            {["Rehiyon", "Lalawigan", "Lungsod/Bayan", "Barangay"].map((label) => (
              <div
                key={label}
                className="w-36 rounded-md border border-neutral-200 px-2 py-0.5 text-[10px] text-neutral-500 dark:border-neutral-700 dark:text-neutral-400"
              >
                {label}
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
            Location Selector
          </p>
          <p className="mt-0.5 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            PSGC-aware cascading address input. Filipino-first labels, consumer-injected PSA data.
          </p>
          <p className="mt-3 font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
            @pilipinas/location-selector
          </p>
        </Link>

        <Link href="/docs/patterns/government-id-input" className={tileClass} aria-label="Government ID Input">
          <div className="flex h-28 flex-col items-center justify-center gap-2 px-4">
            {[
              { t: "SSS ID", d: "●●-●●●●●●●-●" },
              { t: "Passport", d: "P●●●●●●●●●" },
              { t: "Driver's License", d: "●●●●-●●-●●●●●●" },
            ].map(({ t, d }) => (
              <div key={t} className="flex w-40 items-center justify-between gap-2 border-b border-neutral-200 pb-1 last:border-b-0 dark:border-neutral-800">
                <span className="text-[11px] font-medium text-neutral-600 dark:text-neutral-300">{t}</span>
                <span className="font-mono text-[10px] text-neutral-400">{d}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
            Government ID Input
          </p>
          <p className="mt-0.5 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            Nine PH IDs with per-type inline validation. UMID, PhilHealth, DFA, LTO and more.
          </p>
          <p className="mt-3 font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
            @pilipinas/government-id-input
          </p>
        </Link>
      </div>

      <h2>Targets in the queue</h2>
      <div className="not-typeset my-4 grid gap-2 sm:grid-cols-2">
        {[
          { title: "Multilingual Tagalog / English field labels", note: "Parallel labels without doubling cognitive load." },
          { title: "Multi-step service flow", note: "Application wizard with resume, draft, and a review gate." },
          { title: "Government ID validation", note: "SSS, UMID, Postal and PhilSys at the moment of input." },
          { title: "Address blocks with street and Barangay", note: "Free-form street address composed after PSGC cascade." },
        ].map(({ title, note }) => (
          <div key={title} className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/30">
            <p className="text-[12px] font-semibold text-neutral-700 dark:text-neutral-200">{title}</p>
            <p className="mt-1 text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">{note}</p>
          </div>
        ))}
      </div>

      <p>
        Patterns are admitted in this order: research note → admissions sentence → component
        → documented registry block. Anything genuinely novel to the Philippines ships here
        if a barangay, LGU, or agency can use it without modification.
      </p>
    </DocsArticle>
  );
}
