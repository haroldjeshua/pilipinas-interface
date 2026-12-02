import type { Metadata } from "next";
import Link from "next/link";
import { SYSTEM_ORDER, SYSTEM_STATUS } from "@/lib/systems";
import { EntryGrid, type EntryGridItem } from "@/components/systems/entry-grid";
import { FauxWindow } from "@/components/systems/faux-windows";

export const metadata: Metadata = {
  title: "Systems",
  description: `Design directions for the front desk of the Republic: ${SYSTEM_ORDER.length} sector systems proposed on the open registry.`,
};

const DESCRIPTORS: Record<string, string> = {
  philsys: "PSA · RA 11055",
  philhealth: "Universal Health Care · RA 11223",
  "ootp-ph": "Office of the President",
  pagibig: "Home Development Mutual Fund · RA 9679",
  lto: "Land Transportation Office · RA 4136",
  dfa: "Department of Foreign Affairs · RA 8239",
  dswd: "Department of Social Welfare and Development",
};

const entries: EntryGridItem[] = SYSTEM_ORDER.map((system) => ({
  name: system.name,
  descriptor: DESCRIPTORS[system.slug] ?? system.agency,
  description: system.tagline,
  href: `/systems/${system.slug}`,
  status: SYSTEM_STATUS[system.slug],
  thumbnail: <FauxWindow slug={system.slug} />,
  // Temporary until each sector supplies a background image. Derived from the
  // system's own declared ground and accent, never a generic palette.
  background: `linear-gradient(135deg, ${system.skin.panelBg} 30%, ${system.skin.accent}2E 100%)`,
}));

/**
 * Systems gallery, editorial index — one entry per sector direction.
 * Meta on the left (name, agency), faux product shot on the right.
 */
export default function SystemsIndexPage() {
  return (
    <div className="mx-auto w-full max-w-[1920px] px-5 pb-20 pt-14 sm:px-10 sm:pt-20 lg:px-16">
      <section className="grid gap-8 border-b border-border pb-10 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <p className="font-mono text-caption uppercase tracking-widest text-muted-foreground">Pilipinas Interface / Design directions</p>
          <h1 className="mt-4 font-display text-[clamp(3.5rem,8vw,7rem)] font-medium leading-[0.92] tracking-[-0.055em] text-foreground">Systems</h1>
        </div>
        <div className="max-w-[58ch] md:justify-self-end">
          <p className="text-title leading-7 text-muted-foreground">
            Distinct product expressions, shaped from a shared foundation. {SYSTEM_ORDER.length} studies across public life.
          </p>
          <p className="mt-3 text-body leading-6 text-muted-foreground">
            Independent design explorations. None represents or speaks for a government agency.
          </p>
          <p className="mt-3 text-body text-muted-foreground">
          Looking for a real implementation?{" "}
          <Link href="/implementation" className="underline underline-offset-2">
            See what&rsquo;s being built with Pilipinas Interface
          </Link>
          .</p>
        </div>
      </section>

      <div className="py-12">
        <EntryGrid items={entries} />
      </div>

      <p className="mx-auto max-w-[62ch] text-center text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
        The sector directions are proposals by Pilipinas Interface. No agency affiliation,
        endorsement, or branding is implied. Every component shown here ships today from the
        registry.
      </p>
    </div>
  );
}
