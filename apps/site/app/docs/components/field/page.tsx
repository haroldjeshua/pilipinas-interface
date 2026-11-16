import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { FieldDemo } from "./field-demo";

export const metadata: Metadata = {
  title: "Text Field",
};

export default function FieldPage() {
  return (
    <DocsArticle kicker="Components" title="Text Field" lede="A field is a label, a control, and whatever the control needs to say. Labels sit flush with the control's edge; helper text and errors never share the same line.">

      <div className="not-prose my-6 rounded-lg border border-neutral-200 p-5 dark:border-neutral-800">
        <FieldDemo />
      </div>

      <h2>Install</h2>
      <div className="not-prose my-4 flex flex-col gap-2">
        <InstallCommand command="npx shadcn@latest add https://www.fluidfunctionalism.com/r/field.json" />
        <InstallCommand command="npx shadcn@latest add https://www.fluidfunctionalism.com/r/input.json" />
      </div>

      <h2>Contract</h2>
      <ul>
        <li><code>FieldLabel</code> is a real <code>&lt;label&gt;</code> tied to its control by <code>htmlFor</code>.</li>
        <li><code>FieldDescription</code> and <code>FieldError</code> are linked through <code>aria-describedby</code>, so a screen reader reads them on focus.</li>
        <li>Errors announce via <code>role="alert"</code>. Exactly one helper or one error renders at a time.</li>
        <li><code>&lt;Field data-invalid&gt;</code> tints its label like the control&apos;s own <code>aria-invalid</code>.</li>
        <li><code>FieldSet</code> + <code>FieldLegend</code> group related controls; nested fields are not described by their parent group.</li>
      </ul>
    </DocsArticle>
  );
}
