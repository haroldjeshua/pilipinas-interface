import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { RadioGroupDemo } from "./demo";

export const metadata: Metadata = {
  title: "Radio Group",
};

export default function RadioGroupPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Radio Group"
      lede="Single-select choices with long-label rows: spring row highlight with fluid hover, keyboard-first, three selection APIs (value, index, per-item selected)."
    >
      <div className="not-prose my-5 max-w-md">
        <RadioGroupDemo />
      </div>

      <h2>Install</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/radio-group" />
      </div>

      <h2>Props</h2>
      <ul>
        <li><code>value</code> + <code>onValueChange(value: string)</code> — recommended, controlled by string value.</li>
        <li><code>selectedIndex</code> — driven by position. Pairs with <code>RadioItem index=</code>.</li>
        <li>Per-item <code>selected</code> + <code>onSelect</code> — uncontrolled per-item selection.</li>
        <li><code>size</code> — <code>default</code> (36px) or <code>compact</code> (28px).</li>
      </ul>

      <h2>Why this is here</h2>
      <p>
        Pre-notification and delivery-channel choices across Philippine e-services — SMS vs
        email vs in-person — are mutually exclusive and rarely short. RadioGroup keeps the whole
        option set visible with thumb- and keyboard-friendly rows, so an officer can read all
        three without decoding a select popup.
      </p>
    </DocsArticle>
  );
}
