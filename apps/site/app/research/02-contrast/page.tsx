import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Color and Contrast for Outdoor Readability",
};

export default function Research02ContrastPage() {
  return (
    <DocsArticle
      kicker="Research"
      title="Color and Contrast for Outdoor Readability"
      lede="WCAG minimums were written for office light. Pilipinas Interface targets the jeepney terminal at noon."
    >
      <h2>Ambient light is not neutral</h2>
      <p>
        WCAG 2.2 SC 1.4.3 needs 4.5:1 for normal text and 3:1 for large text, calibrated for
        ~200–500 lux indoors. Outdoor Philippine conditions regularly exceed 10,000–50,000 lux in
        shade and reach 100,000 lux in direct sun; the pupil constricts, contrast perception drops,
        and a 4.5:1 that looks crisp inside becomes marginal outside.
      </p>
      <p>
        Budget Android targets in note 01 average 400–500 nits peak brightness. Contrast ratio is
        the only variable the design system actually controls.
      </p>

      <h2>Pilipinas targets</h2>
      <ul>
        <li>Body text (&lt;18px): <strong>7:1</strong> (not 4.5:0).</li>
        <li>Large text (≥18px bold / ≥24px): <strong>4.5:1</strong>.</li>
        <li>UI labels and captions: <strong>4.5:1</strong>.</li>
        <li>Placeholder text: <strong>3:1</strong>.</li>
        <li>Non-text UI (controls): <strong>4.5:1</strong>; decorative/passive: 3:1.</li>
        <li>Focus indicators: <strong>4.5:1</strong> (not the SC 2.4.11 floor of 3:1); use the Fluid accent or a defined ring color, never a browser default.</li>
      </ul>

      <h2>Light surface hierarchy</h2>
      <table className="not-typeset my-4 w-full text-[12px]">
        <thead>
          <tr className="text-left text-neutral-500">
            <th className="py-2 pr-4 font-medium">Role</th>
            <th className="py-2 pr-4 font-medium">Target</th>
            <th className="py-2 font-medium">Ratio vs white</th>
          </tr>
        </thead>
        <tbody className="align-top">
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Page background</td><td className="py-2 pr-4">#FFFFFF</td><td className="py-2">—</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Elevated (cards)</td><td className="py-2 pr-4">#F5F5F5 / #FAFAFA</td><td className="py-2">—</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Primary text</td><td className="py-2 pr-4">#1A1A1A</td><td className="py-2">≈15.9:1</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Secondary text</td><td className="py-2 pr-4">#4A4A4A</td><td className="py-2">≈8.6:1</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Tertiary/muted</td><td className="py-2 pr-4">#7A7A7A</td><td className="py-2">≈4.8:1</td></tr>
        </tbody>
      </table>

      <h2>Flag-color viability</h2>
      <table className="not-typeset my-4 w-full text-[12px]">
        <thead>
          <tr className="text-left text-neutral-500">
            <th className="py-2 pr-4 font-medium">Color</th>
            <th className="py-2 pr-4 font-medium">vs white</th>
            <th className="py-2 font-medium">vs black</th>
          </tr>
        </thead>
        <tbody className="align-top">
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Blue #0032A0</td><td className="py-2 pr-4">—</td><td className="py-2">≈13.4:1</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Red #BF0D3E</td><td className="py-2 pr-4">—</td><td className="py-2">≈5.4:1</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="py-2 pr-4">Yellow #FED141</td><td className="py-2 pr-4">≈1.3:1 (fails)</td><td className="py-2">≈10.3:1</td></tr>
        </tbody>
      </table>
      <p>
        Yellow flag color fails all text contrast on white. It never appears in text; its role is
        decorative accent, dark-surface fills and non-text indicators; always supported by an icon
        or a word, never color-alone.
      </p>

      <h2>Cited by</h2>
      <ul>
        <li><Link href="/docs/components/banner">Banner</Link>; high-contrast warning/error fills calibrated for outdoor readability.</li>
        <li><Link href="/docs/foundations/expressions">Expressions</Link>; the optional civic urgency family inherits these floors.</li>
        <li><Link href="/research/01-context">01; Filipino Digital Context</Link>; the device nit baseline this calibration assumes.</li>
      </ul>
      <p className="text-[12px] text-neutral-500">Source: initial-vision, content/research/02-color-contrast-outdoor.mdx (2026-06-16, status draft).</p>
    </DocsArticle>
  );
}
