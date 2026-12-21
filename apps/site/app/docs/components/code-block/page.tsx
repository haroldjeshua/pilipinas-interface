import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { ApiReference, type ApiPart } from "@/components/api-reference";
import {
  CodeBlockDemo,
  CodeBlockTitleDemo,
  CodeBlockNoHeaderDemo,
  CodeBlockFlushTopDemo,
  CodeBlockLineNumbersDemo,
  CodeBlockWrapDemo,
  CodeBlockScrollDemo,
  CodeBlockCompactDemo,
  CodeBlockSharpDemo,
  CodeBlockRoundedDemo,
  CodeBlockPillDemo,
  CodeBlockCustomChildrenDemo,
} from "./demo";

export const metadata: Metadata = { title: "Code Block" };

const CODE_BLOCK_API: ApiPart[] = [
  {
    name: "CodeBlock",
    description: "Code or command output with a copy affordance. Highlighting is delegated, not owned.",
    props: [
      { prop: "code", type: "string", description: "The plain source. Rendered when there are no children, and always what the copy button copies.", required: true },
      { prop: "language", type: "string", description: "Header label and the highlighter's language (`tsx`, `bash`)." },
      { prop: "title", type: "ReactNode", description: "Header text in place of the language: a file name, a command." },
      { prop: "children", type: "ReactNode", description: "Highlighted markup to render in place of the plain code." },
      { prop: "lineNumbers", type: "boolean", default: "false", description: "Numbers the lines. Plain code only." },
      { prop: "wrap", type: "boolean", default: "false", description: "Folds long lines instead of scrolling sideways." },
      { prop: "maxHeight", type: "number", description: "Caps the body height in px; taller code scrolls in the ScrollArea." },
      { prop: "hideHeader", type: "boolean", default: "false", description: "Drops the header; the copy button floats top-right." },
      { prop: "flushTop", type: "boolean", default: "false", description: "Squares the top corners for a block attached under a shell's edge." },
      { prop: "onCopy", type: "() => void", description: "Called after a successful copy." },
      { prop: "size", type: '"default" | "compact"', default: "SizeProvider", description: "Steps header, padding and type down one rung." },
    ],
  },
];

export default function CodeBlockPage() {
  return (
    <ComponentArticle
      slug="code-block"
      title="Code Block"
      previewLabel="With header"
      lede="Code with a copy affordance and an optional header. The block these docs use for install commands and source examples — highlighting is delegated, not owned."
    >
      <CodeBlockDemo />

      <h2 id="title">Title</h2>
      <ComponentSpecimen
        title="title"
        code={`<CodeBlock
  language="tsx"
  title="components/ui/submit-button.tsx"
  code={source}
/>`}
      >
        <CodeBlockTitleDemo />
      </ComponentSpecimen>
      <p>
        <code>title</code> replaces the language label with a file name or command. Use it when the
        path says more than the language does; the copy button still copies the plain{" "}
        <code>code</code> string.
      </p>

      <h2 id="no-header">No header</h2>
      <ComponentSpecimen
        title="hideHeader"
        code={`<CodeBlock
  hideHeader
  code="npx shadcn@latest add @pilipinas/button"
/>`}
      >
        <CodeBlockNoHeaderDemo />
      </ComponentSpecimen>
      <p>
        <code>hideHeader</code> drops the header row and floats the copy button over the top-right
        corner. This is the treatment inside specimen shells and sidebars, where a header inside a
        header would nest twice.
      </p>
      <ComponentSpecimen
        title="flushTop · attached"
        code={`<div className="overflow-hidden rounded-xl border">
  <header>Specimen shell</header>
  <CodeBlock hideHeader flushTop code={command} />
</div>`}
      >
        <CodeBlockFlushTopDemo />
      </ComponentSpecimen>
      <p>
        Attached flush under a shell&apos;s edge, <code>flushTop</code> squares the top corners so
        only the bottom curve remains — concentric with the shell at zero inset.
      </p>

      <h2 id="line-numbers">Line numbers</h2>
      <ComponentSpecimen
        title="lineNumbers"
        code={`<CodeBlock language="tsx" lineNumbers code={source} />`}
      >
        <CodeBlockLineNumbersDemo />
      </ComponentSpecimen>
      <p>
        Numbers align to the tallest line count and stay out of the copied text. Plain code only —
        custom children own their lines.
      </p>

      <h2 id="wrap">Wrap</h2>
      <ComponentSpecimen
        title="wrap"
        code={`<CodeBlock wrap code={longLine} />`}
      >
        <CodeBlockWrapDemo />
      </ComponentSpecimen>
      <p>
        Long lines scroll sideways by default. <code>wrap</code> folds them instead — for prose-like
        output such as commands with long URLs, where sideways scrolling hides the end of the line.
      </p>

      <h2 id="scroll">Scroll</h2>
      <ComponentSpecimen
        title="maxHeight · 120"
        code={`<CodeBlock language="tsx" maxHeight={120} code={source} />`}
      >
        <CodeBlockScrollDemo />
      </ComponentSpecimen>
      <p>
        <code>maxHeight</code> caps the body in pixels; past it the block scrolls inside the
        library ScrollArea, keyboard-focusable, with the fade on the edge that has more. Without a
        cap the page scrolls and the block grows.
      </p>

      <h2 id="sizes">Sizes</h2>
      <ComponentSpecimen
        title="compact"
        code={`<CodeBlock size="compact" language="bash" code={command} />`}
      >
        <CodeBlockCompactDemo />
      </ComponentSpecimen>
      <p>
        Default follows the size ladder; <code>size="compact"</code> steps the header, padding and
        type down one rung for sidebars and dense panels. Omitting <code>size</code> inherits the
        surrounding context.
      </p>

      <h2 id="shapes">Shapes</h2>
      <ComponentSpecimen
        title="sharp"
        code={`<ShapeProvider defaultShape="sharp">
  <CodeBlock language="tsx" code={source} />
</ShapeProvider>`}
      >
        <CodeBlockSharpDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="rounded"
        code={`<ShapeProvider defaultShape="rounded">
  <CodeBlock language="tsx" code={source} />
</ShapeProvider>`}
      >
        <CodeBlockRoundedDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="pill"
        code={`<ShapeProvider defaultShape="pill">
  <CodeBlock language="tsx" code={source} />
</ShapeProvider>`}
      >
        <CodeBlockPillDemo />
      </ComponentSpecimen>
      <p>
        Corners take the <strong>container</strong> role — one step outside item radii — so a block
        nested flush inside a rounded shell shares the shell&apos;s curve exactly instead of
        bulging along the diagonal (<code>R = r + d</code> at zero inset; see{" "}
        <a href="/docs/foundations/radius">Radius</a>). Shells that attach to the top edge set{" "}
        <code>flushTop</code> to square that edge off.
      </p>

      <h2 id="custom-children">Custom children</h2>
      <ComponentSpecimen
        title="children"
        code={`<CodeBlock language="tsx" code={plainSource}>
  <pre><code>{highlightedMarkup}</code></pre>
</CodeBlock>`}
      >
        <CodeBlockCustomChildrenDemo />
      </ComponentSpecimen>
      <p>
        Pass your own highlighted markup as <code>children</code> to override rendering. The copy
        button always copies the plain <code>code</code> string, never the markup.
      </p>

      <ApiReference parts={CODE_BLOCK_API} />

      <h2 id="accessibility">Accessibility</h2>
      <p>
        The copy control is a named button (<em>Copy code</em>) and announces its result from a
        live region beside it — success is never color alone. The scroll viewport takes keyboard
        focus. Keep the language or file label visible when the code is not self-evident. The block
        is selectable preformatted text; it does not announce or describe the code itself.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/tooltip">Tooltip</a> provides the copy hint in other controls,{" "}
        <a href="/docs/components/scroll-area">Scroll Area</a> documents the overflow pattern,
        corner nesting lives on <a href="/docs/foundations/radius">Radius</a>, and{" "}
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a> covers the short state change.
      </p>
    </ComponentArticle>
  );
}
