import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { DialogDemo } from "./demo";

export const metadata: Metadata = { title: "Dialog" };

export default function DialogPage() {
  return (
    <ComponentArticle slug="dialog" title="Dialog"
      lede="A focused interruption for a decision that needs the whole page to stop. Open, close and focus return are owned by the primitive."
    >
      <div className="not-typeset my-5">
        <DialogDemo />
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
        <li><code>DialogContent</code>: <code>size="sm" | "lg" | "xl"</code>, <code>presentation="default" | "fullscreen"</code>, <code>position="center" | "top"</code>, <code>container</code>, <code>showCloseButton</code>.</li>
        <li><code>backdrop="scrim" | "blur" | "transparent" | "none"</code>: the treatment behind the panel.</li>
        <li><code>DialogTrigger</code> / <code>DialogClose</code>: <code>render</code>, <code>asChild</code>.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The backdrop, Escape and outside press close the dialog; a controlled caller can react
        through <code>onOpenChange</code>. The default <code>scrim</code> keeps the page legible but
        secondary. <code>blur</code> adds a small blur when the background is decorative.{" "}
        <code>transparent</code> keeps the outside-press surface with no visible tint, and{" "}
        <code>none</code> removes it so dismissal relies on the close button and Escape. The exit
        spring is held until it finishes instead of being cut by unmount. The specimen above opens
        over the page, so the treatment can be judged against the real chrome. Pass{" "}
        <code>container</code> with <code>modal={false}</code> only when a dialog must be scoped to a
        bounded region. <code>xl</code> is the canvas for a composed layout with a sidebar beside a
        panel.
      </p>

      <h2>Choosing a treatment</h2>
      <p>
        Confirmation and advisory dialogs use the default scrim. The decision or notice is the only
        thing that matters, so the page behind it should stay visible but secondary. A dialog is not
        the right home for a public notice that must persist.
      </p>
      <p>
        Composed content uses <code>xl</code> with a transparent or absent backdrop when the panel
        itself is the canvas. Blur is optional. It costs paint work and should never be the only sign
        that a layer opened. Sheet uses the same four treatments, rendered by its own backdrop.
      </p>

      <h2>Accessibility</h2>
      <p>
        Give every dialog a <code>DialogTitle</code>; add <code>DialogDescription</code> when the
        purpose needs a sentence. Focus moves into the panel on open and returns to the trigger on
        close. Keep one primary action in the footer; a destructive action needs a clear, specific
        label and a route back. Do not nest a second modal without an explicit reason.
      </p>

      <h2>Responsive</h2>
      <p>
        <code>sm</code> is 400px, <code>lg</code> 540px and <code>xl</code> 880px, each one step
        narrower inside a compact region. For a bounded preview, pair <code>container</code> with a
        relatively positioned, overflow-hidden wrapper.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/alert-dialog">Alert Dialog</a> is for consequential confirmations.{" "}
        <a href="/docs/components/sheet">Sheet</a> is for edge-anchored contextual work.{" "}
        <a href="/patterns/dialogs-modals-sheets">Dialogs, Modals &amp; Sheets</a> explains when to
        choose each surface. <a href="/docs/foundations/states">States &amp; Feedback</a> defines
        when a condition should interrupt.
      </p>
    </ComponentArticle>
  );
}
