import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { ScrollAreaDemo } from "./demo";

export const metadata: Metadata = {
  title: "Scroll Area",
};

export default function ScrollAreaPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Scroll Area"
      lede="Bespoke shape-system scrollbars that stay out of the way but never disappear; touch devices keep native overflow physics. Installs with the scroll-fade edge utilities bundled."
    >
      <div className="not-typeset my-5">
        <ScrollAreaDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/scroll-area" />
      </div>
      <p>
        The install writes the component and appends the <code>.scroll-fade</code> and{" "}
        <code>.scroll-fade-x</code> mask utilities, the <code>@property --sf-start/--sf-end</code>{" "}
        registrations, named keyframes and a thin Firefox/WebKit scrollbar rule to your{" "}
        <code>globals.css</code>. If your install succeeds, the demo above should render exactly.
      </p>

      <h2>Why this is here</h2>
      <p>
        Government offices keep records that genuinely run long — applicant ledgers, ordinances,
        disbursement logs. The old pattern is a nested <code>overflow: scroll</code> div with a
        default chrome scrollbar fighting the page&apos;s own. ScrollArea gives the same the
        audience expects in a premium app: a thin overlay thumb that widens on reach, an edge
        fade that whispers &quot;more below&quot;, and physics that respect the device.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>orientation</code> — <code>&quot;vertical&quot;</code> (default), <code>&quot;horizontal&quot;</code>, <code>&quot;both&quot;</code>.</li>
        <li><code>viewportClassName</code> — lands on the inner scrolling viewport; this is where <code>scroll-fade</code> / <code>scroll-fade-x</code> go.</li>
        <li><code>className</code> — outer box; constrain height/width here.</li>
      </ul>

      <h2>How it works</h2>
      <ul>
        <li>Desktop: built on Base UI <code>ScrollArea</code>. Scrollbars stay mounted while scrollable; opacity only changes with hover/scroll attributes, so no presence-fade churn.</li>
        <li>Touch devices: the Base UI machinery is skipped entirely; you get native <code>overflow</code> physics (momentum, rubber-banding).</li>
        <li>The bespoke scrollbar rides the <code>--overlay</code> RGB triplet, so it stays correct on both theme builds without new tokens.</li>
      </ul>
    </DocsArticle>
  );
}
