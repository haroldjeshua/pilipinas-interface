import type { Metadata } from "next";
import { InstallCommand } from "@/components/copy-button";
import { FieldDemo } from "./field-demo";

export const metadata: Metadata = {
  title: "Text Field",
};

export default function FieldPage() {
  return (
    <article className="typeset max-w-2xl">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">Components</p>
      <h1>Text Field</h1>
      <p>
        A field is a label, a control, and whatever the control needs to say. Labels sit flush with
        the control&apos;s edge; helper text and errors never share the same line.
      </p>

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
    </article>
  );
}
