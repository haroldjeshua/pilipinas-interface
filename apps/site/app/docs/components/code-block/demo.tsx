"use client";

import { CodeBlock } from "@/components/ui/code-block";

export function CodeBlockDemo() {
  return (
    <div className="not-typeset w-full">
      <CodeBlock
        language="tsx"
        lineNumbers
        code={`import { Button } from "@/components/ui/button";

export function Submit() {
  return <Button variant="primary">Submit application</Button>;
}`}
      />
    </div>
  );
}
