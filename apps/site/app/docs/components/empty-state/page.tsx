import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { EmptyStateDemo } from "./demo";

export const metadata: Metadata = { title: "Empty State" };

export default function EmptyStatePage() {
  return (
    <ComponentArticle slug="empty-state" title="Empty State"
      lede="Says why a region has nothing in it, and offers the one action that fills it. It is a state, not a page of decoration."
    >
      <div className="not-typeset my-5">
        <EmptyStateDemo />
      </div>

      <h2>Composition</h2>
      <p>
        <code>EmptyState</code> takes a <code>title</code>, an optional <code>description</code> and one
        <code>action</code>. The icon comes from the shared slot map through an <code>icon</code> role,
        so changing the provider changes every empty state at once.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>title</code>: one short line saying what belongs here.</li>
        <li><code>description</code>: one line on how content gets here.</li>
        <li><code>action</code>: the control that creates the first item, usually a Button.</li>
        <li><code>icon</code>: an icon role such as <code>inbox</code> or <code>search</code>; defaults to <code>inbox</code>.</li>
        <li><code>size="compact"</code>: smaller padding for panels that may be empty briefly.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The box holds its own surface and shape from the shared tokens. It does not announce itself as
        a live region; a list that changes should say what happened in its own status line. Nothing
        here depends on a table or combobox context.
      </p>

      <h2>Accessibility</h2>
      <p>
        The icon is hidden from assistive technology. The title carries the meaning, so write it as a
        sentence rather than a label like &ldquo;Empty&rdquo;. Keep exactly one action; a second choice
        belongs outside the empty state.
      </p>

      <h2>Responsive</h2>
      <p>
        The text is centered and the description stops at 46 characters. On narrow panels the action
        wraps below the copy instead of shrinking.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/foundations/states">States &amp; Feedback</a> defines the vocabulary.{" "}
        <a href="/docs/components/table">Table</a> uses <code>TableEmpty</code> inside rows,{" "}
        <a href="/docs/components/combobox">Combobox</a> uses <code>ComboboxEmpty</code> inside its
        popup, and <a href="/docs/components/button">Button</a> supplies the action.
      </p>
    </ComponentArticle>
  );
}
