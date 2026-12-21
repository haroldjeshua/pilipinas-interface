"use client";

import { CodeBlock } from "@/components/ui/code-block";
import { ShapeProvider } from "@/lib/shape-context";

const TSX = `import { Button } from "@/components/ui/button";

export function Submit() {
  return <Button variant="primary">Submit application</Button>;
}`;

function Frame({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-xl">{children}</div>;
}

/** Opening canvas: language header, the default treatment. */
export function CodeBlockDemo() {
  return (
    <Frame>
      <CodeBlock language="tsx" code={TSX} />
    </Frame>
  );
}

export function CodeBlockTitleDemo() {
  return (
    <Frame>
      <CodeBlock
        language="tsx"
        title="components/ui/submit-button.tsx"
        code={TSX}
      />
    </Frame>
  );
}

export function CodeBlockNoHeaderDemo() {
  return (
    <Frame>
      <CodeBlock
        hideHeader
        code={`npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json
npx shadcn@latest add @pilipinas/button`}
      />
    </Frame>
  );
}

/** Attached under a shell header edge: bottom corners keep the container
 *  curve, the attached top edge stays square. */
export function CodeBlockFlushTopDemo() {
  return (
    <Frame>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-2">
          <span className="text-caption text-muted-foreground">Specimen shell</span>
        </div>
        <CodeBlock
          hideHeader
          flushTop
          code={`npx shadcn@latest add @pilipinas/button`}
        />
      </div>
    </Frame>
  );
}

export function CodeBlockLineNumbersDemo() {
  return (
    <Frame>
      <CodeBlock language="tsx" lineNumbers code={TSX} />
    </Frame>
  );
}

export function CodeBlockWrapDemo() {
  return (
    <Frame>
      <CodeBlock
        wrap
        code="A long command that would otherwise scroll sideways: npx shadcn@latest add @pilipinas/location-selector and read the source it leaves in components/ui before you change a line."
      />
    </Frame>
  );
}

export function CodeBlockScrollDemo() {
  return (
    <Frame>
      <CodeBlock
        language="tsx"
        maxHeight={120}
        code={[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `const step${n} = validate(step${n - 1});`).join("\n").replace("step0", '"start"')}
      />
    </Frame>
  );
}

export function CodeBlockCompactDemo() {
  return (
    <Frame>
      <CodeBlock size="compact" language="bash" code="npx shadcn@latest add @pilipinas/button" />
    </Frame>
  );
}

function ShapeRow({ shape, label }: { shape: "sharp" | "rounded" | "pill"; label: string }) {
  return (
    <Frame>
      <ShapeProvider defaultShape={shape}>
        <CodeBlock language="tsx" title={label} code={TSX} />
      </ShapeProvider>
    </Frame>
  );
}

export function CodeBlockSharpDemo() {
  return <ShapeRow shape="sharp" label="sharp" />;
}

export function CodeBlockRoundedDemo() {
  return <ShapeRow shape="rounded" label="rounded" />;
}

export function CodeBlockPillDemo() {
  return <ShapeRow shape="pill" label="pill" />;
}

export function CodeBlockCustomChildrenDemo() {
  return (
    <Frame>
      <CodeBlock language="tsx" code={TSX}>
        <pre>
          <code>{`// your highlighter's markup\nconst copy = "${TSX.split("\n")[0]}";`}</code>
        </pre>
      </CodeBlock>
    </Frame>
  );
}
