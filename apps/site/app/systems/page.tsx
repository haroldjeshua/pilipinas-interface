import type { Metadata } from "next";
import Link from "next/link";
import { SYSTEM_ORDER, PILIPINAS_GOV } from "@/lib/systems";

export const metadata: Metadata = {
  title: "Systems · Pilipinas Interface",
  description:
    "Design directions for the front desk of the Republic: six sector systems proposed on the open registry, and pilipinas.gov, the first implementation, in design in Figma.",
};

interface Entry {
  slug: string;
  index: string;
  name: string;
  descriptor: string;
  ground: string;
  foreground: string;
  accent: string;
  paletteStrip: readonly string[];
  secondary: string;
  status: "under-construction" | "proposed";
}

const entries: Entry[] = [
  {
    slug: PILIPINAS_GOV.slug,
    index: "01",
    name: PILIPINAS_GOV.name,
    descriptor: "First implementation",
    ground: PILIPINAS_GOV.ground,
    foreground: PILIPINAS_GOV.foreground,
    accent: PILIPINAS_GOV.accent,
    paletteStrip: [PILIPINAS_GOV.accent, "#F4F1EA", "#1E1F24"],
    secondary: "The portal, built from this registry. In design in Figma. Tokens land when the implementation does.",
    status: "under-construction",
  },
  ...SYSTEM_ORDER.map((system, i) => ({
    slug: system.slug,
    index: "0" + (i + 2).toString(),
    name: system.name,
    descriptor: system.agency.split("·")[0].trim(),
    ground: system.skin.headerBg,
    foreground: system.skin.headerText,
    accent: system.skin.accent,
    paletteStrip: system.palette.map((p) => p.hex),
    secondary: system.tagline,
    status: "proposed" as const,
  })),
];

/**
 * Systems gallery, editorial index: instead of a card grid, entries read as a
 * curated feed — meta column on the left (index, name, descriptor), poster card
 * on the right — the layout our Brainwave-style reference uses for long-form
 * release notes, at the scale of a design gallery.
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
      <ol className="mt-14 flex flex-col">
        {entries.map((entry) => (
          <li
            key={entry.slug}
            className="border-t border-neutral-200 py-8 first:border-t-0 first:pt-0 dark:border-neutral-800"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-[150px_1fr] md:gap-12">
              {/* Meta column: index, name, descriptor */}
              <div className="flex items-baseline gap-4 md:flex-col md:items-start md:gap-1 md:pt-1.5">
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
                {/* Poster band */}
                <div
                  className="relative flex h-56 flex-col justify-between overflow-hidden p-6 sm:h-64 sm:p-7"
                  style={
                    {
                      backgroundColor: entry.ground,
                      backgroundImage: `radial-gradient(130% 160% at 0% 0%, ${entry.accent}33 0%, transparent 58%)`,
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
                      className="font-display text-[40px] font-medium leading-[0.98] tracking-[-0.02em] sm:text-[52px]"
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
                {/* Palette strip */}
                <div className="flex h-2.5">
                  {entry.paletteStrip.map((hex, i) => (
                    <span key={i} aria-hidden className="h-full flex-1" style={{ backgroundColor: hex }} />
                  ))}
                </div>
                {/* Caption, below the poster */}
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
      <p className="mx-auto mt-2 max-w-[62ch] text-center text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
        The sector directions are proposals by Pilipinas Interface. No agency affiliation,
        endorsement, or branding is implied. pilipinas.gov is a placeholder and carries no
        commitment of availability. Everything here dresses components that ship today from the
        registry.
      </p>
    </div>
  );
}
