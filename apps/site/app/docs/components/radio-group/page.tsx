import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { RadioGroupDemo } from "./demo";

export const metadata: Metadata = {
  title: "Radio Group",
};

export default function RadioGroupPage() {
  return (
    <ComponentArticle slug="radio-group" title="Radio Group"
      lede="Single-select choices with long-label rows. The highlight follows the pointer and the keyboard, and all options stay visible without opening a popup."
    >
      <div className="not-typeset my-5 max-w-md">
        <RadioGroupDemo />
      </div>

      <h2>Composition</h2>
      <p>
        Each option is a <code>RadioItem</code> with a required <code>label</code> and{" "}
        <code>index</code>. Use <code>FieldSet</code> and <code>FieldLegend</code> when the group
        needs a visible question.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>value</code> + <code>onValueChange(value: string)</code>; recommended, controlled by string value.</li>
        <li><code>selectedIndex</code>; position-based control, paired with <code>RadioItem index=</code>.</li>
        <li>Per-item <code>selected</code> + <code>onSelect</code>; uncontrolled per-item selection.</li>
        <li><code>size="default" | "compact"</code>; 36px or 28px rows. Omit to follow the surrounding size context.</li>
      </ul>

      <h2>Related</h2>
      <p>
        Shares row sizing with <a href="/docs/components/checkbox">Checkbox</a> and field wiring
        with <a href="/docs/components/field">Text Field</a>. Highlight and focus colors come from{" "}
        <a href="/docs/foundations/colors">Colors</a>.
      </p>
    </ComponentArticle>
  );
}
