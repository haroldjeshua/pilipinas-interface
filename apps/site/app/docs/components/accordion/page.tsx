import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { AccordionDemo } from "./demo";

export const metadata: Metadata = {
  title: "Accordion",
};

export default function AccordionPage() {
  return (
    <ComponentArticle slug="accordion" title="Accordion"
      lede="Progressive disclosure for requirements, schedules and FAQ text. One open item or many, with an animated height and a fluid hover fill on the open trigger."
    >
      <div className="not-typeset my-5">
        <AccordionDemo />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Accordion</code> wraps <code>AccordionItem</code> rows. Each row owns an{" "}
        <code>AccordionTrigger</code> and an <code>AccordionContent</code>. All four are exported
        from the same item.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>type="single" | "multiple"</code>; one open item or many.</li>
        <li><code>collapsible</code>; with <code>single</code>, allows closing the open item.</li>
        <li><code>value</code> / <code>defaultValue</code> / <code>onValueChange</code>; controlled by string (single) or string[] (multiple).</li>
        <li><code>size="default" | "compact"</code>; pins rows to 36px or 28px. Omit to follow the surrounding size context.</li>
      </ul>
      <p>
        <code>AccordionGroup</code> is the lower-level primitive for custom headers. It accepts{" "}
        <code>highlight="trigger" | "item"</code> to choose whether the whole row or only the
        chevron column lights on hover.
      </p>

      <h2>Related</h2>
      <p>
        <code>Banner</code> for advisories that must be read without interaction. Type labels follow
        the <a href="/docs/foundations/typography">Typography</a> scale; hover and selected fills use the{" "}
        <a href="/docs/foundations/colors">Colors</a> interaction tokens.
      </p>
    </ComponentArticle>
  );
}
