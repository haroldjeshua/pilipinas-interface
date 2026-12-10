import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { OnThisPageDemo } from "./demo";

export const metadata: Metadata = { title: "On this page" };

export default function OnThisPagePage() {
  return (
    <ComponentArticle slug="on-this-page" title="On this page"
      lede="A right-rail contents list for long-form pages. It names the sections on the current page and keeps the reader's place as they scroll."
    >
      <div className="not-typeset my-5">
        <OnThisPageDemo />
      </div>

      <h2>Composition</h2>
      <p>
        Put <code>OnThisPage</code> in a sticky aside beside the reading column. Mark the content
        wrapper with <code>data-toc-scope</code>; the rail scans its <code>h2</code> and{" "}
        <code>h3</code> headings and assigns each one a stable id. Mark example headings with{" "}
        <code>data-toc-ignore</code> so a specimen does not become page navigation.
      </p>

      <h2>Props</h2>
      <ul>
        <li>
          <code>items</code>: an optional array of <code>{"{ id, text, level }"}</code>. Pass it when
          the sections are known on the server; the rail renders from it without scanning.
        </li>
        <li>
          <code>scope</code>: a selector for the headings container, defaulting to{" "}
          <code>&quot;[data-toc-scope]&quot;</code>. Pass a more specific selector when a page has
          more than one candidate scope.
        </li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        With explicit items the list renders immediately and the client only tracks scroll. Without
        items it is filled on mount from the scope, so the server renders nothing. A capture-phase
        scroll listener tracks the active section for both window and nested scrolling. With no
        headings or items the component renders nothing.
      </p>

      <h2>Accessibility</h2>
      <p>
        The rail is a <code>nav</code> named &ldquo;On this page&rdquo;; each entry is a real
        in-page link, so it works with the keyboard and with a screen reader&apos;s link list. The
        current section carries <code>aria-current=&quot;location&quot;</code>. Clicking a link
        scrolls to the heading with <code>scrollIntoView</code> and updates the URL fragment; under
        reduced motion the scroll is instant.
      </p>

      <h2>Responsive</h2>
      <p>
        The component fills its container and has no width of its own. The consumer hides the rail
        on narrow shells, as the docs and System shells do with a breakpoint-hidden aside.
      </p>

      <h2>Related</h2>
      <p>
        The <a href="/docs/components">docs article shell</a> mounts the rail in a sticky aside,
        and <a href="/systems">System dossiers</a> pass explicit items. Smooth scrolling follows{" "}
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a>.
      </p>
    </ComponentArticle>
  );
}
