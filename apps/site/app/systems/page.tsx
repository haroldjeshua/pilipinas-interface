import type { Metadata } from "next";
import Link from "next/link";
import { SYSTEM_ORDER, SYSTEM_STATUS, isActiveSystem } from "@/lib/systems";
import { EntryGrid, type EntryGridItem } from "@/components/systems/entry-grid";
import { FauxWindow } from "@/components/systems/faux-windows";

export const metadata: Metadata = {
  title: "Systems",
  description:
    "Contextual design systems built on shared Pilipinas Interface foundations. OP PH, the Office of the President flagship, is in active design; the remaining systems are planned.",
};

const DESCRIPTORS: Record<string, string> = {
  "op-ph": "Office of the President",
  philsys: "PSA · RA 11055",
  philhealth: "Universal Health Care · RA 11223",
  pagibig: "Home Development Mutual Fund · RA 9679",
  lto: "Land Transportation Office · RA 4136",
  dfa: "Department of Foreign Affairs · RA 8239",
  dswd: "Department of Social Welfare and Development",
};

const entries: EntryGridItem[] = SYSTEM_ORDER.map((system) => {
  const active = isActiveSystem(system.slug);
  return {
    name: system.name,
    descriptor: DESCRIPTORS[system.slug] ?? system.agency,
    // Coming-soon entries deliberately carry no href: there is no route.
    href: active ? `/systems/${system.slug}` : undefined,
    status: SYSTEM_STATUS[system.slug],
    thumbnail: <FauxWindow slug={system.slug} />,
    // Temporary until each sector supplies a background image. Derived from the
    // system's own declared ground and accent, never a generic palette: the
    // accent tints the top of the tile and settles to the panel ground below.
    background: `linear-gradient(180deg, ${system.skin.accent}40 0%, ${system.skin.panelBg} 88%)`,
  };
});

/**
 * Systems gallery, editorial index. One flagship System is active (OP PH);
 * the rest are shown as disabled coming-soon cards so the roadmap is visible
 * without exposing unfinished routes. See docs/backlogs/systems-architecture.md.
 */
export default function SystemsIndexPage() {
  return (
    <div className="mx-auto w-full max-w-[1920px] px-5 pb-20 pt-14 sm:px-10 sm:pt-20 lg:px-16">
      <section className="grid gap-8 border-b border-border pb-10 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <h1 className="font-display text-[clamp(3.5rem,8vw,7rem)] font-medium leading-[0.92] tracking-[-0.03em] text-foreground">Systems</h1>
        </div>
        <div className="max-w-[58ch] md:justify-self-end">
          <p className="text-title leading-7 text-muted-foreground">
            A System is a contextual design language for one institution or environment.
            It starts from the shared Pilipinas Interface foundations and develops its own
            identity, structure, and behavior. It is not a reskin.
          </p>
          <p className="mt-3 text-body leading-6 text-muted-foreground">
            OP PH, the Office of the President, is the first flagship and is in active
            design. The other systems below are planned. They are shown as coming soon
            until each one is ready. Looking for a real implementation?{" "}
            <Link href="/implementation" className="underline underline-offset-2">
              See what&rsquo;s being built with Pilipinas Interface
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="py-12">
        <EntryGrid items={entries} />
      </div>

      <p className="mx-auto max-w-[62ch] text-center text-caption text-muted-foreground">
        Independent proposals by Pilipinas Interface. No agency affiliation or endorsement implied.
      </p>
    </div>
  );
}
