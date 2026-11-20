import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { DialogDemo } from "./demo";

export const metadata: Metadata = { title: "Dialog" };

export default function DialogPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Dialog"
      lede="A focused interruption for a decision that needs the whole page to stop. Open, close and focus return are owned by the primitive."
    >
      <div className="not-typeset my-5">
        <DialogDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/dialog" />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Dialog</code> owns the open state. <code>DialogTrigger</code> and{" "}
        <code>DialogClose</code> accept <code>render</code> or <code>asChild</code> so a Button can be
        the control. <code>DialogContent</code> holds <code>DialogHeader</code>,{" "}
        <code>DialogTitle</code>, <code>DialogDescription</code> and <code>DialogFooter</code>.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>Dialog</code>: <code>open</code>, <code>defaultOpen</code>, <code>onOpenChange</code>, <code>modal</code>.</li>
        <li><code>DialogContent</code>: <code>size="sm" | "lg" | "xl"</code>, <code>position="center" | "top"</code>, <code>container</code>, <code>showCloseButton</code>.</li>
        <li><code>DialogTrigger</code> / <code>DialogClose</code>: <code>render</code>, <code>asChild</code>.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The backdrop, Escape and outside press close the dialog; a controlled caller can react
        through <code>onOpenChange</code>. The exit spring is held until it finishes instead of
        being cut by unmount. Pass <code>container</code> with <code>modal={false}</code> to scope a
        dialog to a bounded region, as the preview above does. <code>xl</code> is the canvas for a
        composed layout with a sidebar beside a panel.
      </p>

      <h2>Accessibility</h2>
      <p>
        Give every dialog a <code>DialogTitle</code>; add <code>DialogDescription</code> when the
        purpose needs a sentence. Focus moves into the panel on open and returns to the trigger on
        close. Keep one primary action in the footer; a destructive action needs a clear, specific
        label and a route back. Do not nest a second modal without an explicit reason.
      </p>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use for confirmations and short tasks that genuinely need isolation.</li>
        <li>Use <a href="/docs/components/banner">Banner</a> for advisories that must be read without interaction.</li>
        <li>Avoid using a dialog for validation; put errors in <a href="/docs/components/field">FieldError</a> beside the control.</li>
      </ul>

      <h2>Responsive</h2>
      <p>
        <code>sm</code> is 400px, <code>lg</code> 540px and <code>xl</code> 880px, each one step
        narrower inside a compact region. For a bounded preview, pair <code>container</code> with a
        relatively positioned, overflow-hidden wrapper.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/foundations/states">States &amp; Feedback</a> defines when a condition should
        interrupt, and <a href="/docs/foundations/motion">Motion &amp; Transitions</a> explains the
        open and close timing.
      </p>
    </DocsArticle>
  );
}
