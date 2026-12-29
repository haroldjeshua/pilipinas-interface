import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { SkeletonDemo } from "./demo";

export const metadata: Metadata = { title: "Skeleton" };

export default function SkeletonPage() {
  return (
    <ComponentArticle slug="skeleton" title="Skeleton"
      lede="A quiet placeholder that holds the shape of content while it loads. It says where content will appear without inventing information."
    >
      <div className="not-typeset my-5">
        <SkeletonDemo />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Skeleton</code> is a single placeholder block. <code>SkeletonText</code> renders a
        short run of lines, with the last line narrower so it reads as prose. Compose them into the
        shape of the real content rather than wrapping a fully built card in a loading state.
      </p>
      <p>
        A skeleton screen is a composition of these primitives, not a separate component. Use it
        when the layout is known. For unknown-duration work with no predictable layout, use{" "}
        <a href="/docs/components/spinner">Spinner</a>. See the{" "}
        <a href="/patterns/loading">Loading pattern</a> for the choice guide.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>Skeleton</code>: standard span attributes; use <code>className</code> for width, height and radius.</li>
        <li><code>SkeletonText</code>: <code>lines</code> (default 3) and <code>className</code>.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        A skeleton is hidden from assistive technology with <code>aria-hidden</code>. The surface
        uses the shared selected fill and the radius from the shape context. The pulse is removed
        under reduced motion, leaving a static placeholder.
      </p>

      <h2>Accessibility</h2>
      <p>
        Keep the surrounding region understandable while placeholders are present: a heading, a
        status line such as &ldquo;Loading your applications&rdquo;, or an{" "}
        <code>aria-busy</code> container. Never put readable labels inside a skeleton, and never use
        it as permanent decoration.
      </p>

      <h2>Responsive</h2>
      <p>
        Set widths with relative classes so the placeholder follows the container. The default
        text lines use full width with a shorter final line, which holds up on narrow panels.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/foundations/states">States &amp; Feedback</a> defines loading as a state,{" "}
        <a href="/docs/components/spinner">Spinner</a> handles unknown-duration work,{" "}
        <a href="/docs/components/progress">Progress</a> reports measurable work, and{" "}
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a> covers reduced motion.
        See the <a href="/patterns/loading">Loading pattern</a> for the choice guide.
      </p>
    </ComponentArticle>
  );
}
