import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { SheetDemo } from "./demo";

export const metadata: Metadata = { title: "Sheet" };

export default function SheetPage() {
  return (
    <ComponentArticle slug="sheet" title="Sheet"
      lede="An edge-anchored panel for contextual detail. Dialog asks for a decision in the center; Sheet brings related work in from a side."
    >
      <div className="not-typeset my-5">
        <SheetDemo />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Sheet</code> wraps the Base UI Drawer primitive, which extends Dialog with swipe
        gestures, snap points and non-modal behavior. Set <code>side</code> on the root so focus,
        swipe direction and positioning agree. <code>SheetContent</code> renders the panel and the
        optional backdrop. The header, title, description, footer and close parts follow the Dialog
        composition.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>Sheet</code>: <code>side</code>, <code>open</code>, <code>defaultOpen</code>, <code>onOpenChange</code>, <code>modal</code>, <code>dismissible</code>.</li>
        <li><code>snapPoints</code>, <code>snapPoint</code>, <code>onSnapPointChange</code>: bottom-side snap positions passed to Drawer.</li>
        <li><code>SheetContent</code>: <code>size</code>, <code>presentation="edge" | "inset"</code>, <code>backdrop</code>, <code>container</code>, <code>showCloseButton</code>.</li>
        <li><code>size="sm" | "md" | "lg"</code> or a custom length; presets map to a width or height depending on the side.</li>
        <li><code>backdrop="scrim" | "blur" | "transparent" | "none"</code>; the shared overlay vocabulary, rendered by Sheet.</li>
        <li><code>side="bottom" | "top" | "left" | "right"</code>; sets the swipe direction to match.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The panel enters from its side and its transform follows the drag through Base UI&apos;s swipe
        variables. A transparent or absent backdrop keeps the page visible; with <code>none</code>,
        dismissal relies on the close button and Escape. <code>dismissible={false}</code> disables
        pointer dismissal. Bottom sheets can accept snap points; other sides do not use them.
      </p>

      <h2>Accessibility</h2>
      <p>
        Focus moves into the panel and returns to the trigger on close. Give every sheet a{" "}
        <code>SheetTitle</code> and add <code>SheetDescription</code> when the purpose needs a
        sentence. Icon-only close buttons are named. Reduced motion removes the slide and keeps the
        backdrop fade. Do not nest a second modal without an explicit reason.
      </p>

      <h2>Responsive</h2>
      <p>
        Presets are bounded by the viewport. On narrow screens a left or right sheet should use a
        smaller preset, or a bottom sheet instead. An inset sheet stays inside its container and
        never exceeds its width or height.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/dialog">Dialog</a> is the centered decision surface.{" "}
        <a href="/docs/components/alert-dialog">Alert Dialog</a> is for consequential confirmations.{" "}
        <a href="/patterns/dialogs-modals-sheets">Dialogs, Modals &amp; Sheets</a> explains when to
        choose each surface.
      </p>
    </ComponentArticle>
  );
}
