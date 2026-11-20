import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Badge",
};

export default function BadgePage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Badge"
      lede="A short status label scanned before it is read: application state, a flag, an archived record. It trims a long label with an ellipsis instead of wrapping."
    >
      <div className="not-typeset my-5 flex flex-wrap items-center gap-2">
        <Badge color="amber">For review</Badge>
        <Badge color="emerald">Published</Badge>
        <Badge color="blue">Budget approved</Badge>
        <Badge color="red" variant="dot">Delinquent</Badge>
        <Badge color="accent" variant="dot">Tracking</Badge>
        <Badge color="gray" variant="ghost">Archived</Badge>
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/badge" />
      </div>

      <h2>Props</h2>
      <ul>
        <li>
          <code>color</code>; <code>accent gray red orange amber yellow lime green emerald teal cyan blue indigo violet purple fuchsia pink rose</code>.
          The <code>accent</code> value follows the active <a href="/docs/foundations/colors">accent token</a>.
        </li>
        <li><code>variant="solid" | "dot" | "ghost"</code>; filled tint, outlined with a leading dot, or text only.</li>
        <li><code>size="default" | "compact"</code>; 24px or 20px tall. Omit to follow the surrounding size context.</li>
      </ul>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use <code>dot</code> for status columns in tables; map your own status enum to a color, do not hard-code label copy here.</li>
        <li>Use <code>ghost</code> inside rows where the label must align with the column text.</li>
        <li>Avoid using color alone to carry meaning. Keep the text label, especially in status and verification states.</li>
      </ul>

      <h2>Related</h2>
      <p>
        Composes with <code>Table</code> for status columns and <code>Card</code> for record tiles.
        Status colors are semantic; see <a href="/docs/foundations/colors">Colors</a> before adding a new hue.
      </p>
    </DocsArticle>
  );
}
