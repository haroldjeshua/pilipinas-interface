import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { CommandMenuDemo } from "./demo";

export const metadata: Metadata = { title: "Command Menu" };

export default function CommandMenuPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Command Menu"
      lede="A search field over a list of actions. The input keeps focus while arrows move the highlight; Enter runs the row under it."
    >
      <div className="not-typeset my-5">
        <CommandMenuDemo />
      </div>
      <p className="text-[12px] text-neutral-500">
        The demo disables the keyboard shortcut so it does not compete with the site&apos;s global
        palette. In an app, mount one <code>CommandMenuDialog</code> at the root and bind{" "}
        <code>mod+k</code> there.
      </p>

      <h2>Availability</h2>
      <p>
        This component powers the site&apos;s global palette and stays site-only on purpose. It is
        an app-level composition of <a href="/docs/components/dialog">Dialog</a>,{" "}
        <a href="/docs/components/tabs">Tabs</a> and{" "}
        <a href="/docs/components/scroll-area">Scroll Area</a>, plus a global keyboard binding and a
        page index. Emitting it as a generic registry item would blur the line between a reusable
        component and an application pattern. Copy its source if you need a palette; the underlying
        primitives install today.
      </p>

      <h2>Composition</h2>
      <p>
        <code>CommandMenuDialog</code> supplies the modal shell. Inside it,{" "}
        <code>CommandMenu</code> owns the query and filtered list;{" "}
        <code>CommandMenuInput</code>, <code>CommandMenuList</code>,{" "}
        <code>CommandMenuEmpty</code> and <code>CommandMenuFooter</code> fill the slots.{" "}
        <code>CommandMenuTabs</code> and <code>CommandMenuShortcut</code> cover grouped views and key
        caps.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>CommandMenu</code>: <code>items</code>, <code>onSelect</code>, <code>filter</code>, <code>query</code> / <code>defaultQuery</code>, <code>suggestions</code>, <code>suggestionsLabel</code>.</li>
        <li><code>CommandMenuItemData</code>: <code>value</code>, <code>label</code>, <code>description</code>, <code>group</code>, <code>keywords</code>, <code>icon</code>, <code>shortcut</code>, <code>onSelect</code>.</li>
        <li><code>CommandMenuDialog</code>: <code>open</code>, <code>defaultOpen</code>, <code>onOpenChange</code>, <code>shortcut</code> (default <code>mod+k</code>), <code>shortcutScope</code>, <code>title</code>, <code>description</code>, <code>modal</code>, <code>container</code>.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The highlight starts on the first visible row, or on suggestions while the query is empty.
        Arrow keys move it and Enter runs it; the input stays focused the whole time and points at
        the row through <code>aria-activedescendant</code>. Keep the <code>items</code> array stable:
        changing it resets the highlight. An empty query with no matches renders{" "}
        <code>CommandMenuEmpty</code>.
      </p>

      <h2>Accessibility</h2>
      <p>
        The dialog owns focus while open and returns it on close. The list has no focus ring because
        focus never leaves the input; the hover highlight is the only moving indicator. Give the
        dialog a real <code>title</code> and <code>description</code>. Shortcut caps are display only:
        bind the actual key combination on the control that performs the action.
      </p>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use for navigation and actions across a whole app, not for choosing a value in a form.</li>
        <li>Use <a href="/docs/components/combobox">Combobox</a> when the user must pick a value from data.</li>
        <li>Mount one global palette; multiple instances competing for <code>mod+k</code> fight the user.</li>
      </ul>

      <h2>Responsive</h2>
      <p>
        The dialog inherits the <a href="/docs/components/dialog">Dialog</a> widths and the shared
        size step. Keep row labels short enough to read on a phone; long descriptions can wrap.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/dialog">Dialog</a> is the shell,{" "}
        <a href="/docs/components/combobox">Combobox</a> is the form control alternative, and{" "}
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a> explains why this particular
        popup has no open animation.
      </p>
    </DocsArticle>
  );
}
