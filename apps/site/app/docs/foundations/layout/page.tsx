import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { Badge } from "@/components/ui/badge";
import { SpacingScale } from "./spacing-scale";
import { LayoutPatterns } from "./layout-patterns";
import { BreakpointPreview } from "./breakpoint-preview";
import { LayoutLab } from "./layout-lab";

export const metadata: Metadata = {
  title: "Layout & Spacing",
};

export default function LayoutPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Layout & Spacing"
      lede="Space is a system, not a collection of magic numbers. One spacing base, one size ladder for controls, and a small set of layout relationships that hold from phone to ledger."
    >
      <h2 id="spacing-scale">Spacing scale</h2>
      <p>
        Tailwind&apos;s <code>--spacing</code> base is the whole scale: <code>0.25rem</code> (4px at
        the default text step). <code>gap-2</code>, <code>p-4</code> and <code>mt-6</code> are
        multiples of it. Density and text size scale the base together, so a row grows with larger
        type instead of clipping it.
      </p>
      <SpacingScale />
      <p>
        Use one unit for icon gaps, two for control clusters, three to four for form blocks. Keep
        related things closer than unrelated ones: grouping is the job of space, not of borders.
        Do not invent per-component spacing constants; a one-off value will not follow density.
      </p>

      <h2 id="sizing">Sizing</h2>
      <p>
        Controls follow one size ladder from the shared size context: <code>default</code> is 36px
        tall, <code>compact</code> is 28px. Default icons are 16px and compact icons 14px. Type
        roles are 13/20px body and 12/18px compact, with the full ladder in{" "}
        <a href="/docs/foundations/typography">Typography</a>. Compact suits dense panels and
        toolbars, not touch-first screens: WCAG 2.2 sets a 24px minimum target and iOS guidance
        asks for 44px. Size the glyph to the text beside it and give the control, not the icon,
        the hit area.
      </p>

      <h2 id="primitives">Layout primitives</h2>
      <p>
        No layout grid component ships here. Use the platform: normal flow for reading, flex for
        one dimension, grid for two. Registry components add behavior only where a bare element
        is not enough. Toggle the structure guides to see the box behind each pattern.
      </p>
      <LayoutPatterns />
      <p>
        <code>CardGroup</code> arranges record tiles with shared borders. <code>Table</code> owns
        wide, scannable ledgers and scrolls horizontally when needed. <code>ScrollArea</code> is
        for nested overflow with a visible edge hint, not short content. <code>FieldSet</code>
        groups related controls so the group is announced as one unit.
      </p>

      <h2 id="boundaries">Containers and content boundaries</h2>
      <p>
        The docs shell bounds the page at <code>1232px</code> and the reading column at{" "}
        <code>880px</code>; the systems shell uses <code>1440px</code>. These are layout constants
        in the app, not exported tokens. Fixed rails, such as the 224px sidebar and right rail,
        keep label columns aligned across rows; a trailing action must not change the width of the
        column it sits in.
      </p>
      <div className="not-typeset my-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center justify-center bg-[var(--surface-0)] p-4">
          <div className="w-full max-w-[720px] rounded-lg border border-neutral-300 bg-[var(--surface-1)] p-3 dark:border-neutral-600">
            <p className="m-0 mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
              app shell · max 1232px
            </p>
            <div className="flex gap-2">
              <div className="hidden w-16 shrink-0 rounded border border-dashed border-neutral-300 p-2 font-mono text-[9px] text-neutral-400 sm:block dark:border-neutral-600">
                rail 224px
              </div>
              <div className="min-w-0 flex-1 rounded border border-neutral-300 bg-[var(--surface-3)] p-3 dark:border-neutral-600">
                <p className="m-0 font-mono text-[9px] text-neutral-400">reading column · 880px</p>
                <div className="mt-2 h-2 w-[68%] rounded-sm bg-neutral-200 dark:bg-neutral-700" />
                <div className="mt-1.5 h-2 w-[55%] rounded-sm bg-neutral-200 dark:bg-neutral-700" />
                <p className="m-0 mt-2 font-mono text-[9px] text-neutral-400">measure · ~68ch</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p>
        Bound prose by measure rather than by pixels: Filipino words run longer than English ones,
        so around 68 characters is the working limit from the{" "}
        <a href="/research/03-typography">multilingual typography research</a>.
      </p>

      <h2 id="responsive">Responsive behavior</h2>
      <p>
        Tailwind&apos;s default breakpoints apply: <code>sm</code> 40rem, <code>md</code> 48rem,{" "}
        <code>lg</code> 64rem and <code>xl</code> 80rem. Sidebars appear at <code>lg</code>, the
        secondary rail at <code>xl</code>, and the floating menu takes over below <code>md</code>.
        These are content decisions, not device names. Step through the frame to see when each
        rail arrives.
      </p>
      <BreakpointPreview />
      <p>Prefer wrapping and stacking to horizontal scroll, except for tables and code.</p>

      <h2 id="overflow">Overflow, wrapping and truncation</h2>
      <p>
        Prose wraps; <code>.typeset</code> sets <code>overflow-wrap: break-word</code> so long
        Filipino words do not break the column. A <code>Badge</code> trims a long label with an
        ellipsis and keeps its box. Reference numbers stay in grouped monospace and are never
        truncated. When content genuinely exceeds a region, give it a scroll affordance; never
        hide it.
      </p>
      <div className="not-typeset my-4 grid gap-2 rounded-xl border border-neutral-200 p-4 sm:grid-cols-2 dark:border-neutral-800">
        <div className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
          <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
            wrapping
          </p>
          <p className="m-0 mt-2 break-words text-[13px] leading-5 text-neutral-700 dark:text-neutral-300">
            Pinagkakatiwalaang transaksyon para sa lahat ng mamamayan.
          </p>
        </div>
        <div className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
          <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
            truncation
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Badge color="gray" variant="dot" className="max-w-[9rem]">
              Application under review
            </Badge>
          </div>
          <p className="m-0 mt-2 font-mono text-[10px] tabular-nums text-neutral-500">
            4821 0093 7716 2210
          </p>
        </div>
      </div>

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
        See <a href="/docs/components/card">Card</a>, <a href="/docs/components/table">Table</a> and{" "}
        <a href="/docs/components/scroll-area">Scroll Area</a> for the components that implement
        these rules, and <a href="/research/01-context">Filipino Digital Context</a> for the device
        and connectivity constraints behind them.
      </p>
    </DocsArticle>
  );
}
