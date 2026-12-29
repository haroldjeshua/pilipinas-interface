import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { ApiReference, type ApiPart } from "@/components/api-reference";
import {
  CheckboxBasicDemo,
  CheckboxDemo,
  CheckboxDescriptionDemo,
  CheckboxGroupDemo,
  CheckboxGroupDescriptionDemo,
  CheckboxLabelDemo,
  CheckboxNativeDemo,
} from "./demo";

export const metadata: Metadata = {
  title: "Checkbox",
};

const CHECKBOX_API: ApiPart[] = [
  {
    name: "Checkbox",
    description:
      "A single independent tick. The box draws its check (or dash) on change; text belongs to Field, not to this component.",
    props: [
      {
        prop: "checked",
        type: "boolean",
        description: "Controlled state. Pair with onCheckedChange.",
      },
      {
        prop: "defaultChecked",
        type: "boolean",
        default: "false",
        description: "Uncontrolled initial state.",
      },
      {
        prop: "onCheckedChange",
        type: "(checked: boolean) => void",
        description:
          "Called with the next value. An indeterminate box reports true on activation.",
      },
      {
        prop: "indeterminate",
        type: "boolean",
        default: "false",
        description:
          "Shows a dash and reports mixed to assistive tech. Use for a partial select-all, never as a third user choice.",
      },
      {
        prop: "size",
        type: '"default" | "compact"',
        description:
          "Pins the box to one size-ladder step (16px default, 14px compact). Omit to follow the surrounding size context.",
      },
      {
        prop: "disabled",
        type: "boolean",
        default: "false",
        description: "Removes the box from interaction and dims it to 50%.",
      },
      {
        prop: "aria-invalid",
        type: "boolean",
        description:
          "Marks the field invalid; the border takes the destructive role in every checked state. Pair with FieldError.",
      },
      {
        prop: "id · name · value · required",
        type: "string · boolean",
        description:
          "Standard form attributes, passed through to the primitive's native input for form submission.",
      },
      {
        prop: "className",
        type: "string",
        description: "Layout only (margin, placement). Visual identity belongs to the component.",
      },
    ],
  },
];

export default function CheckboxPage() {
  return (
    <ComponentArticle
      slug="checkbox"
      title="Checkbox"
      previewLabel="Requirements checklist"
      lede="Independent ticks for requirements, consent, and partial select-all. The check draws itself; Field owns the label, description, and error around it."
    >
      <CheckboxDemo />

      <h2 id="when-to-use">When to use it</h2>
      <p>
        Use Checkbox when each option stands alone and several can be on at once: requirements
        checklists, consent rows, document attachments, filter sets. For a setting that should
        apply the moment it changes, use <a href="/docs/components/switch">Switch</a>. For
        mutually exclusive choices, use <a href="/docs/components/radio-group">Radio Group</a>.
        Every option must stay visible; a hidden checkbox asks the reader to trust a state they
        cannot see.
      </p>

      <h2 id="anatomy">Anatomy</h2>
      <ul>
        <li>
          <strong>Box.</strong> A 1.5px bordered square (16px, 14px compact) following the size
          ladder, squared under the sharp shape variant.
        </li>
        <li>
          <strong>Indicator.</strong> A drawn check, or a dash when indeterminate. It draws over
          0.08s and retracts over 0.04s; it appears instantly under reduced motion. When checked,
          the border steps back and the glyph alone carries the state. In forms, pair it with
          label text, never color alone.
        </li>
        <li>
          <strong>Label, description, error.</strong> Not part of this component.{" "}
          <a href="/docs/components/field">Field</a> provides them:{" "}
          <code>FieldLabel</code> names the box, <code>FieldDescription</code> explains it,{" "}
          <code>FieldError</code> reports it, and Field wires description and error into the
          box&apos;s <code>aria-describedby</code> automatically.
        </li>
        <li>
          <strong>Group name.</strong> Related boxes sit in a <code>FieldSet</code> titled by{" "}
          <code>FieldLegend</code>, so the set has an accessible name before any box is read.
        </li>
      </ul>

      <h2 id="basic">Basic checkbox</h2>
      <ComponentSpecimen
        title="Basic"
        code={`<Checkbox aria-label="Unchecked sample" defaultChecked={false} />
<Checkbox aria-label="Checked sample" defaultChecked />
<Checkbox aria-label="Disabled sample" defaultChecked disabled />`}
      >
        <CheckboxBasicDemo />
      </ComponentSpecimen>
      <p>
        The box alone. It still needs an accessible name. Here that is an{" "}
        <code>aria-label</code>; in a real form, use the label row below. Bare use suits dense
        tables and inline selection where the column already says what the tick means.
      </p>

      <h2 id="with-label">Checkbox with label</h2>
      <ComponentSpecimen
        title="With label"
        code={`<Field orientation="horizontal">
  <Checkbox id="updates" checked={email} onCheckedChange={setEmail} />
  <FieldContent>
    <FieldLabel htmlFor="updates">Email me application updates</FieldLabel>
  </FieldContent>
</Field>`}
      >
        <CheckboxLabelDemo />
      </ComponentSpecimen>
      <p>
        The default form shape. The row is the target, so the touch affordance is the row, not
        the 16px box. The box aligns to the label&apos;s first line when the label wraps.
      </p>

      <h2 id="with-description">Checkbox with description</h2>
      <ComponentSpecimen
        title="With description"
        code={`<Field orientation="horizontal">
  <Checkbox id="consent" checked={consent} onCheckedChange={setConsent} aria-invalid={!consent} />
  <FieldContent>
    <FieldLabel htmlFor="consent">I agree to the processing of my information</FieldLabel>
    <FieldDescription>Used only to check this application…</FieldDescription>
    {!consent ? <FieldError>Consent is required before submitting.</FieldError> : null}
  </FieldContent>
</Field>`}
      >
        <CheckboxDescriptionDemo />
      </ComponentSpecimen>
      <p>
        Explanation before the tick: what consent covers, how long data is kept, how to withdraw
        it. The error appears in the same stack and is linked to the box, so it is announced when
        the box receives focus. Show the requirement before validation fails, not only after.
      </p>

      <h2 id="group">Checkbox group</h2>
      <ComponentSpecimen
        title="Group + select-all"
        code={`<FieldSet>
  <FieldLegend variant="label">Documents attached</FieldLegend>
  <Field orientation="horizontal">
    <Checkbox id="docs-all" checked={all} indeterminate={partial} onCheckedChange={toggleAll} />
    <FieldContent><FieldLabel htmlFor="docs-all">Select all documents</FieldLabel></FieldContent>
  </Field>
  {/* one Field row per option */}
</FieldSet>`}
      >
        <CheckboxGroupDemo />
      </ComponentSpecimen>
      <p>
        Independent options under one name. The header is a working select-all: a partial
        selection shows the indeterminate dash (announced as mixed), activating it selects all,
        activating again clears. Indeterminate describes the group; it is never a choice the
        reader makes directly.
      </p>

      <h2 id="group-with-description">Checkbox group with description</h2>
      <ComponentSpecimen
        title="Group, explained"
        code={`<FieldSet>
  <FieldLegend variant="label">Before you submit</FieldLegend>
  <Field orientation="horizontal">
    <Checkbox id="terms" checked={terms} onCheckedChange={setTerms} />
    <FieldContent>
      <FieldLabel htmlFor="terms">I confirm the details are true</FieldLabel>
      <FieldDescription>Incorrect details can delay processing…</FieldDescription>
    </FieldContent>
  </Field>
</FieldSet>`}
      >
        <CheckboxGroupDescriptionDemo />
      </ComponentSpecimen>
      <p>
        The consent shape: each tick explains itself before asking. This is composition through
        Field, not a separate variant. The same rows, with descriptions doing the explaining.
      </p>

      <h2 id="states-and-accessibility">States and accessibility</h2>
      <ul>
        <li>
          <strong>Keyboard.</strong> Tab reaches the box; Space toggles (native checkbox
          behavior). Enter toggles only inside a Field choice card, where the whole card reads
          as one option; a plain checkbox leaves Enter to submit its form.
        </li>
        <li>
          <strong>Focus.</strong> A 1px ring in the focus token appears on focus-visible only,
          so a click never leaves a stray ring. Inside a choice card the ring moves to the card.
        </li>
        <li>
          <strong>Disabled.</strong> Dimmed to 50% and removed from interaction. Say why it is
          disabled in the description rather than leaving a dead control unexplained.
        </li>
        <li>
          <strong>Invalid.</strong> Set <code>aria-invalid</code> and render{" "}
          <code>FieldError</code> beside it. The border turns destructive in unchecked, checked,
          and indeterminate states alike. State is never carried by color alone because the error
          text and the check glyph stay readable.
        </li>
        <li>
          <strong>Reduced motion.</strong> The check appears already drawn; nothing animates.
        </li>
        <li>
          <strong>Themes and sizes.</strong> Border, glyph, and ring follow the semantic{" "}
          <a href="/docs/foundations/colors">color tokens</a> in light and dark mode; the size
          ladder steps the box between 16px and 14px.
        </li>
      </ul>

      <ApiReference parts={CHECKBOX_API} />

      <h2 id="native">Native checkbox</h2>
      <ComponentSpecimen
        code={`<label className="flex items-center gap-3 text-[13px]">
  <input
    type="checkbox"
    className="size-4 accent-[var(--fluid-accent)]"
  />
  <span>Use the native browser checkbox</span>
</label>`}
      >
        <CheckboxNativeDemo />
      </ComponentSpecimen>
      <p>
        The browser checkbox is fine when you do not need the custom indicator or the shared
        field rhythm. Set <code>accent-color</code> to <code>var(--fluid-accent)</code> so the
        checked state follows the page accent. The <code>Checkbox</code> component stays the
        default for product UI because it keeps the same shape, focus ring, animation, and
        invalid state across browsers.
      </p>
    </ComponentArticle>
  );
}
