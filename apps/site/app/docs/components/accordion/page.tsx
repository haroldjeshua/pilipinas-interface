import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { ApiReference, type ApiPart } from "@/components/api-reference";
import {
  AccordionDemo,
  AccordionSingleModeDemo,
  AccordionMultipleModeDemo,
  AccordionFilledDemo,
  AccordionIconsLeadingDemo,
  AccordionIconsPlusMinusDemo,
  AccordionIconsLeftDemo,
  AccordionHighlightItemDemo,
  AccordionHighlightTriggerDemo,
  AccordionDefaultSizeDemo,
  AccordionCompactSizeDemo,
  AccordionSharpShapeDemo,
  AccordionRoundedShapeDemo,
  AccordionPillShapeDemo,
  AccordionStatesDemo,
  AccordionSystemDemo,
} from "./demo";

export const metadata: Metadata = {
  title: "Accordion",
};

const ACCORDION_API: ApiPart[] = [
  {
    name: "Accordion",
    description: "The root. Standalone, or swap in AccordionGroup for fluid hover across rows.",
    props: [
      { prop: "type", type: '"single" | "multiple"', default: '"single"', description: "One open item or many." },
      { prop: "value", type: "string | string[]", description: "Controlled open value(s): a string in single mode, an array in multiple." },
      { prop: "defaultValue", type: "string | string[]", description: "Initial open value(s) when uncontrolled." },
      { prop: "onValueChange", type: "(value) => void", description: "Called with the new string (single) or string[] (multiple)." },
      { prop: "variant", type: '"plain" | "filled"', default: '"plain"', description: "Plain rows, or surface blocks with an 8px gap that step up a surface level when open." },
      { prop: "size", type: '"default" | "compact"', default: "SizeProvider", description: "Pins rows to 36px or 28px. Omitted, it follows the surrounding ladder step." },
      { prop: "collapsible", type: "boolean", default: "true", description: "Accepted for API parity; single mode is always collapsible." },
      { prop: "className", type: "string", description: "Layout only. The root ships at 288px; widen it with w-full inside your container." },
    ],
  },
  {
    name: "AccordionGroup",
    description: "Root primitive for custom headers: the same props as Accordion, plus a group-wide highlight and fluid hover that tracks the pointer across rows.",
    props: [
      { prop: "highlight", type: '"item" | "trigger"', default: '"item"', description: "What an open item tints: the row and its panel as one block, or the row only while hovered." },
      { prop: "…root props", type: "AccordionProps", description: "type, value, defaultValue, onValueChange, variant and size all pass through." },
    ],
  },
  {
    name: "AccordionItem",
    description: "One row and its panel.",
    props: [
      { prop: "value", type: "string", description: "Identifies the item in the open set.", required: true },
      { prop: "disabled", type: "boolean", default: "false", description: "Dims the row, drops hover fills and blocks activation." },
      { prop: "highlight", type: '"item" | "trigger"', default: "from group", description: "Per-item override of the group's highlight choice." },
      { prop: "index", type: "number", description: "Registers the row for fluid hover inside an AccordionGroup." },
    ],
  },
  {
    name: "AccordionTrigger",
    description: "The toggle row. A native button with aria-expanded; Enter and Space toggle.",
    props: [
      { prop: "leadingIcon", type: "IconComponent", description: "Slot-map icon at the left of the label. The right edge stays reserved for the indicator." },
      { prop: "indicator", type: '"chevron" | "plus-minus"', default: '"chevron"', description: "Toggle glyph: the chevron rotates 90°, the plus swaps to a minus." },
      { prop: "indicatorPosition", type: '"left" | "right"', default: '"right"', description: "Which edge holds the indicator. Use left only when the leading slot is empty." },
      { prop: "…button props", type: "ButtonHTMLAttributes", description: "Passed to the underlying button." },
    ],
  },
  {
    name: "AccordionContent",
    description: "The panel. Height springs open and closed; content stays mounted for measurement.",
    props: [
      { prop: "children", type: "ReactNode", description: "Panel content, inset with the size ladder's padding." },
      { prop: "…div props", type: "HTMLAttributes", description: "Passed to the inner animated wrapper." },
    ],
  },
];

export default function AccordionPage() {
  return (
    <ComponentArticle
      slug="accordion"
      title="Accordion"
      previewLabel="Single · collapsible"
      lede="Short questions, one answer open at a time — or many. Animated height, fluid hover, and a panel that keeps its provenance attached."
    >
      <AccordionDemo />

      <h2 id="modes">Modes</h2>
      <ComponentSpecimen title="Single · collapsible"
        code={`<Accordion type="single" defaultValue="a">
  <AccordionItem value="a">…</AccordionItem>
  <AccordionItem value="b">…</AccordionItem>
</Accordion>`}
      >
        <AccordionSingleModeDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="Multiple"
        code={`<Accordion type="multiple" defaultValue={["a", "b"]}>
  <AccordionItem value="a">…</AccordionItem>
  <AccordionItem value="b">…</AccordionItem>
</Accordion>`}
      >
        <AccordionMultipleModeDemo />
      </ComponentSpecimen>
      <p>
        <code>single</code> keeps one panel open — the default for FAQs and charged paragraphs most
        readers need once. <code>multiple</code> lets readers compare requirements side by side.
        Values are a string in single mode, <code>string[]</code> in multiple.
      </p>

      <h2 id="filled">Filled</h2>
      <ComponentSpecimen
        code={`<Accordion type="single" variant="filled" defaultValue="schedules">
  <AccordionItem value="schedules">
    <AccordionTrigger leadingIcon={CalendarIcon}>
      When is my barangay on the caravan?
    </AccordionTrigger>
    <AccordionContent>Schedules are posted at your barangay hall.</AccordionContent>
  </AccordionItem>
</Accordion>`}
      >
        <AccordionFilledDemo />
      </ComponentSpecimen>
      <p>
        <code>variant="filled"</code> separates each item into a surface block with an 8px gap
        between blocks: <code>--surface-3</code> with a hairline at rest, stepping to{" "}
        <code>--surface-4</code> plus <code>--shadow-2</code> when open. The fills come from the{" "}
        <a href="/docs/foundations/colors">Colors</a> surface ladder — in dark mode the surface
        step reads, in light mode the shadow ring does. Reach for it when items are destinations;
        the plain variant stays for text lists that read as lines.
      </p>

      <h2 id="icons">Icons</h2>
      <ComponentSpecimen title="Leading icon · chevron right"
        code={`{/* Left slot is the item's icon; right edge is reserved for the toggle. */}
<AccordionTrigger leadingIcon={CalendarIcon}>…</AccordionTrigger>`}
      >
        <AccordionIconsLeadingDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="Plus–minus"
        code={`{/* Plus/minus swaps glyph instead of rotating. */}
<AccordionTrigger indicator="plus-minus">…</AccordionTrigger>`}
      >
        <AccordionIconsPlusMinusDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="Indicator left"
        code={`{/* Indicator first, tree-style. */}
<AccordionTrigger indicatorPosition="left">…</AccordionTrigger>`}
      >
        <AccordionIconsLeftDemo />
      </ComponentSpecimen>
      <p>
        <code>leadingIcon</code> takes an icon from the slot map; it strengthens with the label on
        hover and open, exactly like the indicator. The right edge is reserved for the toggle —
        chevron rotates, <code>plus-minus</code> swaps glyph. Move the indicator with{" "}
        <code>indicatorPosition="left"</code> only when the leading slot is unused.
      </p>

      <h2 id="highlight">Highlight</h2>
      <ComponentSpecimen title="Highlight · item"
        code={`<AccordionItem value="a" highlight="item">
  <AccordionTrigger>Item</AccordionTrigger>
  <AccordionContent>The whole open block tints.</AccordionContent>
</AccordionItem>`}
      >
        <AccordionHighlightItemDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="Highlight · trigger"
        code={`<AccordionItem value="a" highlight="trigger">
  <AccordionTrigger>Trigger</AccordionTrigger>
  <AccordionContent>Only the row tints; the panel keeps the page surface.</AccordionContent>
</AccordionItem>`}
      >
        <AccordionHighlightTriggerDemo />
      </ComponentSpecimen>
      <p>
        <code>highlight="item"</code> (default) paints the open row and its panel as one block.{" "}
        <code>"trigger"</code> scopes the tint to the row — the way a sidebar row highlights
        without colouring its sub-tree. Inside <code>AccordionGroup</code> the group decides for
        every row.
      </p>

      <h2 id="sizes">Sizes</h2>
      <ComponentSpecimen title="Default · 36px"
        code={`<Accordion size="default">…</Accordion>`}
      >
        <AccordionDefaultSizeDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="Compact · 28px"
        code={`<Accordion size="compact">…</Accordion>`}
      >
        <AccordionCompactSizeDemo />
      </ComponentSpecimen>
      <p>
        Rows follow the size ladder: 36px default, 28px compact. Omit <code>size</code> and the
        accordion follows the surrounding size context.
      </p>

      <h2 id="shapes">Shapes</h2>
      <ComponentSpecimen title="Sharp"
        code={`<ShapeProvider defaultShape="sharp">
  <Accordion>…</Accordion>
</ShapeProvider>`}
      >
        <AccordionSharpShapeDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="Rounded"
        code={`<ShapeProvider defaultShape="rounded">
  <Accordion>…</Accordion>
</ShapeProvider>`}
      >
        <AccordionRoundedShapeDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="Pill"
        code={`<ShapeProvider defaultShape="pill">
  <Accordion>…</Accordion>
</ShapeProvider>`}
      >
        <AccordionPillShapeDemo />
      </ComponentSpecimen>
      <p>
        Corner style comes from the shape context, so the open tint, hover fill and focus ring
        nest the same way as every other control. The accordion never picks its own radius.
      </p>

      <h2 id="in-a-system">In a system</h2>
      <ComponentSpecimen
        code={`<SystemTheme slug="op-ph">
  <Accordion type="single" defaultValue="copy">
    <AccordionItem value="copy">
      <AccordionTrigger>Where is the signed copy?</AccordionTrigger>
      <AccordionContent>
        Type, number, signed date, issuing office and PDF travel
        together; summaries are labelled.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</SystemTheme>`}
      >
        <AccordionSystemDemo />
      </ComponentSpecimen>
      <p>
        A System dresses the same accordion — type voices, spacing and the oxide marker come from
        the theme scope, while height motion and keyboard behaviour stay inherited. No fork, no
        reskin. See the{" "}
        <a href="/systems/op-ph">OP PH inheritance table</a>.
      </p>

      <h2 id="states">States</h2>
      <ComponentSpecimen
        code={`<Accordion type="single" defaultValue="open">
  <AccordionItem value="open">…</AccordionItem>
  <AccordionItem value="closed">…</AccordionItem>
  <AccordionItem value="locked" disabled>…</AccordionItem>
</Accordion>`}
      >
        <AccordionStatesDemo />
      </ComponentSpecimen>
      <p>
        Opening springs the height while the body dissolves ahead of the clip edge, so rows below
        never read as shoved. A <code>disabled</code> item dims, drops out of hover fills and
        cannot be activated.
      </p>

      <ApiReference parts={ACCORDION_API} />

      <h2 id="accessibility">Accessibility</h2>
      <p>
        Triggers are native buttons with <code>aria-expanded</code>; each panel is a region named
        by its trigger, and the indicator glyph is decorative — state lives on the button. Enter
        and Space toggle. Height motion collapses to an instant snap under
        reduced motion. Keep triggers as short questions or noun phrases — and never hide a
        required step or a download behind one.
      </p>

      <h2>Related</h2>
      <p>
        For an advisory that must be read without interaction, use{" "}
        <a href="/docs/components/banner">Banner</a>. Labels follow the{" "}
        <a href="/docs/foundations/typography">Typography</a> scale; hover and open fills use the{" "}
        <a href="/docs/foundations/colors">Colors</a> interaction tokens.
      </p>
    </ComponentArticle>
  );
}
