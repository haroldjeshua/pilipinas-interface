import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { CardDemo } from "./demo";

export const metadata: Metadata = {
  title: "Card",
};

export default function CardPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Card"
      lede="A surface, not a frame. Header, title, description, optional media and actions separate with rhythm rather than nested borders. No state of its own."
    >
      <div className="not-typeset my-5">
        <CardDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/card" />
      </div>

      <h2>Composition</h2>
      <p>
        <code>CardHeader</code>, <code>CardTitle</code>, <code>CardDescription</code>,{" "}
        <code>CardContent</code>, <code>CardFooter</code>, <code>CardAction</code>,{" "}
        <code>CardEyebrow</code>, <code>CardMedia</code>, <code>CardImage</code> and{" "}
        <code>CardButton</code> fill the slots. <code>CardGroup</code> arranges several cards into a
        grid with shared borders.
      </p>

      <h2>Props</h2>
      <ul>
        <li>
          <code>Card</code>: <code>href</code>, <code>onClick</code>, <code>external</code>,{" "}
          <code>label</code>, <code>selected</code>, <code>disabled</code>,{" "}
          <code>dismissible</code>, <code>dismissOnHover</code>, <code>onDismiss</code>.
        </li>
        <li>
          <code>CardGroup</code>: <code>orientation</code>, <code>columns</code>,{" "}
          <code>border</code>, <code>separated</code>, <code>fluidHover</code>.
        </li>
        <li><code>size="default" | "compact"</code> on either component pins the density step.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        A card is inert unless it is given <code>href</code> or <code>onClick</code>; only then does
        it take a pointer cursor and a focusable role. <code>selected</code> and{" "}
        <code>disabled</code> read as conditions of the record, not as hover effects. A dismissible
        card collapses on dismiss rather than vanishing without warning. Use one card per record;
        a collection belongs in <code>CardGroup</code>.
      </p>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use for a record a reader scans in isolation: who, how far along, what is next.</li>
        <li>Avoid nesting one card inside another; use <code>CardGroup</code> for collections.</li>
        <li>Avoid putting a full data table inside a card; place the table directly on the page.</li>
      </ul>

      <h2>Related</h2>
      <p>
        Composes with <code>Badge</code> for status and <code>Table</code> for dense lists. Surface
        and border values come from <a href="/docs/foundations/colors">Colors</a>.
      </p>
    </DocsArticle>
  );
}
