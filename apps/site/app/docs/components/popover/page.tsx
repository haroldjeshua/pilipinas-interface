import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { PopoverDemo } from "./demo";

export const metadata: Metadata = { title: "Popover" };

export default function PopoverPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Popover"
      lede="A small anchored surface for secondary content and actions. It stays attached to its trigger and does not take over the page."
    >
      <div className="not-typeset my-5">
        <PopoverDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/popover" />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Popover</code> owns the open state. <code>PopoverTrigger</code> and{" "}
        <code>PopoverClose</code> accept <code>render</code> or <code>asChild</code> so a Button can
        be the control. <code>PopoverContent</code> holds <code>PopoverTitle</code>,{" "}
        <code>PopoverDescription</code> and whatever controls the task needs.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>Popover</code>: <code>open</code>, <code>defaultOpen</code>, <code>onOpenChange</code>, <code>modal</code> (default <code>false</code>, also accepts <code>trap-focus</code>).</li>
        <li><code>PopoverContent</code>: <code>side</code>, <code>align</code>, <code>sideOffset</code>, plus standard div attributes.</li>
        <li><code>PopoverTrigger</code> / <code>PopoverClose</code>: <code>render</code>, <code>asChild</code>.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        Base UI positions the panel against the trigger, flips it on collision and closes it on
        outside press or Escape. The panel enters and exits from the resolved side using the shared
        popup choreography. The surface level is read from its substrate, so a popover opened inside
        a dialog lands one step above it instead of melting into it.
      </p>

      <h2>Accessibility</h2>
      <p>
        Give the panel a <code>PopoverTitle</code> so it has a name. Keep focus management with the
        primitive: a non-modal popover leaves the rest of the page interactive, while{" "}
        <code>modal="trap-focus"</code> holds focus when the task requires it. Do not use a popover
        for validation text that must stay visible; use{" "}
        <a href="/docs/components/field">FieldError</a>.
      </p>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use for compact, contextual content: a small form, a filter, a short explanation.</li>
        <li>Use <a href="/docs/components/tooltip">Tooltip</a> for a label-sized hint and{" "}
          <a href="/docs/components/dialog">Dialog</a> for a decision that needs isolation.</li>
        <li>Avoid nesting deep popovers; if the task grows, move it to a dialog or a page.</li>
      </ul>

      <h2>Responsive</h2>
      <p>
        The panel is 288px wide by default and follows the shared size step through its contents.
        On narrow screens the positioner flips side and alignment to keep the panel in view; keep
        the content short enough to fit without an inner scroll.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/foundations/layout">Layout &amp; Spacing</a> covers the surface ladder,{" "}
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a> the popup timing, and{" "}
        <a href="/docs/components/select">Select</a> is the dedicated control when the panel only
        lists choices.
      </p>
    </DocsArticle>
  );
}
