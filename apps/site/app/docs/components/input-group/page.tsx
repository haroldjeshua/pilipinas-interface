import type { Metadata } from "next";
import Link from "next/link";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { InputGroupDemo } from "./demo";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "@/components/ui/input-group";
import { Field, FieldLabel } from "@/components/ui/field";

export const metadata: Metadata = { title: "Input Group" };

export default function InputGroupPage() {
  return (
    <ComponentArticle
      slug="input-group"
      title="Input Group"
      previewLabel="Composed"
      lede="Extend an input with icons, prefix or suffix text, or an attached action. The control stays a real input."
    >
      <InputGroupDemo />

      <h2 id="when-to-use">When to use</h2>
      <p>
        Use Input Group when the extra element gives the value meaning or a direct action: a search icon, a currency prefix,
        a domain suffix, or a submit button. Do not use it for decoration or to replace a label.
      </p>

      <h2 id="composition">Composition</h2>
      <p>
        <code>InputGroup</code> owns the border and focus treatment. <code>InputGroupInput</code> or{" "}
        <code>InputGroupTextarea</code> is the control. <code>InputGroupAddon</code> holds icons,{" "}
        <code>InputGroupText</code>, or <code>InputGroupButton</code>.
      </p>

      <h2 id="attached-button">Attached button</h2>
      <ComponentSpecimen
        code={`<Field>
  <FieldLabel htmlFor="search-action">Search</FieldLabel>
  <InputGroup>
    <InputGroupInput id="search-action" placeholder="Find a record" />
    <InputGroupAddon align="inline-end">
      <InputGroupButton variant="secondary" size="sm">Search</InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</Field>`}
      >
        <div className="w-full max-w-sm">
          <Field>
            <FieldLabel htmlFor="search-action">Search</FieldLabel>
            <InputGroup>
              <InputGroupInput id="search-action" placeholder="Find a record" />
              <InputGroupAddon align="inline-end">
                <InputGroupButton variant="secondary" size="sm">Search</InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </div>
      </ComponentSpecimen>

      <h2 id="behavior">Behavior and accessibility</h2>
      <p>
        Place addons after the control in DOM order when possible; <code>align</code> controls visual position.
        Interactive addons must be real buttons or links with accessible names. Keep the visible label in{" "}
        <code>FieldLabel</code>, not inside the addon.
      </p>
      <p>
        The group shows one focus ring when the control is focused. Disabled and invalid states follow the same contract as{" "}
        <Link href="/docs/components/field">Text Field</Link>.
      </p>

      <h2 id="related">Related</h2>
      <p>
        <Link href="/docs/components/field">Text Field</Link> covers labels, descriptions, and validation.{" "}
        <Link href="/docs/components/button">Button</Link> provides attached actions.{" "}
        <Link href="/docs/components/spinner">Spinner</Link> can indicate loading in an addon.
      </p>
    </ComponentArticle>
  );
}
