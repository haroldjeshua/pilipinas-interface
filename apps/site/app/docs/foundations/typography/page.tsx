import type { Metadata } from "next";
import { Fragment, type CSSProperties } from "react";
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
    note: "A neutral grotesque trio for controls, forms and reading.",
    state: "Available in preferences",
    faces: [
      { role: "Display", name: "Inter Display", css: "var(--font-inter-display)", classification: "Display sans", note: "Large headlines and heroes, with tighter spacing at display sizes." },
      { role: "Sans", name: "Inter", css: "var(--font-inter)", classification: "Neo-grotesque sans", note: "Controls, labels and body copy." },
      { role: "Serif", name: "Newsreader", css: "var(--font-newsreader)", classification: "Reading serif", note: "Long-form reading where a softer voice helps." },
      { role: "Mono", name: "JetBrains Mono", css: "var(--font-jetbrains-mono)", classification: "Fixed-width", note: "References, codes and keycaps." },
    ],
  },
  {
    name: "Geist",
    note: "A compact, system-adjacent trio for dense screens.",
    state: "Available in preferences",
    faces: [
      { role: "Sans", name: "Geist", css: "var(--font-geist)", classification: "Interface sans", note: "Dense rows and UI labels." },
      { role: "Display / Serif", name: "Geist Serif", css: "var(--font-geist-serif)", classification: "Display serif", note: "Page titles, system names and large headlines." },
      { role: "Mono", name: "Geist Mono", css: "var(--font-geist-mono)", classification: "Fixed-width", note: "PSNs, code and keycaps." },
    ],
  },
  {
    name: "Document",
    note: "For documents, archives and long-form presentation.",
    state: "Available in preferences",
    faces: [
      { role: "Sans", name: "Allo", css: "var(--font-allo)", classification: "Variable sans", note: "Controls and interface text. Rounded, so it reads friendly rather than formal." },
      { role: "Display", name: "Redaction", css: "var(--font-redaction)", classification: "Editorial serif", note: "Headlines and document titles." },
      { role: "Serif", name: "Cormorant Garamond", css: "var(--font-cormorant-garamond)", classification: "Reading serif", note: "Long-form reading in documents and archives." },
      { role: "Mono", name: "Paper Mono", css: "var(--font-paper-mono)", classification: "Fixed-width", note: "Document references and metadata." },
    ],
  },
  {
    name: "Editorial",
    note: "A coordinated type family for expressive headlines, editorial reading and supporting text.",
    state: "Site default",
    faces: [
      { role: "Display", name: "Timeless Serif", css: "var(--font-timeless-serif)", settings: "'wght' 500", classification: "Display serif", note: "Large editorial headlines. The serif display option — choose it or the Grotesk display sans per surface." },
      { role: "Display", name: "Timeless Grotesk", css: "var(--font-timeless-sans-vf)", settings: "'wght' 500, 'STYL' 0", classification: "Display sans", note: "Large sans headlines and heroes. The sans display option, with a stronger typographic personality." },
      { role: "Sans", name: "Timeless Sans", css: "var(--font-timeless-sans-vf)", settings: "'wght' 420, 'STYL' 100", classification: "Text sans", note: "Supporting text and general reading. The Sans style of Timeless Sans (STYL 100), not the Grotesk style." },
      { role: "Serif", name: "Timeless Serif Text", css: "var(--font-timeless-serif)", settings: "'wght' 400, 'STYL' 100", classification: "Text serif", note: "Editorial reading and long-form text at smaller sizes." },
      { role: "Mono", name: "Helix Mono", css: "var(--font-helix-mono)", classification: "Fixed-width", note: "Technical information, references and numerical values." },
    ],
    license: {
      text: "Free for personal and commercial use. Font files may be embedded and distributed as part of a work under the Timeless Free Font License. Independent redistribution is not permitted.",
      links: [
        { label: "Timeless typeface", href: "https://www.timeless.co/type" },
        { label: "Free Font License", href: "https://www.timeless.co/type/license" },
      ],
    },
  },
];

interface HierarchyRow {
  group: string;
  role: string;
  font: string;
  css: string;
  weight: number;
  opsz: number;
  token: string;
  px: string;
  sample: string;
  /** Size/leading overrides for the hero Display step, which sits outside the token ladder. */
  size?: string;
  leading?: string;
}

const HIERARCHY: HierarchyRow[] = [
  {
    group: "Display",
    role: "Display",
    font: "Timeless Serif",
    css: "var(--font-timeless-serif)",
    weight: 500,
    opsz: 25,
    token: "font-display · hero step",
    px: "40 / 42 · sm 52 / 55",
    sample: "Pilipinas Interface",
    size: "clamp(40px, 5vw, 52px)",
    leading: "1.06",
  },
  {
    group: "Headings",
    role: "Heading 1",
    font: "Timeless Serif",
    css: "var(--font-timeless-serif)",
    weight: 700,
    opsz: 25,
    token: "--fs-display / --lh-display",
    px: "28 / 34 · compact 24 / 30",
    sample: "Malinaw na serbisyo, para sa lahat",
  },
  {
    group: "Headings",
    role: "Heading 2",
    font: "Timeless Sans",
    css: "var(--font-timeless-sans)",
    weight: 550,
    opsz: 18,
    token: "--fs-title / --lh-title",
    px: "16 / 22 · compact 15 / 20",
    sample: "Where to begin",
  },
  {
    group: "Headings",
    role: "Heading 3",
    font: "Timeless Sans",
    css: "var(--font-timeless-sans)",
    weight: 550,
    opsz: 18,
    token: "--fs-subtitle / --lh-subtitle",
    px: "14 / 20 · compact 13 / 18",
    sample: "Choose a region to continue",
  },
  {
    group: "Body and interface",
    role: "Body",
    font: "Timeless Sans",
    css: "var(--font-timeless-sans)",
    weight: 400,
    opsz: 14,
    token: "--fs-body / --lh-body",
    px: "13 / 20 · compact 12 / 18",
    sample: "Your reference number is valid for thirty days. Bring one valid ID when you claim it.",
  },
  {
    group: "Body and interface",
    role: "Caption",
    font: "Timeless Sans",
    css: "var(--font-timeless-sans)",
    weight: 400,
    opsz: 14,
    token: "--fs-caption / --lh-caption",
    px: "12 / 16 · compact 11 / 14",
    sample: "Updated 19 Nov 2026 · PSA",
  },
  {
    group: "Code",
    role: "Code",
    font: "Geist Mono",
    css: "var(--font-geist-mono)",
    weight: 500,
    opsz: 14,
    token: "--fs-micro / --lh-micro",
    px: "11 / 14 · compact 10 / 12",
    sample: "4821 0093 7716 2210",
  },
];

function Sample({ row }: { row: HierarchyRow }) {
  const style: CSSProperties = {
    fontFamily: row.css,
    fontSize: row.size ?? `var(${row.token.split(" / ")[0]})`,
    lineHeight: row.leading ?? `var(${row.token.split(" / ")[1]})`,
    fontWeight: row.weight,
    fontVariationSettings: `'wght' ${row.weight}, 'opsz' ${row.opsz}`,
  };
  const className = "m-0 min-w-0 break-words text-neutral-900 dark:text-neutral-50";
  switch (row.role) {
    case "Display":
    case "Heading 1":
      return <h1 className={cn(className, "text-balance")} style={style}>{row.sample}</h1>;
    case "Heading 2":
      return <h2 className={cn(className, "text-balance")} style={style}>{row.sample}</h2>;
    case "Heading 3":
      return <h3 className={cn(className, "text-balance")} style={style}>{row.sample}</h3>;
    case "Caption":
      return <small className={className} style={style}>{row.sample}</small>;
    case "Code":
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
        lede="Four type sets, one size ladder. Each set pairs a display, sans, serif and mono face; choose the one that fits the surface."
      >
        <h2 id="type-sets">Type sets</h2>
        <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
          A type set is a curated set of faces, not a new token layer. Editorial is the site
          default. Interface, Geist and Document are available site-wide through Interface
          preferences. Each face can be copied into a project by its own
          license.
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
          Seven roles cover the scale: a hero display step for index pages, three heading levels
          mapped to <code>h1</code>–<code>h3</code>, body and caption, and a mono code role. Each
          ladder role has a compact step for dense screens. The hero display uses{" "}
          <code>font-display</code> at 40px, rising to 52px on larger screens, as a deliberate
          step outside the ladder.
        </p>
        <div
          data-toc-ignore
          className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800"
        >
          {HIERARCHY.map((row, index) => {
            const firstInGroup = index === 0 || HIERARCHY[index - 1].group !== row.group;
            return (
              <Fragment key={row.role}>
                {firstInGroup ? (
                  <div className="border-b border-neutral-200 bg-neutral-50 px-5 py-2 dark:border-neutral-800 dark:bg-neutral-900/40">
                    <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">{row.group}</p>
                  </div>
                ) : null}
                <div className="grid gap-3 border-b border-neutral-200 p-5 last:border-b-0 dark:border-neutral-800 md:grid-cols-[190px_1fr] md:items-center md:gap-8">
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
              </Fragment>
            );
          })}
        </div>

        <h2 id="in-code">In code</h2>
        <p className="max-w-[62ch] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
          Components read the type tokens through shared helpers, and a size context can pin a region
          to the compact step. Weight rides <code>font-variation-settings</code> on variable faces
          and font-weight matching on static cuts. The text-size preference scales the ladder and its spacing by 1.15 or
          1.3; browser zoom stays independent. The lab uses the shared Slider source; its size,
          tracking and leading changes stay local to the specimen.
        </p>
      </DocsArticle>
    </div>
  );
}
