import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { SpacingScale } from "../layout/spacing-scale";
import { LayoutLab } from "../layout/layout-lab";

export const metadata: Metadata = {
  title: "Spacing",
};

const BANDS = [
  { band: "Inside a part", values: "4 to 8px", use: "Icon next to its label. Label above its field." },
  { band: "Between related items", values: "12 to 24px", use: "Form fields, list rows, cards in a group." },
  { band: "Between groups", values: "32 to 48px", use: "Sections of a form. Blocks of content." },
  { band: "Between page sections", values: "64 to 128px", use: "Half that on mobile. Density scales it with the base." },
];

export default function SpacingPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Spacing"
      lede="Space is a system, not a collection of magic numbers. One spacing base, scaled by density and text size, with a short list of values that each have a job."
    >
      <h2 id="spacing-scale">Spacing scale</h2>
      <p>
        Tailwind&apos;s <code>--spacing</code> base is the whole scale: <code>0.25rem</code> (4px at
        the default text step). <code>gap-2</code>, <code>p-4</code> and <code>mt-6</code> are
        multiples of it. Density and text size scale the base together, so a row grows with larger
        type instead of clipping it. Every value is a multiple of 4. Pick from the short list
        below and stick to it; bigger values jump further apart, because 64 to 68 barely reads
        while 24 to 32 does. If 24 feels tight, try 32, not 20.
      </p>
      <SpacingScale />
      <p>
        Use one unit for icon gaps, two for control clusters, three to four for form blocks. Keep
        related things closer than unrelated ones: grouping is the job of space, not of borders.
        The space between groups should be at least double the space inside them. Padding around a
        component starts at the largest gap inside it: cards with 16px internal gaps take at least
        16px of padding, 16 to 24px on mobile and 24px and up on desktop. Do not invent per-component spacing constants;
        a one-off value will not follow density.
      </p>

      <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
        <div className="border-b border-neutral-200 bg-neutral-50 px-5 py-2 dark:border-neutral-800 dark:bg-neutral-900/40">
          <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
            where each value goes
          </p>
        </div>
        {BANDS.map((row) => (
          <div
            key={row.band}
            className="grid gap-1 border-b border-neutral-200 px-5 py-3 last:border-b-0 md:grid-cols-[190px_110px_1fr] md:items-baseline md:gap-6 dark:border-neutral-800"
          >
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{row.band}</p>
            <p className="m-0 font-mono text-[11px] tabular-nums text-neutral-500 dark:text-neutral-400">{row.values}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{row.use}</p>
          </div>
        ))}
      </div>

      <h2 id="sizing">Sizing</h2>
      <p>
        Controls follow one size ladder from the shared size context: <code>default</code> is 36px
        tall, <code>compact</code> is 28px. Default icons are 16px and compact icons 14px. Type
        roles are 13/20px body and 12/18px compact, with the full ladder in{" "}
        <a href="/docs/foundations/typography">Typography</a>. Compact suits dense panels and
        toolbars, not touch-first screens. WCAG 2.2 sets a 24px floor; on touch surfaces follow
        the stricter platform guidance, 44px on iOS and 48px on Android, and keep at least 8px
        between targets. Size the glyph to the text beside it and give the control, not the icon,
        the hit area. Buttons take roughly twice the padding on the sides as top and bottom, and
        buttons beside inputs share their height.
      </p>
      <p>
        Forms stay in one column. Labels sit 4 to 8px above their fields, fields sit 16 to 24px
        apart, and field groups sit 32 to 48px apart. Size each field to the information it
        holds: a reference number does not need the width of an address. The primary action
        follows the last field, aligned to its left edge, full width on mobile.
      </p>

      <h2 id="density">Density and preferences</h2>
      <p>
        Density scales <code>--spacing</code> by 0.875, 1 or 1.125 and switches controls to 28px
        at Compact. Text size scales the same base by 1.15 or 1.3. Browser zoom stays independent.
        Values live in <a href="/docs/foundations/colors">Colors</a> and{" "}
        <a href="/docs/foundations/typography">Typography</a>.
      </p>

      <h2 id="try-it">Try it</h2>
      <p>
        Change density and text size to see the base update across the sample, or narrow the
        measure to see why prose stops before the container edge. These two controls write the
        real site-wide preferences.
      </p>
      <LayoutLab />

      <h2 id="related">Related</h2>
      <p>
        <a href="/docs/foundations/layout">Layout</a> arranges what spacing separates: primitives,
        containers, breakpoints and composition rules. <a href="/docs/foundations/radius">Radius</a>{" "}
        covers corners, which follow the same inset arithmetic as padding.{" "}
        <a href="/docs/foundations/motion">Motion</a> is the one system that keeps its own time
        tokens instead of the spacing base.
      </p>
    </DocsArticle>
  );
}
