import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { TypeLab } from "./type-lab";

export const metadata: Metadata = {
  title: "Typography",
};

const FAMILIES = [
  {
    label: "Display",
    name: "Geist Serif",
    css: "var(--font-geist-serif)",
    classification: "Display serif",
    role: "Ceremonial moments: page titles and system names.",
  },
  {
    label: "Interface",
    name: "Inter Variable",
    css: "var(--font-inter)",
    classification: "Neo-grotesque sans",
    role: "Every control, label and line of body copy.",
  },
  {
    label: "Prose",
    name: "Newsreader",
    css: "var(--font-newsreader)",
    classification: "Reading serif",
    role: "Long-form reading where a softer voice helps.",
  },
  {
    label: "Mono",
    name: "Geist Mono",
    css: "var(--font-geist-mono)",
    classification: "Fixed-width",
    role: "Reference numbers, PSNs, code and keycaps.",
  },
] as const;

const HIERARCHY = [
  {
    role: "Display",
    font: "Geist Serif",
    css: "var(--font-geist-serif)",
    weight: 700,
    opsz: 25,
    token: "--fs-display / --lh-display",
    compact: "--fs-display-compact / --lh-display-compact",
    px: "28 / 34 · compact 24 / 30",
    sample: "Say the big thing",
  },
  {
    role: "Title",
    font: "Inter",
    css: "var(--font-inter)",
    weight: 550,
    opsz: 18,
    token: "--fs-title / --lh-title",
    compact: "--fs-title-compact / --lh-title-compact",
    px: "16 / 22 · compact 15 / 20",
    sample: "A headline that leads the page",
  },
  {
    role: "Subtitle",
    font: "Inter",
    css: "var(--font-inter)",
    weight: 550,
    opsz: 18,
    token: "--fs-subtitle / --lh-subtitle",
    compact: "--fs-subtitle-compact / --lh-subtitle-compact",
    px: "14 / 20 · compact 13 / 18",
    sample: "A subheading sets up what follows",
  },
  {
    role: "Body",
    font: "Inter",
    css: "var(--font-inter)",
    weight: 400,
    opsz: 14,
    token: "--fs-body / --lh-body",
    compact: "--fs-body-compact / --lh-body-compact",
    px: "13 / 20 · compact 12 / 18",
    sample: "Body text for reading. Keep it comfortable and let the heading above do the shouting.",
  },
  {
    role: "Caption",
    font: "Inter",
    css: "var(--font-inter)",
    weight: 400,
    opsz: 14,
    token: "--fs-caption / --lh-caption",
    compact: "--fs-caption-compact / --lh-caption-compact",
    px: "12 / 16 · compact 11 / 14",
    sample: "Captions, labels and small meta",
  },
  {
    role: "Micro",
    font: "Geist Mono",
    css: "var(--font-geist-mono)",
    weight: 500,
    opsz: 14,
    token: "--fs-micro / --lh-micro",
    compact: "--fs-micro-compact / --lh-micro-compact",
    px: "11 / 14 · compact 10 / 12",
    sample: "4821 0093 7716 2210",
  },
] as const;

function FamilySpecimen({
  label,
  name,
  css,
  classification,
  role,
}: (typeof FAMILIES)[number]) {
  return (
    <div className="not-typeset my-4 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="grid md:grid-cols-[minmax(0,1fr)_190px]">
        <div className="p-5 sm:p-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">{label}</p>
          <p
            className="mt-3 truncate text-[clamp(34px,5.5vw,64px)] leading-none tracking-[-0.03em] text-neutral-900 dark:text-neutral-50"
            style={{ fontFamily: css }}
          >
            {name}
          </p>
          <div className="mt-5 space-y-1 font-mono text-[12px] text-neutral-600 dark:text-neutral-400">
            <p className="m-0">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
            <p className="m-0">abcdefghijklmnopqrstuvwxyz</p>
            <p className="m-0">0123456789</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 border-t border-neutral-200 pt-3 text-[11px] text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            <span>{classification}</span>
            <span className="font-mono">{css}</span>
          </div>
          <p className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">{role}</p>
        </div>
        <div
          aria-hidden
          className="relative hidden overflow-hidden border-l border-neutral-200 bg-neutral-50 md:block dark:border-neutral-800 dark:bg-neutral-900/30"
        >
          <span
            className="absolute -bottom-10 left-3 text-[clamp(140px,13vw,210px)] leading-none text-neutral-900 dark:text-neutral-100"
            style={{ fontFamily: css }}
          >
            Aa
          </span>
        </div>
      </div>
    </div>
  );
}

export default function TypographyPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Typography"
      lede="Four families, one ladder. Inter carries the interface, Geist Serif holds display moments, Newsreader reads long prose, and Geist Mono keeps references and code honest."
    >
      <h2 id="typefaces">Typefaces</h2>
      <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
        Each family has one job. The specimens show the full alphabet and numerals in the face the
        components actually load, with the CSS variable that selects it.
      </p>
      <div className="not-typeset">
        {FAMILIES.map((family) => (
          <FamilySpecimen key={family.name} {...family} />
        ))}
      </div>

      <h2 id="try-it">Try it</h2>
      <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
        Switch family, size and weight, or type your own string. Sizes resolve through the live
        type tokens, so the specimen also reflects the site-wide text-size preference.
      </p>
      <TypeLab />

      <h2 id="hierarchy">Hierarchy</h2>
      <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
        Six roles cover every surface. The sample on the right is set in its real size and face;
        the left column names the token pair, the compact pair and the default values.
      </p>
      <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
        {HIERARCHY.map((row) => (
          <div
            key={row.role}
            className="grid gap-3 border-b border-neutral-200 p-5 last:border-b-0 dark:border-neutral-800 md:grid-cols-[190px_1fr] md:gap-8"
          >
            <div className="pt-1">
              <p className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{row.role}</p>
              <p className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">{row.font}</p>
              <p className="mt-1 font-mono text-[10px] leading-4 text-neutral-400">{row.px}</p>
              <p className="mt-1 break-all font-mono text-[10px] leading-4 text-neutral-400">{row.token}</p>
              <p className="break-all font-mono text-[10px] leading-4 text-neutral-400">{row.compact}</p>
            </div>
            <p
              lang="fil"
              className="m-0 min-w-0 break-words text-neutral-900 dark:text-neutral-50"
              style={{
                fontFamily: row.css,
                fontSize: `var(${row.token.split(" / ")[0]})`,
                lineHeight: `var(${row.token.split(" / ")[1]})`,
                fontVariationSettings: `'wght' ${row.weight}, 'opsz' ${row.opsz}`,
              }}
            >
              {row.sample}
            </p>
          </div>
        ))}
      </div>

      <h2 id="in-code">In code</h2>
      <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
        Components read these tokens through the shared type-scale helpers, and a size context can
        pin a region to the compact step. Prose uses the <code>.typeset</code> container; body copy
        sits in muted foreground while headings and links carry the foreground color. Weight and
        optical size ride <code>font-variation-settings</code>, not separate font files.
      </p>
      <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-500 dark:text-neutral-400">
        The text-size preference scales the ladder and its spacing together: <code>Larger</code>{" "}
        multiplies it by 1.15 and <code>Largest</code> by 1.3. Browser zoom and responsive layout
        stay independent of that preference.
      </p>
    </DocsArticle>
  );
}
