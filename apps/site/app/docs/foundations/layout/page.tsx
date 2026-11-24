import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { LayoutLab } from "./layout-lab";

export const metadata: Metadata = {
  title: "Layout & Spacing",
};

export default function LayoutPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Layout & Spacing"
      lede="Space is a system, not a collection of magic numbers. Pilipinas Interface uses one spacing base, one size ladder for controls, and a small set of layout relationships that hold from phone to ledger."
    >
      <h2 id="spacing-scale">Spacing scale</h2>
      <p>
        Tailwind&apos;s <code>--spacing</code> base is the whole scale: <code>0.25rem</code> (4px at
        the default text step). Utilities such as <code>gap-2</code>, <code>p-4</code> and{" "}
        <code>mt-6</code> are multiples of that base. The density and text-size preferences scale it
        together, so a <code>gap-3</code> row grows with larger text instead of clipping it.
      </p>
      <ul>
        <li>Use the base for rhythm: 1 unit for icon gaps, 2 for control clusters, 3 to 4 for form blocks.</li>
        <li>Do not invent per-component spacing constants; a one-off value will not follow density.</li>
        <li>Keep related things closer than unrelated things. Grouping is the job of space, not of borders.</li>
      </ul>

      <h2 id="sizing">Sizing</h2>
      <p>
        Controls follow one size ladder from the shared size context: <code>default</code> is 36px
        tall, <code>compact</code> is 28px. Default icons are 16px and compact icons 14px. Type
        roles are 13/20px body and 12/18px compact, with the full ladder in{" "}
        <a href="/docs/foundations/typography">Typography</a>.
      </p>
      <p>
        Compact is for dense panels and toolbars, not for touch-first screens. WCAG 2.2 sets a
        24px minimum target; a 44px target is the iOS guidance. Size the glyph to the text beside
        it and give the control, not the icon, the hit area.
      </p>

      <h2 id="primitives">Layout primitives</h2>
      <p>
        Pilipinas Interface does not ship a layout grid component. Use the platform: normal document flow for
        reading, flex for one-dimensional rows, and CSS grid for two-dimensional columns. Registry
        components only add behavior where a bare element is not enough.
      </p>
      <ul>
        <li><code>CardGroup</code> arranges record tiles with shared borders.</li>
        <li><code>Table</code> owns wide, scannable ledgers; it scrolls horizontally when needed.</li>
        <li><code>ScrollArea</code> is for nested overflow with a visible edge hint, not for short content.</li>
        <li><code>FieldSet</code> groups related controls so the group is announced as one unit.</li>
      </ul>

      <h2 id="boundaries">Containers and content boundaries</h2>
      <p>
        The current docs shell bounds the page at <code>1232px</code> and the reading column at{" "}
        <code>880px</code>; the systems shell uses <code>1440px</code>. These are layout constants in
        the app, not exported tokens. Bound prose by measure rather than by pixels: Filipino words
        run longer than English ones, so around 68 characters is the working limit from the{" "}
        <a href="/research/03-typography">multilingual typography research</a>.
      </p>
      <p>
        Fixed-width rails, such as the 224px documentation sidebar and right rail, keep label
        columns aligned across rows. Do not let a trailing action change the width of the column it
        sits in.
      </p>

      <h2 id="composition">Page composition</h2>
      <ul>
        <li>One primary action per screen. Additional actions are secondary or ghost.</li>
        <li>One decision per block. Requirements, reference numbers and confirmations get their own rows.</li>
        <li>Progressive disclosure belongs in <code>Accordion</code>; a long advisory belongs in <code>Banner</code>.</li>
        <li>Use surface and ink to group before adding borders or nested panels.</li>
      </ul>

      <h2 id="responsive">Responsive behavior</h2>
      <p>
        The project uses Tailwind&apos;s default breakpoints: <code>sm</code> 40rem, <code>md</code>{" "}
        48rem, <code>lg</code> 64rem and <code>xl</code> 80rem. Sidebars appear at <code>lg</code>,
        the secondary rail at <code>xl</code>, and the floating menu takes over below <code>md</code>.
        These are content decisions, not device names. Prefer wrapping and stacking to horizontal
        scroll, except for tables and code.
      </p>

      <h2 id="overflow">Overflow, wrapping and truncation</h2>
      <p>
        Prose wraps; <code>.typeset</code> sets <code>overflow-wrap: break-word</code> so long
        Filipino words do not break the column. A <code>Badge</code> trims a long label with an
        ellipsis and keeps its box. Reference numbers and identifiers are shown in grouped
        monospace and are not truncated. When content genuinely exceeds a region, give it a
        scroll affordance such as <code>ScrollArea</code> or the table&apos;s horizontal scroll;
        never hide it.
      </p>

      <h2 id="density">Density and preferences</h2>
      <p>
        Density is a token multiplier, not a separate design: <code>compact</code> 0.875,{" "}
        <code>default</code> 1, <code>spacious</code> 1.125. It scales <code>--spacing</code> and,
        at Compact, switches controls to the 28px step. The text-size preference scales the same
        base by 1.15 or 1.3. Browser zoom and responsive layout remain independent. Values and
        behavior are in <a href="/docs/foundations/colors">Colors</a> and{" "}
        <a href="/docs/foundations/typography">Typography</a>.
      </p>

      <h2 id="try-it">Try it</h2>
      <p>
        Change density to see the spacing base update across the sample, or narrow the measure to
        see why prose stops before the container edge. The density control writes the real
        site-wide preference.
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
