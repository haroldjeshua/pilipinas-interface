import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { TableDemo } from "./demo";

export const metadata: Metadata = {
  title: "Table",
};

export default function TablePage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Table"
      lede="Applicant ledgers and batch lists. Fluid-hover rows, a size ladder and merged selection fills that reposition with the data. Built for wide admin surfaces."
    >
      <div className="not-typeset my-5 scroll-fade-x overflow-x-auto">
        <TableDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/table" />
      </div>

      <h2>Composition</h2>
      <p>
        <code>TableHeader</code>, <code>TableBody</code>, <code>TableRow</code>,{" "}
        <code>TableHead</code>, <code>TableCell</code> and <code>TableEmpty</code> are all exported.
        Give each row an <code>index</code> so hover and reorder animation track the right row.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>size="default" | "compact"</code>; pins the row ladder. Omit to follow the surrounding size context.</li>
        <li><code>selectedIndices</code>; ordered row indices with the selection treatment applied.</li>
        <li><code>snapKey</code>; change it when rows reorder so selection fills snap to their new positions instead of springing across the table.</li>
        <li><code>TableEmpty</code> accepts <code>columns</code>, <code>title</code>, <code>description</code> and <code>action</code>.</li>
      </ul>
      <p>
        Sorting itself is consumer logic. The component animates rows when the data order changes;
        it does not provide an <code>onSort</code> handler or <code>aria-sort</code> state.
      </p>

      <h2>Behavior and states</h2>
      <p>
        Rows light under the pointer and under keyboard focus through the same hover layer.
        Selection is expressed as a merged fill across consecutive <code>selectedIndices</code>, so
        it reads as one block rather than a row-per-row tint. An empty result uses{" "}
        <code>TableEmpty</code> with a title, an explanation and one next action. See{" "}
        <a href="/docs/foundations/states">States &amp; Feedback</a> for the shared vocabulary.
      </p>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use for ledgers that need scannable columns and row-level actions.</li>
        <li>Avoid for tiny two-column layouts; a list reads better on narrow screens.</li>
        <li>Compose with <code>Badge</code> for status and <code>Checkbox</code> for selection.</li>
      </ul>

      <h2>Related</h2>
      <p>
        Pair with <a href="/docs/components/scroll-area">Scroll Area</a> for long vertical lists.
        Row fills and dividers use the <a href="/docs/foundations/colors">Colors</a> interaction tokens.
      </p>
    </DocsArticle>
  );
}
