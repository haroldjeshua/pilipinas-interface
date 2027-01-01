import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SYSTEM_ORDER, SYSTEM_STATUS, isActiveSystem } from "@/lib/systems";
import { EntryGrid, type EntryGridItem } from "@/components/systems/entry-grid";
import { FauxWindow } from "@/components/systems/faux-windows";

export const metadata: Metadata = {
  title: "Systems",
  description:
    "Contextual design systems built on shared Pilipinas Interface foundations. OP PH is in active design; the Official Gazette and other systems are proposed.",
};

const DESCRIPTORS: Record<string, string> = {
  "op-ph": "Office of the President of the Philippines",
  "official-gazette": "Official journal · Commonwealth Act No. 638",
  philsys: "PSA · RA 11055",
  sss: "Social Security System · RA 11199",
  philhealth: "Universal Health Care · RA 11223",
  pagibig: "Home Development Mutual Fund · RA 9679",
  lto: "Land Transportation Office · RA 4136",
  dfa: "Department of Foreign Affairs · RA 8239",
  dswd: "Department of Social Welfare and Development",
};

/** Verified public-domain assets documented in docs/backlogs/systems-assets.md. */
const MEDIA: Record<string, { image: string; alt: string; imageClassName?: string; mark?: string; markClass?: string }> = {
  "op-ph": {
    image: "/systems/op-ph-malacanang.webp",
    alt: "Kalayaan Hall at the Malacañang Palace compound, showing its oxide-red roof",
    mark: "/systems/op-ph-seal.webp",
    markClass: "h-12 w-auto object-contain",
  },
  "official-gazette": {
    image: "/systems/official-gazette-page.webp",
    alt: "First page of the Official Gazette, Volume 115, Number 39, 30 September 2019",
    imageClassName: "object-top",
    mark: "/systems/official-gazette-title.webp",
    markClass: "h-8 w-auto max-w-full object-contain",
  },
};

/** OP PH has two real destinations: the full system entry (introduction,
 *  foundations and study) and the standalone consumer implementation app. */
const OP_ACTIONS = [
  { label: "View System Study", href: "/systems/op-ph" },
  { label: "Visit Implementation", href: "http://localhost:3001" },
];

const entries: EntryGridItem[] = SYSTEM_ORDER.map((system) => {
  const active = isActiveSystem(system.slug);
  const media = MEDIA[system.slug];
  const isGazette = system.slug === "official-gazette";

  return {
    name: system.name,
    descriptor: DESCRIPTORS[system.slug] ?? system.agency,
    description: active
      ? "The system study, foundations and field research, alongside the working OP PH implementation built from those decisions."
      : isGazette
        ? "The official journal of the Republic of the Philippines, edited at the Office of the President. Proposed; no study or implementation published yet."
        : system.tagline,
    // Coming-soon entries deliberately carry no href: there is no route.
    href: active ? `/systems/${system.slug}` : undefined,
    actions: active ? OP_ACTIONS : undefined,
    status: SYSTEM_STATUS[system.slug],
    image: media?.image,
    imageAlt: media?.alt,
    imageClassName: media?.imageClassName,
    mark: media?.mark ? (
      <Image
        src={media.mark}
        alt=""
        width={112}
        height={56}
        className={media.markClass ?? "h-12 w-auto max-w-full object-contain"}
      />
    ) : undefined,
    window:
      system.slug === "op-ph" || system.slug === "official-gazette" ? (
        <FauxWindow slug={`${system.slug}-entry`} />
      ) : undefined,
    thumbnail: media ? undefined : <FauxWindow slug={system.slug} />,
    // Temporary until each sector supplies a background image. Derived from the
    // system's own declared ground and accent, never a generic palette.
    background: media
      ? undefined
      : `linear-gradient(180deg, ${system.skin.accent}40 0%, ${system.skin.panelBg} 88%)`,
  };
});

/** Final grid card: the roster is open. Unlike coming-soon system cards this
 *  one is actionable today. It points at the Systems contribution guide. */
const MORE_TO_COME_CARD: EntryGridItem = {
  name: "More to come",
  descriptor: "Your institution could be next",
  description:
    "One person cannot redesign every institution. Research one, write its SystemProfile, and ship a study others can review, the same path OP PH took.",
  href: "/systems/contribute",
  status: "planned",
  background:
    "linear-gradient(180deg, color-mix(in oklab, var(--foreground) 10%, transparent) 0%, var(--surface-2) 88%)",
  thumbnail: (
    <div className="flex size-full items-center justify-center p-6">
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-300 text-center dark:border-neutral-700">
        <span className="text-[20px] leading-none text-neutral-400" aria-hidden>
          +
        </span>
        <span className="text-[12px] font-medium text-neutral-500 dark:text-neutral-400">
          Next study goes here
        </span>
      </div>
    </div>
  ),
  actions: [{ label: "Create a System study", href: "/systems/contribute" }],
};

/**
 * Systems gallery, editorial index. One System is active (OP PH); the Official
 * Gazette and remaining entries are proposed coming-soon cards so the roadmap
 * is visible without exposing unfinished routes.
 * See docs/backlogs/systems-architecture.md.
 */
export default function SystemsIndexPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-14 sm:px-10 sm:pt-20 lg:px-16">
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
            OP PH is the first System in active design. Its system study and working
            implementation are separate destinations. The Official Gazette and the other
            systems below are proposed and shown as coming soon until each one is ready.
            Looking for a real implementation?{" "}
            <Link href="/implementation" className="underline underline-offset-2">
              See what&rsquo;s being built with Pilipinas Interface
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="py-12">
        <EntryGrid items={[...entries, MORE_TO_COME_CARD]} />
      </div>

      <p className="mx-auto max-w-[62ch] text-center text-caption leading-5 text-muted-foreground">
        Independent proposals by Pilipinas Interface, open to contributions from builders across
        the Philippines. No agency affiliation or endorsement implied. Want your institution on
        this roster?{" "}
        <Link
          href="/contribute"
          className="font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          How to contribute
        </Link>
        .
      </p>
    </div>
  );
}
