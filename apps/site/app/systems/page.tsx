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
        shadcn CLI. Systems are what happen when those components meet a specific doorway:
        PhilSys&apos;s enrollment desk, Pag-IBIG&apos;s loan window, the 4Ps release line. One
        implementation is in design; six sector directions are proposed.{" "}
        <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
          None of this is an official government brand.
        </strong>
      </p>

      {/* Flagship: first implementation — honestly under construction */}
      <p className="mt-12 text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
        First implementation
      </p>
      <Link
        href="/systems/pilipinas-gov"
        className="group mt-3 flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-[#101114] transition-all hover:border-neutral-700"
      >
        <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-amber-400/60 px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-amber-300">
              Under construction
            </span>
            <p className="mt-4 font-display text-[44px] font-medium leading-none tracking-[-0.02em] text-[#F4F1EA] sm:text-[56px]">
              pilipinas.gov
            </p>
            <p className="mt-3 max-w-md text-[13px] leading-6 text-neutral-400">
              The national portal — the first implementation of this registry. In design in Figma;
              tokens land with the implementation, not before.
            </p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 transition-colors group-hover:text-[#C6A13B]">
            In design →
          </p>
        </div>
        <div className="flex h-2 border-t border-white/10">
          <span className="h-full flex-[3] bg-[#101114]" />
          <span className="h-full flex-[2] bg-[#C6A13B]" />
          <span className="h-full flex-[5] bg-[#1E1F24]" />
        </div>
      </Link>

      <p className="mt-10 text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
        Sector directions — proposed
      </p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
        The sector directions are research and design proposals by Pilipinas Interface; they are not
        affiliated with, endorsed by, or branded as any government agency. pilipinas.gov is a
        placeholder for the first planned implementation and carries no commitment of availability.
        The base components everything here dresses ship today from the registry.
      </p>
    </div>
  );
}
