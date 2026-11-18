import type { Metadata } from "next";
import Link from "next/link";
import { SYSTEM_ORDER, PILIPINAS_GOV } from "@/lib/systems";
import { SectorPanel } from "@/components/systems/sector-panels";

export const metadata: Metadata = {
  title: "Systems",
  description:
    "Design directions for the front desk of the Republic: six sector systems proposed on the open registry, and pilipinas.gov, the first implementation, in design.",
};

interface Entry {
  slug: string;
  name: string;
  descriptor: string;
  secondary: string;
  status: "under-construction" | "proposed";
}

const DESCRIPTORS: Record<string, string> = {
  philsys: "PSA · RA 11055",
  philhealth: "Universal Health Care · RA 11223",
  pagibig: "Home Development Mutual Fund · RA 9679",
  lto: "Land Transportation Office · RA 4136",
  dfa: "Department of Foreign Affairs · RA 8239",
  dswd: "Department of Social Welfare and Development",
};

const entries: Entry[] = [
  {
    slug: PILIPINAS_GOV.slug,
    name: PILIPINAS_GOV.name,
    descriptor: "First implementation",
    secondary: "The portal, built from this registry. In design.",
    status: "under-construction",
  },
  ...SYSTEM_ORDER.map((system) => ({
    slug: system.slug,
    name: system.name,
    descriptor: DESCRIPTORS[system.slug] ?? system.agency,
    secondary: system.tagline,
    status: "proposed" as const,
  })),
];

/**
 * Systems gallery, editorial index — one entry per line of the registry:
 * meta on the left (name, agency), faux product shot on the right.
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
      <ol className="my-32 flex flex-col gap-12">
        {entries.map((entry) => (
          <li
            key={entry.slug}
            className="grid grid-cols-1 gap-5 md:grid-cols-[160px_1fr] md:gap-12"
          >
            {/* Meta column: name + descriptor (+ under-construction chip for the flagship) */}
            <div className="flex items-baseline gap-3 md:flex-col md:items-start md:gap-1 md:pt-2">
              <div className="flex items-baseline gap-2">
                <p className="text-[15px] font-semibold leading-6 text-neutral-900 dark:text-neutral-100">
                  {entry.name}
                </p>
                {entry.status === "under-construction" ? (
                  <span className="inline-flex w-fit items-center rounded-full border border-dashed border-amber-500/60 px-1.5 py-px font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-amber-700 dark:border-amber-400/40 dark:text-amber-300">
                    Under construction
                  </span>
                ) : null}
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
                {entry.descriptor}
              </p>
            </div>

            {/* Card: faux product shot + caption */}
            <Link
              href={`/systems/${entry.slug}`}
              aria-label={`${entry.name} — open dossier`}
              className="group block overflow-hidden rounded-2xl border border-neutral-200 bg-white outline-none transition-shadow duration-200 ease-out shadow-sm hover:shadow-[0_16px_40px_oklch(0_0_0/0.12)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-[var(--surface-2)]"
            >
              <div className="h-44 overflow-hidden bg-neutral-100 dark:bg-neutral-800/40 sm:h-52">
                <SectorPanel slug={entry.slug} />
              </div>
              <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                <p className="max-w-[56ch] text-[13px] leading-5 text-neutral-600 dark:text-neutral-300">
                  {entry.secondary}
                </p>
                <span
                  aria-hidden
                  className="mt-0.5 shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400 transition-transform duration-200 ease-out group-hover:translate-x-1 dark:text-neutral-500"
                >
                  {entry.status === "under-construction" ? "In design →" : "Dossier →"}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      {/* ── Colophon ─────────────────────────────────────────── */}
      <p className="mx-auto max-w-[62ch] text-center text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
        The sector directions are proposals by Pilipinas Interface. No agency affiliation,
        endorsement, or branding is implied. pilipinas.gov is a placeholder and carries no
        commitment of availability. Every component shown here ships today from the registry.
      </p>
    </div>
  );
}
