import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { TypeLab } from "./type-lab";
import { TypeSetProvider, TypeSetSwitcher, type TypeSet } from "./type-set-switcher";
import { Hierarchy } from "./hierarchy";
import { specimenFontVariables } from "./fonts";

export const metadata: Metadata = {
  title: "Typography",
};

// Editorial leads the list: it is the site default, and the switcher should
// match the interface preferences order (editorial, interface, geist, document).
const TYPE_SETS: TypeSet[] = [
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
];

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
        <TypeSetProvider sets={TYPE_SETS}>
          <TypeSetSwitcher />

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
            step outside the ladder. Sizes, leading and weights stay on this ladder for every set.
            Only the faces follow the type set selected above.
          </p>
          <Hierarchy />
        </TypeSetProvider>

        <h2 id="choosing-type">Choosing and grouping type</h2>
        <p>
          You are not limited to the sets this site ships. But the choices below are the ones the
          foundations can actually back, so start here before reaching for a new family.
        </p>
        <ul>
          <li>
            <strong>Pick by role, not by font.</strong> Decide what you need three faces to do:
            display for headings, text for reading, mono for code and references. Then choose faces
            for those jobs. Most projects need two families plus a mono, not four.
          </li>
          <li>
            <strong>Try the shipped sets first.</strong> Four type sets are installed and can be
            previewed from the interface preferences: Editorial (the default), Interface, Geist, and
            Document. Switch between them above and watch the same content change. If one already
            fits, changing families buys you little.
          </li>
          <li>
            <strong>Group for contrast in structure, not mood.</strong> Pair a text face with a
            display face that shares its construction (same skeleton, different weight or width)
            rather than two near-identical sans faces. Hierarchy comes from size and weight on the
            ladder before it comes from a second family.
          </li>
          <li>
            <strong>Test in Filipino.</strong> Longer words, Spanish-derived spellings and
            diacritics change how a line wraps. Check your longest labels, not just English
            placeholders, and keep the measure around 60 to 75 characters.
          </li>
          <li>
            <strong>Keep the contract.</strong> Components read the token ladder, not family names.
            Whatever you choose, keep sizes, leading and weights on the scale described above so
            every copied component still behaves. The design-rule lint flags off-scale values.
          </li>
          <li>
            <strong>Verify contrast and fallbacks.</strong> A new face must clear the same contrast
            floors as the default, with a sensible fallback stack while it loads. Check{" "}
            <a href="/docs/foundations/accessibility">Accessibility</a> before shipping a family
            change.
          </li>
        </ul>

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
