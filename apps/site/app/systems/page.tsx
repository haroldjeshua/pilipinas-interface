import type { Metadata } from "next";
import Link from "next/link";
import { SYSTEM_ORDER, SYSTEM_STATUS } from "@/lib/systems";
import { FauxWindow } from "@/components/systems/faux-windows";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Systems",
  description:
    "Design directions for the front desk of the Republic: six sector systems proposed on the open registry.",
};

interface Entry {
  slug: string;
  name: string;
  descriptor: string;
  secondary: string;
}

const DESCRIPTORS: Record<string, string> = {
  philsys: "PSA · RA 11055",
  philhealth: "Universal Health Care · RA 11223",
  pagibig: "Home Development Mutual Fund · RA 9679",
  lto: "Land Transportation Office · RA 4136",
  dfa: "Department of Foreign Affairs · RA 8239",
  dswd: "Department of Social Welfare and Development",
};

const entries: Entry[] = SYSTEM_ORDER.map((system) => ({
  slug: system.slug,
  name: system.name,
  descriptor: DESCRIPTORS[system.slug] ?? system.agency,
  secondary: system.tagline,
}));

/**
 * Systems gallery, editorial index — one entry per sector direction.
 * Meta on the left (name, agency), faux product shot on the right.
 */
export default function SystemsIndexPage() {
  return (
    <div className="mx-auto w-full max-w-[1080px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
      <h1 className="font-display text-[48px] font-medium leading-[1.02] tracking-[-0.02em] text-neutral-900 dark:text-neutral-50 sm:text-[60px]">
        Systems
      </h1>
      <p className="mt-5 max-w-[68ch] text-[15px] leading-7 text-neutral-600 dark:text-neutral-400">
        Systems are expressions of the base components, not a second component library.
        Six sector directions are proposed below.{" "}
        <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
          None of this is an official government brand.
        </strong>
      </p>
      <p className="mt-2 max-w-[68ch] text-[13px] text-neutral-500 dark:text-neutral-400">
        PhilSys is the reference entry. PhilHealth has scenes in progress. Directions marked Soon have
        a proposal dossier only; their tokens and scenes are still being defined.
      </p>
      <p className="mt-2 max-w-[68ch] text-[13px] text-neutral-500 dark:text-neutral-400">
        Looking for a real implementation?{" "}
        <Link href="/implementation" className="underline underline-offset-2">
          See what&rsquo;s being built with Pilipinas Interface
        </Link>
        .
      </p>

      <ol className="my-32 flex flex-col gap-12">
        {entries.map((entry) => (
          <li
            key={entry.slug}
            className="grid grid-cols-1 gap-5 md:grid-cols-[160px_1fr] md:gap-12"
          >
            <div className="flex items-baseline gap-3 md:flex-col md:items-start md:gap-1 md:pt-2">
              <Link
                href={`/systems/${entry.slug}`}
                className="text-[15px] font-semibold leading-6 text-neutral-900 dark:text-neutral-100 hover:underline"
              >
                {entry.name}
              </Link>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
                {entry.descriptor}
              </p>
            </div>

            <Link
              href={`/systems/${entry.slug}`}
              aria-label={`${entry.name} — open dossier`}
              className="group relative block overflow-hidden rounded-2xl border border-neutral-200 bg-white outline-none ring-offset-2 transition-shadow duration-200 ease-out shadow-sm hover:shadow-[0_16px_40px_oklch(0_0_0/0.12)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-[var(--surface-2)]"
            >
              {SYSTEM_STATUS[entry.slug] === "planned" ? (
                <Badge size="compact" color="blue" variant="solid" className="absolute right-4 top-4 z-10">Soon</Badge>
              ) : SYSTEM_STATUS[entry.slug] === "in-progress" ? (
                <Badge size="compact" color="amber" variant="dot" className="absolute right-4 top-4 z-10">In progress</Badge>
              ) : null}
              <div className={cn(
                "h-44 overflow-hidden bg-neutral-100 dark:bg-neutral-800/40 sm:h-56",
                SYSTEM_STATUS[entry.slug] === "planned" && "opacity-50"
              )}>
                <FauxWindow slug={entry.slug} />
              </div>
              <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                <p className="max-w-[56ch] text-[13px] leading-5 text-neutral-600 dark:text-neutral-300">
                  {entry.secondary}
                </p>
                <span
                  aria-hidden
                  className="mt-0.5 shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400 transition-transform duration-200 ease-out group-hover:translate-x-1 dark:text-neutral-500"
                >
                  Open →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      <p className="mx-auto max-w-[62ch] text-center text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
        The sector directions are proposals by Pilipinas Interface. No agency affiliation,
        endorsement, or branding is implied. Every component shown here ships today from the
        registry.
      </p>
    </div>
  );
}
