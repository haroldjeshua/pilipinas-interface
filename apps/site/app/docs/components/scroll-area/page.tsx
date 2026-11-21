import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { ScrollAreaDemo } from "./demo";

export const metadata: Metadata = {
  title: "Scroll Area",
};

export default function ScrollAreaPage() {
  return (
    <ComponentArticle slug="scroll-area" title="Scroll Area"
      lede="A thin overlay scrollbar and an edge fade that hints at more content. Touch devices keep native momentum and rubber-banding."
    >
      <div className="not-typeset my-5">
        <ScrollAreaDemo />
      </div>

      <p>
        The install writes the component and appends the <code>.scroll-fade</code> and{" "}
        <code>.scroll-fade-x</code> mask utilities, the <code>@property --sf-start/--sf-end</code>{" "}
        registrations, named keyframes and a thin scrollbar rule to your <code>globals.css</code>.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>orientation="vertical" | "horizontal" | "both"</code>; vertical by default.</li>
        <li><code>viewportClassName</code>; lands on the inner scrolling viewport. Put <code>scroll-fade</code> or <code>scroll-fade-x</code> here.</li>
        <li><code>className</code>; the outer box. Constrain height or width here.</li>
        <li><code>ScrollBar</code> is exported for custom scrollbar placement.</li>
      </ul>

      <h2>How it works</h2>
      <ul>
        <li>Desktop uses the Base UI scroll area; scrollbars stay mounted while scrollable and change opacity with hover or scroll.</li>
        <li>On touch devices the primitive is skipped, so native overflow physics remain.</li>
        <li>The thumb reads the <code>--overlay</code> RGB triplet, so it adapts to both appearance modes without new tokens.</li>
      </ul>

      <h2>Related</h2>
      <p>
        Pair with <a href="/docs/components/table">Table</a> for long vertical lists. The thumb color
        is part of the <a href="/docs/foundations/colors">Colors</a> token set.
      </p>
    </ComponentArticle>
  );
}
