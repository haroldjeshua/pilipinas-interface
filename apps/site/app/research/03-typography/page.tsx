import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Multilingual Typography",
};

export default function Research03TypographyPage() {
  return (
    <DocsArticle
      kicker="Research"
      title="Multilingual Typography"
      lede="Filipino and English code-switch on every screen. The type system has to carry both without one feeling like an afterthought."
    >
      <h2>Word length is the measurable difference</h2>
      <ul>
        <li>English averages roughly 5.1 characters per word.</li>
        <li>Filipino averages 6–8, driven by affixation and repeated syllables (<em>mag-aaral</em>, <em>nagtatrabaho</em>, <em>pinakamaganda</em>).</li>
        <li>Mixed text re-shifts rhythm unpredictably; line breaks fall where neither language predicts them.</li>
      </ul>

      <h2>Measure and line height</h2>
      <table className="not-typeset my-4 w-full text-[12px]">
        <thead>
          <tr className="text-left text-neutral-500">
            <th className="py-2 pr-4 font-medium">Context</th>
            <th className="py-2 pr-4 font-medium">Line height</th>
            <th className="py-2 font-medium">Notes</th>
          </tr>
        </thead>
        <tbody className="align-top">
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Body, mixed EN/FIL</td><td className="py-2 pr-4">1.6–1.7</td><td className="py-2">Looser than English defaults because dense Filipino lines collide</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Headings</td><td className="py-2 pr-4">1.2–1.3</td><td className="py-2">Word length dominates; less sensitive</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">UI labels, form fields</td><td className="py-2 pr-4">1.4–1.5</td><td className="py-2">Must absorb longer Filipino field labels</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Captions / helper</td><td className="py-2 pr-4">1.5–1.6</td><td className="py-2">Often bilingual with parenthetical English</td></tr>
        </tbody>
      </table>
      <p>
        Target body measure: 55–65 characters for English, 70–75 for mixed bilingual text; the
        latter to absorb code-switched sentences without boundary collisions.
      </p>

      <h2>Font stack, as shipped</h2>
      <p>
        Inter is the project&apos;s face. It covers Latin Extended-A/B; the ñ, á, é, í, ó, ú and
        diacritics Filipino loanwords need; and falls back to system-ui for devices where Inter
        hasn&apos;t loaded.
      </p>
      <pre className="overflow-x-auto scroll-fade-x rounded-lg border border-black/[0.06] bg-neutral-50 p-4 text-[12px] leading-5 dark:border-white/[0.06] dark:bg-neutral-900"><code>{`'Inter', system-ui, -apple-system, sans-serif`}</code></pre>
      <p>
        No purpose-built libre Filipino typeface yet exists at the quality bar (hinting, variable
        support, character completeness). If one emerges, the companion backlog item
        (<code>tipong-pinoy</code>, see the initial-vision backlog) is where the evaluation lives.
      </p>

      <h2>Cited by</h2>
      <ul>
        <li><Link href="/docs/foundations/typography">Typography</Link>; the scale on this site inherits these numbers.</li>
        <li><Link href="/patterns/ph-address-input">Location Selector</Link>; bilingual field labels carry the helper-text rule.</li>
        <li><Link href="/research/01-context">01; Filipino Digital Context</Link>; device nth-tier reality behind the measure and line-height choices.</li>
      </ul>
      <p className="text-[12px] text-neutral-500">Source: initial-vision, content/research/03-typography-filipino-english.mdx (2026-06-16, status draft).</p>
    </DocsArticle>
  );
}
