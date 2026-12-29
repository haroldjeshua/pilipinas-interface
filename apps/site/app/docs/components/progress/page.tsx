import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { ProgressDemo } from "./demo";

export const metadata: Metadata = { title: "Progress" };

export default function ProgressPage() {
  return (
    <ComponentArticle slug="progress" title="Progress"
      lede="Shows how much of a task is done, or that work is underway with no known duration. It reports state truthfully instead of faking completion."
    >
      <div className="not-typeset my-5">
        <ProgressDemo />
      </div>

      <h2>Props</h2>
      <ul>
        <li><code>label</code>; required accessible name for the bar.</li>
        <li><code>value</code>; current amount. Omit it for an indeterminate task.</li>
        <li><code>max</code>; upper bound, default 100.</li>
        <li><code>showValue</code>; prints the numeric amount beside the label in determinate mode.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        Determinate progress exposes <code>aria-valuemin</code>, <code>aria-valuemax</code> and{" "}
        <code>aria-valuenow</code>. Indeterminate progress marks the element{" "}
        <code>aria-busy</code> and pulses a bar at 40% width. The fill uses the shared accent token,
        so it follows the appearance and accent preferences without a component change. The width
        transition is removed under reduced motion.
      </p>
      <p>
        Use Progress when completion is measurable or the wait is long enough to need a sense of
        scale. For unknown-duration work, use <a href="/docs/components/spinner">Spinner</a>. For
        unknown content layout, use <a href="/docs/components/skeleton">Skeleton</a>.
      </p>

      <h2>Accessibility</h2>
      <p>
        The bar has the <code>progressbar</code> role and a required name. Pair it with a sentence
        that says what is being processed and what the person can do meanwhile. Do not make the
        percentage the only description, and do not announce every increment to a live region.
      </p>

      <h2>Responsive</h2>
      <p>
        The bar fills its container. Keep the label above it so narrow panels do not squeeze the
        value into an unreadable column.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/foundations/states">States &amp; Feedback</a> defines the loading vocabulary,{" "}
        <a href="/docs/components/spinner">Spinner</a> handles unknown-duration work,{" "}
        <a href="/docs/components/skeleton">Skeleton</a> holds unknown layout, and{" "}
        <a href="/docs/components/button">Button</a> owns in-flight actions. See the{" "}
        <a href="/patterns/loading">Loading pattern</a> for the choice guide.
      </p>
    </ComponentArticle>
  );
}
