import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import {
  BadgeBorderlessDemo,
  BadgeColorsDemo,
  BadgeDemo,
  BadgeIconsDemo,
  BadgeSizesDemo,
} from "./demo";

export const metadata: Metadata = {
  title: "Badge",
};

export default function BadgePage() {
  return (
    <ComponentArticle slug="badge" title="Badge" previewLabel="Variants"
      lede="A short status label scanned before it is read: application state, a flag, an archived record. It trims a long label with an ellipsis instead of wrapping."
    >
      <BadgeDemo />

      <h2 id="colors">Colors</h2>
      <ComponentSpecimen
        code={`<Badge color="amber">For review</Badge>
<Badge color="emerald">Published</Badge>
<Badge color="blue">Budget approved</Badge>`}
      >
        <BadgeColorsDemo />
      </ComponentSpecimen>
      <p>
        Color is a fixed set of eighteen values, never a custom hex. In the solid variant the
        hue is mixed as a 15% tint into the page background in either theme, and the label text
        stays on the foreground role, so contrast never depends on the hue. <code>gray</code>{" "}
        skips the mix and takes the theme neutral fill; <code>accent</code> follows the active{" "}
        <a href="/docs/foundations/colors">accent token</a>. Map your own status enum to colors
        deliberately — see <a href="/docs/foundations/colors">Colors</a> before adding a hue.
      </p>

      <h2 id="sizes">Sizes</h2>
      <ComponentSpecimen
        code={`<Badge color="blue">Default · 24px</Badge>
<Badge color="blue" size="compact">Compact · 20px</Badge>`}
      >
        <BadgeSizesDemo />
      </ComponentSpecimen>
      <p>
        Two steps on the shared size ladder: <code>default</code> is 24px tall,{" "}
        <code>compact</code> 20px. Omit <code>size</code> to follow the surrounding size
        context; legacy <code>sm</code>/<code>md</code>/<code>lg</code> values still resolve
        onto the same ladder.
      </p>

      <h2 id="with-icon">With icon</h2>
      <ComponentSpecimen
        code={`<Badge color="emerald" leadingIcon={Check}>Ready</Badge>
<Badge color="amber" leadingIcon={Clock}>Needs review</Badge>
<Badge color="red" variant="dot" leadingIcon={CircleAlert}>Failed</Badge>`}
      >
        <BadgeIconsDemo />
      </ComponentSpecimen>
      <p>
        <code>leadingIcon</code> takes a glyph from the slot map — in code, a value from{" "}
        <code>useIcons()</code> (the snippets above abbreviate them as{" "}
        <code>Check</code>/<code>Clock</code>/<code>CircleAlert</code>). It is tinted to the badge
        color (muted text for gray) and is decorative — the label carries the meaning, so the
        icon never stands in for words. In the dot and ghost variants the icon takes the dot's
        place. When a badge needs explanation on hover, wrap it in a{" "}
        <a href="/docs/components/tooltip">Tooltip</a> instead of lengthening the label into a
        sentence.
      </p>

      <h2 id="borderless">Borderless</h2>
      <ComponentSpecimen
        code={`<Badge color="emerald" variant="ghost">Published</Badge>
<Badge color="gray" variant="ghost">Archived</Badge>`}
      >
        <BadgeBorderlessDemo />
      </ComponentSpecimen>
      <p>
        The <code>ghost</code> variant is a dot and label with no outline and no side padding,
        in the surrounding text color. It belongs in rows and tables, where the label lines up
        with the column and lifts with the row. Corners still follow the shape context, so a
        sharp preference squares it — the borderless treatment for canvas headers and dense
        lists without inventing a separate variant.
      </p>

      <h2>Props</h2>
      <div className="not-typeset my-4 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left text-caption">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="px-3 py-2 font-medium">Prop</th>
              <th className="px-3 py-2 font-medium">Type</th>
              <th className="px-3 py-2 font-medium">Description</th>
            </tr>
          </thead>
          <tbody className="align-top [&_tr]:border-b [&_tr]:border-border [&_tr:last-child]:border-0">
            <tr>
              <td className="px-3 py-2 font-mono">children</td>
              <td className="px-3 py-2 font-mono">ReactNode</td>
              <td className="px-3 py-2">The status label. Keep it to a word or two; a squeezed badge trims it with an ellipsis.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">variant</td>
              <td className="px-3 py-2 font-mono">"solid" | "dot" | "ghost"</td>
              <td className="px-3 py-2">Filled tint, outlined with a leading dot, or borderless dot and label. Default <code>solid</code>.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">color</td>
              <td className="px-3 py-2 font-mono">18 fixed values</td>
              <td className="px-3 py-2"><code>accent gray red orange amber yellow lime green emerald teal cyan blue indigo violet purple fuchsia pink rose</code>. Default <code>gray</code>.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">size</td>
              <td className="px-3 py-2 font-mono">"default" | "compact"</td>
              <td className="px-3 py-2">24px or 20px tall. Omit to follow the surrounding size context.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">leadingIcon</td>
              <td className="px-3 py-2 font-mono">IconComponent</td>
              <td className="px-3 py-2">Decorative glyph from the slot map, tinted to the color. Replaces the dot in dot/ghost.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">className</td>
              <td className="px-3 py-2 font-mono">string</td>
              <td className="px-3 py-2">Layout only. The label inherits color and weight from the badge, so restyling the label itself is not a supported override.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Accessibility</h2>
      <p>
        Keep a text label: color and icon reinforce the status, they never carry it alone. The
        leading icon is hidden from assistive technology. A squeezed badge trims its label with
        an ellipsis, so keep labels short enough to survive narrow columns. A badge has no
        interactive semantics — wrap it in a link or button when the status itself must be
        actionable, and never rely on a badge inside a table cell to explain itself without the
        row&apos;s own text.
      </p>

      <h2>Related</h2>
      <p>
        Composes with <code>Table</code> for status columns and <code>Card</code> for record tiles.
        Status colors are semantic; see <a href="/docs/foundations/colors">Colors</a> before
        adding a new hue. Hover explanations belong in{" "}
        <a href="/docs/components/tooltip">Tooltip</a>.
      </p>
    </ComponentArticle>
  );
}
