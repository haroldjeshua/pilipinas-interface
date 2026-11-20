import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ColorPalette } from "./color-palette";

export const metadata: Metadata = {
  title: "Colors",
};

export default function ColorsPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Colors"
      lede="Semantic tokens for surfaces, ink and feedback. Swatches read the real values, so switching appearance or accent in the header changes them live."
    >
      <h2 id="palette">Palette</h2>
      <p>
        Four families cover the whole interface: surfaces, interaction washes, status ink and the
        accent ring. Click any tile to copy its token name. The preview control switches the
        appearance preference used across the site.
      </p>
      <ColorPalette />

      <h2 id="in-context">In context</h2>
      <p>
        Most of a page is surface and ink. Interaction fills appear only where a pointer or
        selection has been. Status colors belong to feedback, and the accent belongs to focus and
        selection, not to decoration.
      </p>
      <div className="not-typeset my-5 grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">Focus</p>
          <span
            className="inline-flex h-9 items-center rounded-md px-3 text-[12px] text-neutral-800 outline outline-2 outline-offset-2 dark:text-neutral-100"
            style={{ outlineColor: "var(--focus-ring)" }}
          >
            Focused control
          </span>
          <p className="mt-3 font-mono text-[10px] text-neutral-400">var(--focus-ring)</p>
        </div>
        <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">Status</p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge color="amber" variant="solid">For review</Badge>
            <Badge color="emerald" variant="dot">Verified</Badge>
          </div>
          <p className="mt-3 font-mono text-[10px] text-neutral-400">--warning · --success</p>
        </div>
        <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">Action</p>
          <Button variant="primary" size="compact">Submit</Button>
          <p className="mt-3 font-mono text-[10px] text-neutral-400">--foreground on --background</p>
        </div>
      </div>

      <h2 id="avoid">Avoid</h2>
      <ul>
        <li>Do not fill primary buttons with the accent. It is a focus and selection color.</li>
        <li>Do not set body copy in a status hue. Status tokens label short feedback, not paragraphs.</li>
        <li>Do not stack a hover wash on a selected fill; the fills combine unpredictably across appearances.</li>
        <li>Do not use color alone to carry meaning. Keep the text label on every status and badge.</li>
      </ul>

      <h2 id="ink-and-scale">Ink and scale</h2>
      <p>
        Foreground, muted and border derive from one warm neutral ramp: <code>oklch(0.21 0.01 70)</code>{" "}
        foreground, <code>oklch(0.55 0.008 70)</code> muted, and <code>--border</code>{" "}
        <code>oklch(0.915 0.005 90)</code> in light and <code>oklch(0.27 0.005 90)</code> in dark.
        The text-size preference scales the type ladder and its spacing together; see{" "}
        <a href="/docs/foundations/typography">Typography</a>. Density scales <code>--spacing</code> and, at
        Compact, control height.
      </p>
    </DocsArticle>
  );
}
