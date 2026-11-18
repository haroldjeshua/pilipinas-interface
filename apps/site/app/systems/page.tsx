import type { Metadata } from "next";
import Link from "next/link";
import { SYSTEM_ORDER } from "@/lib/systems";

export const metadata: Metadata = {
  title: "Systems · Pilipinas Interface",
  description:
    "Six proposed design directions for the Philippine systems Filipinos transact with daily — PhilSys, PhilHealth, Pag-IBIG, LTO, DFA, DSWD.",
};

export default function SystemsIndexPage() {
  return (
    <div className="mx-auto w-full max-w-[1232px] px-6 py-14 md:px-10">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">
        Systems
      </p>
      <h1 className="mt-2 max-w-2xl text-balance font-display text-[40px] font-medium leading-[1.06] tracking-[-0.02em] text-neutral-900 dark:text-neutral-50 sm:text-[52px]">
        Design directions for the front desk of the Republic.
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">
        Pilipinas Interface ships one set of base components — unstyled, honest, installed with the
        shadcn CLI. Systems are what happen when those components meet a specific counter:
        PhilSys&apos;s enrollment desk, Pag-IBIG&apos;s loan window, the 4Ps release line. Each dossier
        is a proposed direction — palette, type, motion, and the copy contract —{" "}
        <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
          not an official government brand
        </strong>
        .
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {SYSTEM_ORDER.map((system) => (
          <Link
            key={system.slug}
            href={`/systems/${system.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-lg dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-700"
          >
            {/* Poster band: name set on the system's own ground + palette strip */}
            <div
              className="flex h-36 flex-col justify-between p-5"
              style={{ backgroundColor: system.skin.headerBg }}
            >
              <p
                className="font-mono text-[9px] uppercase tracking-[0.16em] opacity-80"
                style={{ color: system.skin.headerText }}
              >
                {system.agency.split("·")[0].trim()}
              </p>
              <p
                className="font-display text-[34px] font-medium leading-none tracking-[-0.02em]"
                style={{ color: system.skin.headerText }}
              >
                {system.name}
              </p>
            </div>
            <div className="flex h-2.5">
              {system.palette.map((entry) => (
                <span
                  key={entry.name}
                  aria-hidden
                  className="h-full flex-1"
                  style={{ backgroundColor: entry.hex }}
                />
              ))}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-[13px] leading-5 text-neutral-600 dark:text-neutral-300">
                {system.tagline}
              </p>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                Proposed direction →
              </p>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-10 max-w-2xl text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
        These dossiers are research and design proposals by Pilipinas Interface. They are not
        affiliated with, endorsed by, or branded as any government agency. The base components they
        dress ship today from the registry; per-system theme packages are intentionally unshipped
        until each direction is adopted.
      </p>
    </div>
  );
}
