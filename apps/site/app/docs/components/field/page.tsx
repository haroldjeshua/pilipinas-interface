import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { FieldDemo } from "./field-demo";

export const metadata: Metadata = {
  title: "Text Field",
};

export default function FieldPage() {
  return (
    <ComponentArticle slug="field" title="Text Field" lede="A field is a label, a control and whatever the control needs to say. Labels sit flush with the control's edge; helper text and errors never share a line.">

      <div className="not-typeset my-6 rounded-lg border border-neutral-200 p-5 dark:border-neutral-800">
        <FieldDemo />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Field</code> is the wrapper. Put one of <code>Input</code>, <code>Textarea</code>,{" "}
        <code>Combobox</code> or <code>Select</code> inside it. There is no separate Input
        documentation; the control&apos;s own props are standard input attributes plus{" "}
        <code>size="default" | "compact"</code>.
      </p>

      <h2>Contract</h2>
      <ul>
        <li><code>FieldLabel</code> is a real <code>&lt;label&gt;</code> tied to its control by <code>htmlFor</code>.</li>
        <li><code>FieldDescription</code> and <code>FieldError</code> link through <code>aria-describedby</code>, so a screen reader reads them on focus.</li>
        <li>Errors announce via <code>role="alert"</code>. Exactly one helper or one error renders at a time.</li>
        <li><code>&lt;Field data-invalid&gt;</code> tints its label like the control&apos;s own <code>aria-invalid</code>.</li>
        <li><code>FieldSet</code> + <code>FieldLegend</code> group related controls. Other slots are <code>FieldContent</code>, <code>FieldTitle</code>, <code>FieldSeparator</code> and <code>FieldGroup</code>.</li>
        <li><code>FieldError</code> also accepts an <code>errors</code> array of objects with an optional <code>message</code>.</li>
      </ul>

      <h2>Related</h2>
      <p>
        Labels and helper text use the <a href="/docs/foundations/typography">Typography</a> caption role;
        invalid states use the semantic ink in <a href="/docs/foundations/colors">Colors</a>.
      </p>
    </ComponentArticle>
  );
}
