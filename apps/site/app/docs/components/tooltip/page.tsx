import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { TooltipDemo } from "./demo";

export const metadata: Metadata = { title: "Tooltip" };

export default function TooltipPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Tooltip"
      lede="A short hint on hover or focus. It explains an icon or adds a shortcut; it never carries the only description of a control."
    >
      <div className="not-typeset my-5">
        <TooltipDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/tooltip" />
      </div>

      <h2>Composition</h2>
      <p>
        Wrap an app region in <code>TooltipProvider</code> for shared timing, and a toolbar in{" "}
        <code>TooltipGroup</code> so adjacent hints open instantly after the first. Each{" "}
        <code>Tooltip</code> takes one child element and a <code>content</code> node.{" "}
        <code>TooltipShortcut</code> draws the key cap; <code>TooltipPortalContainer</code> scopes a
        bubble to a bounded surface.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>Tooltip</code>: <code>content</code>, <code>shortcut</code>, <code>side</code>, <code>sideOffset</code>, <code>delayDuration</code>, <code>forceOpen</code>, <code>followCursor</code>, <code>hoverable</code>, <code>onOpenChange</code>.</li>
        <li><code>TooltipProvider</code> / <code>TooltipGroup</code>: <code>delayDuration</code> (default 200ms) and <code>skipDelayDuration</code> (default 300ms).</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The first tooltip waits for the hover delay; neighbours in a group skip it, so a toolbar
        feels immediate once one is open. The bubble opens on focus as well as hover.{" "}
        <code>forceOpen</code> is for composed cases such as a breadcrumb whose label is clipped;
        leave it undefined for normal use. A bubble stays open while the pointer is over it unless{" "}
        <code>hoverable</code> is false.
      </p>

      <h2>Accessibility</h2>
      <p>
        A tooltip is supplementary. Icon-only controls still need <code>aria-label</code>, and
        visible text must not depend on the bubble. Keep content short and non-interactive; use a
        popover or dialog when the user must click something inside. The shortcut cap is visual only,
        so the real key handling belongs to the control.
      </p>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use to name an icon-only action or to show a keyboard shortcut.</li>
        <li>Avoid repeating the visible label, and avoid long explanations or validation text.</li>
        <li>Avoid on content whose meaning is already obvious; the delay becomes friction.</li>
      </ul>

      <h2>Responsive</h2>
      <p>
        The bubble flips between <code>top</code>, <code>right</code>, <code>bottom</code> and{" "}
        <code>left</code> according to available space. On touch layouts, keep the control&apos;s
        label visible: hover hints are not the primary channel there.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/button">Button</a> is the usual trigger,{" "}
        <a href="/docs/components/breadcrumb">Breadcrumb</a> uses tooltips for clipped labels, and{" "}
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a> explains the short delay and
        restrained entrance.
      </p>
    </DocsArticle>
  );
}
