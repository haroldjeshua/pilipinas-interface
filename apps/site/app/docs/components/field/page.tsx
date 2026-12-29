import type { Metadata } from "next";
import Link from "next/link";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { FieldDemo } from "./field-demo";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Text Field",
};

export default function FieldPage() {
  return (
    <ComponentArticle slug="field" title="Text Field" lede="A field is a label, a control, and the text that helps the person answer. Use it for inputs, textareas, selects, and other form controls.">

      <div className="not-typeset my-6 rounded-lg border border-border p-5">
        <FieldDemo />
      </div>

      <h2 id="composition">Composition</h2>
      <p>
        <code>Field</code> is the wrapper. Put one control inside it: <code>Input</code>,{" "}
        <Link href="/docs/components/textarea"><code>Textarea</code></Link>,{" "}
        <Link href="/docs/components/select"><code>Select</code></Link>, or another compatible control.
        <code> FieldLabel</code> is the visible label. <code>FieldDescription</code> gives context.{" "}
        <code>FieldError</code> explains what to fix.
      </p>

      <h2 id="states">States</h2>
      <p>
        Inputs support default, hover, focus-visible, disabled, read-only, and invalid states. Set{" "}
        <code>aria-invalid</code> on the control and <code>data-invalid</code> on the Field when showing an error.
        Show one error or one helper at a time.
      </p>
      <ComponentSpecimen
        code={`<Field data-invalid>
  <FieldLabel htmlFor="mobile">Mobile number</FieldLabel>
  <Input id="mobile" type="tel" aria-invalid placeholder="09XX XXX XXXX" />
  <FieldError>Enter a valid mobile number.</FieldError>
</Field>`}
      >
        <div className="w-full max-w-sm">
          <Field data-invalid>
            <FieldLabel htmlFor="mobile-demo">Mobile number</FieldLabel>
            <Input id="mobile-demo" type="tel" aria-invalid placeholder="09XX XXX XXXX" defaultValue="0917" />
            <FieldError>Enter a valid mobile number.</FieldError>
          </Field>
        </div>
      </ComponentSpecimen>

      <h2 id="input-types">Input types</h2>
      <p>
        Use the native <code>type</code> attribute: <code>text</code>, <code>email</code>, <code>password</code>,{" "}
        <code>search</code>, <code>number</code>, <code>tel</code>, <code>url</code>, <code>date</code>. Keep the
        label specific. Do not rely on placeholder text as the label.
      </p>

      <h2 id="grouping">Grouping</h2>
      <p>
        Use <code>FieldSet</code> and <code>FieldLegend</code> for related controls. Use <code>FieldGroup</code> to
        stack fields with consistent spacing.
      </p>
      <ComponentSpecimen
        code={`<FieldSet>
  <FieldLegend>Contact information</FieldLegend>
  <FieldGroup>
    <Field>
      <FieldLabel htmlFor="name">Full name</FieldLabel>
      <Input id="name" autoComplete="name" />
    </Field>
    <Field>
      <FieldLabel htmlFor="email">Email address</FieldLabel>
      <Input id="email" type="email" autoComplete="email" />
    </Field>
  </FieldGroup>
</FieldSet>`}
      >
        <div className="w-full max-w-sm">
          <FieldSet>
            <FieldLegend>Contact information</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name-demo">Full name</FieldLabel>
                <Input id="name-demo" autoComplete="name" placeholder="Maria Santos" />
              </Field>
              <Field>
                <FieldLabel htmlFor="email-demo">Email address</FieldLabel>
                <Input id="email-demo" type="email" autoComplete="email" placeholder="maria@example.com" />
                <FieldDescription>We&apos;ll use this for account updates.</FieldDescription>
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>
      </ComponentSpecimen>

      <h2 id="accessibility">Accessibility</h2>
      <ul>
        <li><code>FieldLabel</code> is a real <code>&lt;label&gt;</code> tied to its control by <code>htmlFor</code>.</li>
        <li><code>FieldDescription</code> and <code>FieldError</code> are linked through <code>aria-describedby</code>.</li>
        <li><code>FieldError</code> announces with <code>role="alert"</code>.</li>
        <li>Invalid states use <code>aria-invalid</code> and visible text, not color alone.</li>
        <li>Native input behavior stays intact: autofill, form submission, password managers, browser type behavior.</li>
      </ul>

      <h2 id="related">Related</h2>
      <p>
        <Link href="/docs/components/input-group">Input Group</Link> adds icons, prefixes, and attached actions.{" "}
        <Link href="/docs/components/textarea">Textarea</Link> handles multiline text.{" "}
        <Link href="/docs/components/select">Select</Link> and{" "}
        <Link href="/docs/components/radio-group">Radio Group</Link> cover choice inputs.
      </p>
    </ComponentArticle>
  );
}
