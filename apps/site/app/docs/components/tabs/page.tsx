import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { TabsDemo } from "./demo";

export const metadata: Metadata = { title: "Tabs" };

export default function TabsPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Tabs"
      lede="Section navigation for peer views of one object. A shared pill slides between items; the selected panel follows immediately."
    >
      <div className="not-typeset my-5">
        <TabsDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/tabs" />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Tabs</code> owns the tab list; <code>TabsItem</code> is one tab.{" "}
        <code>TabsPanel</code> is rendered outside the root and links back through a shared{" "}
        <code>idPrefix</code>. Keep the prefix unique per instance on a page.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>Tabs</code>: controlled <code>selectedIndex</code> + <code>onSelect</code>, <code>idPrefix</code>, <code>activeLabel</code>, <code>size</code>.</li>
        <li><code>TabsItem</code>: <code>index</code>, required <code>label</code>, optional <code>icon</code>.</li>
        <li><code>TabsPanel</code>: <code>index</code>, <code>selectedIndex</code>, <code>idPrefix</code>.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The active pill and any collapsing label animate on selection. With <code>activeLabel</code>,
        only the selected tab shows its text, so every item needs an icon. Panels render only for the
        selected index; there is no hidden panel left in the tab order.
      </p>

      <h2>Accessibility</h2>
      <p>
        Base UI provides the tablist, tab and tabpanel roles and arrow-key movement. The panel stays
        associated with its tab through the shared prefix even though it is rendered outside the
        root. Keep tab labels short and meaningful; do not nest a tab inside another interactive
        control.
      </p>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use for two to five peer views of the same record: details, requirements, status.</li>
        <li>Avoid for steps in a transaction; use a stepper or the flow guidance in Research 05.</li>
        <li>Avoid for page-level navigation; the main nav and sidebar own that job.</li>
      </ul>

      <h2>Responsive</h2>
      <p>
        <code>activeLabel</code> is the compact form for narrow panels. The list follows the shared
        size context; set <code>size</code> on the root to pin a region to the 28px step.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/breadcrumb">Breadcrumb</a> shows where you are,{" "}
        <a href="/docs/components/table">Table</a> holds ledgers, and{" "}
        <a href="/docs/foundations/layout">Layout &amp; Spacing</a> covers the size ladder these tabs
        inherit.
      </p>
    </DocsArticle>
  );
}
