import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { SkeletonDemo } from "./demo";

export const metadata: Metadata = { title: "Skeleton" };

export default function SkeletonPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Skeleton"
      lede="A quiet placeholder that holds the shape of content while it loads. It says where content will appear without inventing information."
    >
      <div className="not-typeset my-5">
        <SkeletonDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/skeleton" />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Skeleton</code> is a single placeholder block. <code>SkeletonText</code> renders a
        short run of lines, with the last line narrower so it reads as prose. Compose them into the
        shape of the real content rather than wrapping a fully built card in a loading state.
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

      <h2>Use and avoid</h2>
      <ul>
        <li>Use when the layout is known and the wait is long enough to show a shape.</li>
        <li>Use <a href="/docs/components/progress">Progress</a> when the amount completed is measurable.</li>
        <li>Avoid for fast responses; a placeholder that flashes is more distracting than a wait.</li>
        <li>Avoid inventing fake data in skeleton form that could be mistaken for real content.</li>
      </ul>

      <h2>Responsive</h2>
      <p>
        Set widths with relative classes so the placeholder follows the container. The default
        text lines use full width with a shorter final line, which holds up on narrow panels.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/foundations/states">States &amp; Feedback</a> defines loading as a state,{" "}
        <a href="/docs/components/progress">Progress</a> reports measurable work, and{" "}
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a> covers reduced motion.
      </p>
    </DocsArticle>
  );
}
