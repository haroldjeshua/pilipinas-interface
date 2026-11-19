import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Implementations",
  description:
    "Worked examples built entirely from the @pilipinas registry, with install commands for every component they use.",
};

const tileClass =
  "group flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-700";
const dashedTileClass =
  "flex flex-col rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900/30";

export default function ImplementationsIndexPage() {
  return (
    <DocsArticle
      title="Implementations"
      lede="Worked examples built entirely from the registry. Each one is a real flow, not a demo, and every component in it installs with one shadcn command. More land as the proofs do."
    >
      <div className="not-typeset my-6 grid gap-3 sm:grid-cols-2">
        <Link href="/implementation/scholarship-application" className={tileClass} aria-label="Scholarship Application">
          <div className="flex h-28 flex-col justify-center gap-2 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-900/40">
            {[
              { label: "About you", done: true },
              { label: "Location", done: true },
              { label: "Eligibility", done: true },
              { label: "Review", done: false },
            ].map(({ label, done }) => (
              <div key={label} className="flex items-center gap-2">
                <span
                  aria-hidden
                  className={`flex size-3.5 items-center justify-center rounded-full border text-[8px] ${
                    done
                      ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500"
                      : "border-neutral-300 dark:border-neutral-700"
                  }`}
                >
                  {done ? "✓" : null}
                </span>
                <span className="text-[10px] text-neutral-500 dark:text-neutral-400">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
            Scholarship Application
          </p>
          <p className="mt-0.5 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            A barangay scholarship flow: form, location cascade, review gate, submit. Field by field from <code>@pilipinas/*</code>.
          </p>
          <p className="mt-3 font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
            11 registry items · read-only walkthrough
          </p>
        </Link>

        <Link href="/implementation/pilipinas-gov" className={tileClass} aria-label="pilipinas.gov, in design">
          <div className="flex h-28 items-center gap-3 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-900/40">
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-neutral-900 text-[18px] font-semibold text-neutral-100 dark:bg-neutral-100 dark:text-neutral-900">
              PI
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-700 dark:text-amber-400">
                Under construction
              </p>
              <p className="text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
                The national portal. Built entirely from this registry.
              </p>
            </div>
          </div>
          <p className="mt-4 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
            pilipinas.gov
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
            In design · built from the registry
          </p>
        </Link>

        <div className={dashedTileClass} aria-label="Document request flow, coming soon">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
            Coming soon
          </p>
          <p className="mt-3 text-[13px] font-semibold text-neutral-700 dark:text-neutral-200">
            Document request, end to end
          </p>
          <p className="mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            Request, pay, receive a reference number you can read aloud at a window. The receipt flow every LGU form should have.
          </p>
        </div>

        <div className={dashedTileClass} aria-label="Barangay permit intake, coming soon">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
            Coming soon
          </p>
          <p className="mt-3 text-[13px] font-semibold text-neutral-700 dark:text-neutral-200">
            Barangay permit intake
          </p>
          <p className="mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            Single-screen intake with the PSGC cascade, document checklist, and a status pill the resident can trust.
          </p>
        </div>
      </div>

      <p>
        New implementations get added as they prove useful, not as marketing. If you shipped one
        against this registry, open a pull request; the admission rules live in{" "}
        <code>CONTRIBUTING.md</code>.
      </p>
    </DocsArticle>
  );
}
