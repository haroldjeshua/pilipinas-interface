import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { CodeBlockDemo } from "./demo";

export const metadata: Metadata = { title: "Code Block" };

export default function CodeBlockPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Code Block"
      lede="Code with a copy affordance and an optional header. Used in these docs for install commands and source examples; it is not a syntax highlighter."
    >
      <div className="not-typeset my-5">
        <CodeBlockDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/code-block" />
      </div>

      <h2>Composition</h2>
      <p>
        <code>CodeBlock</code> takes the plain <code>code</code> string as its source of truth. Pass{" "}
        <code>children</code> only when a highlighter supplies its own markup; the copy button still
        copies the plain string.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>code</code>; required plain text, also what the copy button writes.</li>
        <li><code>language</code>, <code>title</code>; header label. <code>hideHeader</code> floats the copy button over the block instead.</li>
        <li><code>lineNumbers</code>, <code>wrap</code>, <code>maxHeight</code>, <code>size</code>, <code>onCopy</code>.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The copy button reports success in place, then settles back to its idle label. Long lines
        scroll sideways unless <code>wrap</code> is set; a <code>maxHeight</code> makes taller blocks
        scroll inside the body. Line numbers apply to plain code only.
      </p>

      <h2>Accessibility</h2>
      <p>
        The copy control has an accessible name. Keep the language or file label visible when the
        code is not self-evident, and do not rely on color alone to show copy success. This component
        renders preformatted text; it does not announce or describe the code to a screen reader.
      </p>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use for short, copyable snippets where the exact string matters.</li>
        <li>Use plain prose or a Callout-style note for explanations; a code block is not a design device.</li>
        <li>Avoid very long transcripts; cap the height or link to the full source.</li>
      </ul>

      <h2>Responsive</h2>
      <p>
        The block scrolls horizontally on narrow screens. Prefer short lines in examples so a phone
        does not require sideways scrolling to read the snippet.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/tooltip">Tooltip</a> provides the copy hint in other controls,{" "}
        <a href="/docs/components/scroll-area">Scroll Area</a> documents the overflow pattern, and{" "}
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a> covers the short state change.
      </p>
    </DocsArticle>
  );
}
