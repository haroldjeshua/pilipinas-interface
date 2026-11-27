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
      <p>
        The neutral accent is the upstream default. Pilipinas is a project-curated warm accent.
        Cobalt and Crimson come from the national colors and can be selected in the appearance
        preferences. An accent changes interaction ink only; status hues stay untouched.
      </p>
      <ColorPalette />

      <h2 id="national-colors">National colors</h2>
      <p>
        A low-key reference set drawn from the national flag: cobalt, sun yellow and crimson, with a
        reader-friendly ink, paper and white. These are available as tokens but are not wired into
        components, status roles or the default skin. Use them only where a document or collection
        genuinely calls for that reference.
      </p>
      <div className="not-typeset my-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6">
          {[
            { name: "Cobalt", token: "--ph-cobalt", value: "oklch(0.456 0.206 264.1)", ink: false },
            { name: "Sun", token: "--ph-sun", value: "oklch(0.859 0.153 92.4)", ink: true },
            { name: "Crimson", token: "--ph-crimson", value: "oklch(0.513 0.187 14.1)", ink: false },
            { name: "Ink", token: "--ph-ink", value: "oklch(0.246 0.004 128.6)", ink: false },
            { name: "Paper", token: "--ph-paper", value: "oklch(0.964 0.010 93.6)", ink: true },
            { name: "White", token: "--ph-white", value: "oklch(1 0 89.9)", ink: true },
          ].map((color) => (
            <div key={color.token}>
              <div
                className="flex h-20 items-end justify-start border-b border-black/5 p-2 dark:border-white/10"
                style={{ backgroundColor: `var(${color.token})` }}
              >
                <span
                  className="font-mono text-[9px]"
                  style={{ color: color.ink ? "var(--ph-ink)" : "#FFFFFF" }}
                >
                  {color.value}
                </span>
              </div>
              <div className="p-2.5">
                <p className="text-[12px] font-semibold text-neutral-900 dark:text-neutral-100">
                  {color.name}
                </p>
                <p className="mt-0.5 break-all font-mono text-[9px] text-neutral-400 dark:text-neutral-500">
                  {color.token}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[12px] text-neutral-500 dark:text-neutral-400">
        Sun, Paper and White carry ink text; Cobalt, Crimson and Ink carry white. The six values are
        a fixed reference in both appearances and do not follow the accent preference.
      </p>

      <h2 id="national-shades">Shades</h2>
      <p>
        Cobalt, Sun and Crimson each have a 12-step ramp from 50 to 1000, authored in OKLCH. The
        steps hold one hue and vary lightness and chroma, so a pale wash and a deep ink still read as
        the same color. Step 500 is the exact value of the base token. They are reference tokens;
        no component reads them by default.
      </p>
      <div className="not-typeset my-4 space-y-4">
        {(["cobalt", "sun", "crimson"] as const).map((name) => (
          <div key={name}>
            <p className="mb-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">
              {name}
            </p>
            <div className="grid grid-cols-6 gap-1 sm:grid-cols-12">
              {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950, 1000].map((step) => (
                <div key={step} className="overflow-hidden rounded-md border border-black/5 dark:border-white/10">
                  <div className="h-10" style={{ backgroundColor: `var(--ph-${name}-${step})` }} />
                  <p className="bg-white px-1 py-1 text-center font-mono text-[9px] text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400">
                    {step}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-1 font-mono text-[9px] text-neutral-400">--ph-{name}-50 … --ph-{name}-1000</p>
          </div>
        ))}
      </div>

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

      <h2 id="layers">Which token to use</h2>
      <p>
        There are three layers. Build with the first one; the other two are not component APIs.
      </p>
      <ul>
        <li>
          <strong>Semantic roles.</strong> <code>--background</code>, <code>--foreground</code>,{" "}
          <code>--primary</code>, <code>--secondary</code>, <code>--muted</code>, <code>--border</code>,{" "}
          <code>--input</code>, <code>--ring</code>, <code>--hover</code>, <code>--active</code>,{" "}
          <code>--selected</code>, <code>--surface-1</code> to <code>--surface-8</code>, the{" "}
          <code>--info</code> / <code>--success</code> / <code>--warning</code> statuses and the{" "}
          <code>--fs-*</code> / <code>--lh-*</code> type ladder. Their values change with appearance and
          accent while the role stays the same. <code>@theme inline</code> exposes them as utilities such as{" "}
          <code>bg-surface-2</code>, <code>text-muted-foreground</code> and <code>text-body</code>. The
          mappings live in <code>apps/site/app/globals.css</code>.
        </li>
        <li>
          <strong>Reference values.</strong> The <code>--ph-*</code> national ramps and Tailwind&apos;s
          built-in palette are available values, not the vocabulary for building an interface. National steps
          hold their color in both appearances.
        </li>
        <li>
          <strong>Private component values.</strong> Variables such as <code>--btn-bg</code>,{" "}
          <code>--btn-red</code> and <code>--tint</code> belong to a component&apos;s own painting. Read them
          when maintaining that component; do not set them from an application.
        </li>
      </ul>
      <p>
        Registry components read the same roles through <code>var(--token, fallback)</code>, so a copied file
        still renders in a project that has not emitted the full theme. If a treatment cannot be expressed by
        a role, add the role to the stylesheet with light and dark values and map it in{" "}
        <code>@theme inline</code> instead of hardcoding a color in a component.
      </p>

      <h2 id="exceptions">Where literal colors are deliberate</h2>
      <p>
        A few components carry literal colors on purpose. These are exceptions, not a pattern to copy.
      </p>
      <ul>
        <li>
          <strong>Badge.</strong> Its eighteen color values are fixed. A solid badge mixes its hue into{" "}
          <code>--background</code> at 15% and keeps the label on <code>--foreground</code>, so the status
          reads the same in both appearances without a second palette per theme.
        </li>
        <li>
          <strong>Destructive Button.</strong> It uses a red wash with an inline fallback value so the
          treatment still resolves when the project has not emitted that theme color.
        </li>
        <li>
          <strong>Status roles.</strong> <code>--info</code>, <code>--success</code> and{" "}
          <code>--warning</code> are semantic names with separate light and dark literal values. Consumers
          use the role, never the literal.
        </li>
      </ul>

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
