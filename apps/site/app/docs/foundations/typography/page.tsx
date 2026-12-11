import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { DocsArticle } from "@/components/docs-article";
import { cn } from "@/lib/utils";
import { TypeLab } from "./type-lab";
import { TypeSetSwitcher, type TypeSet } from "./type-set-switcher";
import { specimenFontVariables } from "./fonts";

export const metadata: Metadata = {
  title: "Typography",
};

const TYPE_SETS: TypeSet[] = [
  {
    name: "Interface",
    note: "The default for controls, forms and reading.",
    state: "Loaded site-wide",
    faces: [
      { role: "Sans", name: "Inter", css: "var(--font-inter)", classification: "Neo-grotesque sans", note: "Controls, labels and body copy." },
      { role: "Serif", name: "Newsreader", css: "var(--font-newsreader)", classification: "Reading serif", note: "Long-form reading where a softer voice helps." },
      { role: "Mono", name: "JetBrains Mono", css: "var(--font-jetbrains-mono)", classification: "Fixed-width", note: "References, codes and keycaps." },
    ],
  },
  {
    name: "Geist",
    note: "A compact, system-adjacent trio for dense screens.",
    state: "Loaded site-wide",
    faces: [
      { role: "Sans", name: "Geist", css: "var(--font-geist)", classification: "Interface sans", note: "Dense rows and UI labels." },
      { role: "Serif", name: "Geist Serif", css: "var(--font-geist-serif)", classification: "Display serif", note: "Page titles and system names." },
      { role: "Mono", name: "Geist Mono", css: "var(--font-geist-mono)", classification: "Fixed-width", note: "PSNs, code and keycaps." },
    ],
  },
  {
    name: "Document",
    note: "For documents, archives and long-form presentation. Allo is an interim sans while a more editorial pairing is decided.",
    state: "Loaded on this page",
    faces: [
      { role: "Sans", name: "Allo", css: "var(--font-allo)", classification: "Variable sans", note: "Interim option. Rounded, so it reads friendly rather than formal." },
      { role: "Serif", name: "Redaction", css: "var(--font-redaction)", classification: "Editorial serif", note: "Headlines and document titles." },
      { role: "Mono", name: "Paper Mono", css: "var(--font-paper-mono)", classification: "Fixed-width", note: "Document references and metadata." },
    ],
  },
];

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
    sample: "Malinaw na serbisyo, para sa lahat",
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
    sample: "Where to begin",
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
    sample: "Choose a region to continue",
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
    sample: "Your reference number is valid for thirty days. Bring one valid ID when you claim it.",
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
    sample: "Updated 19 Nov 2026 · PSA",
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

function Sample({ row }: { row: (typeof HIERARCHY)[number] }) {
  const style: CSSProperties = {
    fontFamily: row.css,
    fontSize: `var(${row.token.split(" / ")[0]})`,
    lineHeight: `var(${row.token.split(" / ")[1]})`,
    fontVariationSettings: `'wght' ${row.weight}, 'opsz' ${row.opsz}`,
  };
  const className = "m-0 min-w-0 break-words text-neutral-900 dark:text-neutral-50";
  switch (row.role) {
    case "Display":
      return <h1 className={cn(className, "text-balance")} style={style}>{row.sample}</h1>;
    case "Title":
      return <h2 className={cn(className, "text-balance")} style={style}>{row.sample}</h2>;
    case "Subtitle":
      return <h3 className={cn(className, "text-balance")} style={style}>{row.sample}</h3>;
    case "Caption":
      return <small className={className} style={style}>{row.sample}</small>;
    case "Micro":
      return <code className={cn(className, "tabular-nums")} style={style}>{row.sample}</code>;
    default:
      return <p className={cn(className, "text-pretty")} style={style}>{row.sample}</p>;
  }
}

export default function TypographyPage() {
  return (
    <div className={specimenFontVariables}>
      <DocsArticle
        kicker="Foundation"
        title="Typography"
        lede="Three type sets, one size ladder. Each set pairs a sans, a serif and a mono face; choose the one that fits the surface."
      >
        <h2 id="type-sets">Type sets</h2>
        <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
          A type set is a curated trio, not a new token layer. Interface and Geist load across the
          site. Document loads on this page only. Each face can be copied into a project by its
          own license.
        </p>
        <TypeSetSwitcher sets={TYPE_SETS} />

        <h2 id="try-it">Try it</h2>
        <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
          Switch face, size and weight, or type your own string. Sizes resolve through the live type
          tokens, so the specimen follows the site-wide text-size preference.
        </p>
        <TypeLab />

        <h2 id="hierarchy">Hierarchy</h2>
        <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
          Six roles cover the interface scale, each with a compact step for dense screens. Index
          heroes use <code>font-display</code> at 48px, rising to 60px, as a deliberate step
          outside this ladder.
        </p>
        <div
          data-toc-ignore
          className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800"
        >
          {HIERARCHY.map((row) => (
            <div
              key={row.role}
              className="grid gap-3 border-b border-neutral-200 p-5 last:border-b-0 dark:border-neutral-800 md:grid-cols-[190px_1fr] md:items-center md:gap-8"
            >
              <div>
                <p className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{row.role}</p>
                <p className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">
                  {row.font} · wght {row.weight}
                </p>
                <p className="mt-1 font-mono text-[10px] leading-4 text-neutral-400">{row.px}</p>
                <p className="mt-1 font-mono text-[9px] leading-4 text-neutral-400">{row.token}</p>
              </div>
              <Sample row={row} />
            </div>
          ))}
        </div>

        <h2 id="in-code">In code</h2>
        <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
          Components read the type tokens through shared helpers, and a size context can pin a region
          to the compact step. Weight and optical size ride <code>font-variation-settings</code>, not
          separate font files. The text-size preference scales the ladder and its spacing by 1.15 or
          1.3; browser zoom stays independent. The lab uses the shared Slider source; its size,
          tracking and leading changes stay local to the specimen.
        </p>
      </DocsArticle>
    </div>
  );
}
