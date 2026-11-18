import type { Metadata } from "next";
import Link from "next/link";
import { SYSTEM_ORDER, PILIPINAS_GOV } from "@/lib/systems";
import type { PreviewSkin } from "@/lib/systems/types";

export const metadata: Metadata = {
  title: "Systems",
  description:
    "Design directions for the front desk of the Republic: six sector systems proposed on the open registry, and pilipinas.gov, the first implementation, in design in Figma.",
};

interface Specimen {
  /** Primary-action label for the sector's button, verbatim from its dossier preview. */
  action: string;
  buttonBg: string;
  buttonText: string;
  pillBg: string;
  pillText: string;
  pillLabel: string;
  fieldPlaceholder: string;
}

interface Entry {
  slug: string;
  index: string;
  name: string;
  descriptor: string;
  ground: string;
  foreground: string;
  accent: string;
  secondary: string;
  status: "under-construction" | "proposed";
  specimen: Specimen;
}

const PILL_TONES = {
  ok: (skin: PreviewSkin) => [skin.pillOkBg, skin.pillOkText] as const,
  warn: (skin: PreviewSkin) => [skin.pillWarnBg, skin.pillWarnText] as const,
  info: (skin: PreviewSkin) => [skin.pillInfoBg, skin.pillInfoText] as const,
};

const entries: Entry[] = [
  {
    slug: PILIPINAS_GOV.slug,
    index: "01",
    name: PILIPINAS_GOV.name,
    descriptor: "First implementation",
    ground: PILIPINAS_GOV.ground,
    foreground: PILIPINAS_GOV.foreground,
    accent: PILIPINAS_GOV.accent,
    secondary: "The portal, built from this registry. In design in Figma. Tokens land when the implementation does.",
    status: "under-construction",
    specimen: {
      action: "Explore the portal",
      buttonBg: PILIPINAS_GOV.accent,
      buttonText: "#101114",
      pillBg: "transparent",
      pillText: "#E8D9A8",
      pillLabel: "In design",
      fieldPlaceholder: "pilipinas.gov",
    },
  },
  ...SYSTEM_ORDER.map((system, i) => {
    const [pillBg, pillText] = PILL_TONES[system.preview.record.statusTone](system.skin);
    return {
      slug: system.slug,
      index: "0" + (i + 2).toString(),
      name: system.name,
      descriptor: system.agency.split("·")[0].trim(),
      ground: system.skin.headerBg,
      foreground: system.skin.headerText,
      accent: system.skin.accent,
      secondary: system.tagline,
      status: "proposed" as const,
      specimen: {
        action: system.preview.banner.action,
        buttonBg: system.skin.headerBg,
        buttonText: system.skin.headerText,
        pillBg,
        pillText,
        pillLabel: system.preview.record.status,
        fieldPlaceholder: system.preview.field.placeholder,
      },
    };
  }),
];

/** Specimen kicker: the mono micro-label above each tiny component. */
function Kicker({ children }: { children: string }) {
  return (
    <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
      {children}
    </p>
  );
}

/**
 * Systems gallery, editorial index: entries read as a curated feed — meta
 * column on the left (index, name, descriptor), poster + interface specimens
 * on the right — each card renders its sector's own button, status pill and
 * field as live text, never a palette strip.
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
      <ol className="my-32 flex flex-col">
        {entries.map((entry) => (
          <li
            key={entry.slug}
            className="border-t border-neutral-200 py-10 first:border-t-0 first:pt-0 dark:border-neutral-800"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[150px_1fr] md:gap-12">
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

              {/* Poster card */}
              <Link
                href={`/systems/${entry.slug}`}
                aria-label={`${entry.name} — open dossier`}
                className="group block overflow-hidden rounded-3xl outline-none ring-offset-2 transition-[box-shadow] duration-200 ease-out shadow-[0_1px_2px_oklch(0_0_0/0.06),0_8px_24px_oklch(0_0_0/0.07)] hover:shadow-[0_28px_64px_oklch(0_0_0/0.22)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {/* Poster band: ground, radial wash, big serif name */}
                <div
                  className="relative flex h-44 flex-col justify-between overflow-hidden p-5 sm:h-48 sm:p-6"
                  style={
                    {
                      backgroundColor: entry.ground,
                      backgroundImage: `radial-gradient(125% 150% at 0% 0%, ${entry.accent}2e 0%, transparent 60%)`,
                    }
                  }
                >
                  <p
                    className="font-mono text-[9px] uppercase tracking-[0.18em] opacity-80"
                    style={{ color: entry.foreground }}
                  >
                    {entry.descriptor}
                  </p>
                  <div className="flex items-end justify-between gap-4">
                    <p
                      className="font-display text-[34px] font-medium leading-[0.98] tracking-[-0.02em] sm:text-[44px]"
                      style={{ color: entry.foreground }}
                    >
                      {entry.name}
                    </p>
                    {entry.status === "under-construction" ? (
                      <span className="inline-flex shrink-0 items-center rounded-full border border-dashed border-amber-400/70 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                        Under construction
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Interface specimens: the system as components, not swatches */}
                <div className="hidden divide-x divide-neutral-100 border-b border-neutral-100 bg-white sm:flex dark:divide-neutral-800 dark:border-neutral-800 dark:bg-[var(--surface-2)]">
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 p-4">
                    <Kicker>Action</Kicker>
                    <span
                      className="inline-flex h-8 w-fit items-center whitespace-nowrap rounded-md px-3 text-[11px] font-semibold"
                      style={{ backgroundColor: entry.specimen.buttonBg, color: entry.specimen.buttonText }}
                    >
                      {entry.specimen.action}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 p-4">
                    <Kicker>Status</Kicker>
                    <span
                      className="inline-flex h-6 w-fit items-center gap-1.5 rounded-full px-2.5 text-[10px] font-semibold"
                      style={{ backgroundColor: entry.specimen.pillBg, color: entry.specimen.pillText }}
                    >
                      <span aria-hidden className="size-1.5 rounded-full" style={{ backgroundColor: entry.specimen.pillText }} />
                      {entry.specimen.pillLabel}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 p-4">
                    <Kicker>Field</Kicker>
                    <span className="flex h-8 w-fit items-center rounded-md border border-neutral-200 px-2.5 font-mono text-[10px] tracking-[0.04em] text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
                      {entry.specimen.fieldPlaceholder}
                    </span>
                  </div>
                </div>

                {/* Caption */}
                <div className="flex items-start justify-between gap-4 bg-white p-5 dark:bg-[var(--surface-2)]">
                  <p className="max-w-[52ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-300">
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
            </div>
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
