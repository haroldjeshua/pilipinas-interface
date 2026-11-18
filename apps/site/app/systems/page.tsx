import type { Metadata } from "next";
import Link from "next/link";
import { SYSTEM_ORDER, PILIPINAS_GOV } from "@/lib/systems";
import { SectorPanel } from "@/components/systems/sector-panels";

export const metadata: Metadata = {
  title: "Systems",
  description:
    "Design directions for the front desk of the Republic: six sector systems proposed on the open registry, and pilipinas.gov, the first implementation, in design in Figma.",
};

interface Entry {
  slug: string;
  index: string;
  name: string;
  descriptor: string;
  secondary: string;
  status: "under-construction" | "proposed";
}

const entries: Entry[] = [
  {
    slug: PILIPINAS_GOV.slug,
    index: "01",
    name: PILIPINAS_GOV.name,
    descriptor: "First implementation",
    secondary: "The portal, built from this registry. In design in Figma.",
    status: "under-construction",
  },
  ...SYSTEM_ORDER.map((system, i) => ({
    slug: system.slug,
    index: "0" + (i + 2).toString(),
    name: system.name,
    descriptor: system.agency.split("·")[0].trim(),
    secondary: system.tagline,
    status: "proposed" as const,
  })),
];

/**
 * Systems gallery, editorial index: entries read as a curated feed — meta
 * column on the left (index, name, descriptor), faux product shot on the
 * right. Each thumbnail is a blurred wash of the sector's own palette with a
 * small white app panel floating on it, composed from each dossier's real copy.
 */
export default function SystemsIndexPage() {
  return (
    <div className="mx-auto w-full max-w-[1080px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
      {/* ── Masthead ─────────────────────────────────────────── */}
      <h1 className="text-balance font-display text-[48px] font-medium leading-[1.02] tracking-[-0.02em] text-neutral-900 dark:text-neutral-50 sm:text-[60px]">
        Systems
      </h1>
      <p className="mt-5 max-w-[68ch] text-[15px] leading-7 text-neutral-600 dark:text-neutral-400">
        Pilipinas Interface ships one set of base components. Systems are the same components
        meeting a specific doorway: PhilSys&rsquo;s enrollment desk, Pag-IBIG&rsquo;s loan
        window, the 4Ps release line. Six sector directions are proposed. pilipinas.gov, the
        first implementation, is in design.{" "}
        <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
          None of this is an official government brand.
        </strong>
      </p>

      {/* ── Entries ──────────────────────────────────────────── */}
      <ol className="my-32 flex flex-col gap-14">
        {entries.map((entry) => (
          <li
            key={entry.slug}
            className="grid grid-cols-1 gap-5 md:grid-cols-[150px_1fr] md:gap-12"
          >
            {/* Meta column: index, name, descriptor */}
            <div className="flex items-baseline gap-4 md:flex-col md:items-start md:gap-1 md:pt-2">
              <span className="font-mono text-[11px] tabular-nums text-neutral-400 dark:text-neutral-500">
                {entry.index}
              </span>
              <div>
                <p className="text-[15px] font-semibold leading-6 text-neutral-900 dark:text-neutral-100">
                  {entry.name}
                </p>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
                  {entry.descriptor}
                </p>
              </div>
            </div>

            {/* Card: thumbnail + caption */}
            <Link
              href={`/systems/${entry.slug}`}
              aria-label={`${entry.name} — open dossier`}
              className="group block overflow-hidden rounded-2xl border border-black/5 bg-white outline-none ring-offset-2 transition-[box-shadow,border-color] duration-200 ease-out shadow-[0_1px_2px_oklch(0_0_0/0.05),0_12px_32px_oklch(0_0_0/0.08)] hover:border-black/10 hover:shadow-[0_20px_48px_oklch(0_0_0/0.14)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-white/10 dark:bg-[var(--surface-2)] dark:hover:border-white/15"
            >
              <div className="h-44 overflow-hidden bg-neutral-100 dark:bg-neutral-800/50 sm:h-56">
                <SectorPanel slug={entry.slug} />
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-4">
                <div className="flex items-baseline gap-3">
                  <p className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
                    {entry.name}
                  </p>
                  {entry.status === "under-construction" ? (
                    <span className="inline-flex items-center rounded-full border border-dashed border-amber-500/70 px-1.5 py-px text-[8px] font-semibold uppercase tracking-[0.12em] text-amber-700 dark:border-amber-400/40 dark:text-amber-300">
                      Under construction
                    </span>
                  ) : null}
                </div>
                <p className="max-w-[52ch] text-right text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
                  {entry.secondary}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      {/* ── Colophon ─────────────────────────────────────────── */}
      <p className="mx-auto max-w-[62ch] text-center text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
        The sector directions are proposals by Pilipinas Interface. No agency affiliation,
        endorsement, or branding is implied. pilipinas.gov is a placeholder and carries no
        commitment of availability. Everything here dresses components that ship today from the
        registry.
      </p>
    </div>
  );
}
