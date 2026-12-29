"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

/** Opening canvas: the requirements checklist this component exists for.
 *  Each row is a bare checkbox + label; the count text is the status in
 *  words, never color alone. */
export function CheckboxDemo() {
  const [items, setItems] = useState({ a: true, b: false, c: false });
  const selected = Object.values(items).filter(Boolean).length;
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-1">
      {(
        [
          ["a", "May valid ID (UMID, PhilHealth, driver's license, passport)"],
          ["b", "Barangay certification attached"],
          ["c", "Passport photo attached (white background)"],
        ] as const
      ).map(([key, label]) => (
        <Field key={key} orientation="horizontal">
          <Checkbox
            id={`req-${key}`}
            checked={items[key]}
            onCheckedChange={(next: boolean) => setItems((s) => ({ ...s, [key]: next }))}
          />
          <FieldContent>
            <FieldLabel htmlFor={`req-${key}`}>{label}</FieldLabel>
          </FieldContent>
        </Field>
      ))}
      <p className="mt-2 text-[12px] text-muted-foreground">
        {selected} of 3 requirements met; submit is enabled at 3.
      </p>
    </div>
  );
}

/** Basic: the box on its own, plus its quiet states. A bare box needs an
 *  accessible name from the consumer (aria-label here); in real forms the
 *  label variant below is the pattern. */
export function CheckboxBasicDemo() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <span className="flex flex-col items-center gap-2">
        <Checkbox aria-label="Unchecked sample" defaultChecked={false} />
        <span className="text-micro text-muted-foreground">Unchecked</span>
      </span>
      <span className="flex flex-col items-center gap-2">
        <Checkbox aria-label="Checked sample" defaultChecked />
        <span className="text-micro text-muted-foreground">Checked</span>
      </span>
      <span className="flex flex-col items-center gap-2">
        <Checkbox aria-label="Disabled sample" defaultChecked disabled />
        <span className="text-micro text-muted-foreground">Disabled</span>
      </span>
    </div>
  );
}

/** With label: one Field row. The whole row is the target; the box aligns
 *  to the label's first line. */
export function CheckboxLabelDemo() {
  const [email, setEmail] = useState(true);
  return (
    <div className="w-full max-w-md">
      <Field orientation="horizontal">
        <Checkbox id="updates" checked={email} onCheckedChange={setEmail} />
        <FieldContent>
          <FieldLabel htmlFor="updates">Email me application updates</FieldLabel>
        </FieldContent>
      </Field>
    </div>
  );
}

/** With description: label and supporting text stack in FieldContent; Field
 *  links the description to the box with aria-describedby automatically. */
export function CheckboxDescriptionDemo() {
  const [consent, setConsent] = useState(false);
  return (
    <div className="w-full max-w-md">
      <Field orientation="horizontal">
        <Checkbox id="consent" checked={consent} onCheckedChange={setConsent} aria-invalid={!consent} />
        <FieldContent>
          <FieldLabel htmlFor="consent">I agree to the processing of my information</FieldLabel>
          <FieldDescription>
            Used only to check this application. You can withdraw consent at the barangay hall
            anytime.
          </FieldDescription>
          {!consent ? <FieldError>Consent is required before submitting.</FieldError> : null}
        </FieldContent>
      </Field>
    </div>
  );
}

/** Group: independent options under one accessible name (FieldSet + legend).
 *  The header row is a working select-all: partial selection shows the
 *  indeterminate dash, and activating it selects all. */
export function CheckboxGroupDemo() {
  const [docs, setDocs] = useState({ id: true, barangay: true, photo: false });
  const values = Object.values(docs);
  const all = values.every(Boolean);
  const partial = !all && values.some(Boolean);

  const toggle = (key: keyof typeof docs) => (next: boolean) =>
    setDocs((s) => ({ ...s, [key]: next }));
  const toggleAll = () => {
    const next = !all;
    setDocs({ id: next, barangay: next, photo: next });
  };

  return (
    <div className="w-full max-w-md">
      <FieldSet>
        <FieldLegend variant="label">Documents attached</FieldLegend>
        <FieldGroup>
          <Field orientation="horizontal">
            <Checkbox
              id="docs-all"
              checked={all}
              indeterminate={partial}
              onCheckedChange={toggleAll}
            />
            <FieldContent>
              <FieldLabel htmlFor="docs-all">Select all documents</FieldLabel>
            </FieldContent>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="docs-id" checked={docs.id} onCheckedChange={toggle("id")} />
            <FieldContent>
              <FieldLabel htmlFor="docs-id">Valid ID</FieldLabel>
            </FieldContent>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="docs-barangay" checked={docs.barangay} onCheckedChange={toggle("barangay")} />
            <FieldContent>
              <FieldLabel htmlFor="docs-barangay">Barangay certification</FieldLabel>
            </FieldContent>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="docs-photo" checked={docs.photo} onCheckedChange={toggle("photo")} />
            <FieldContent>
              <FieldLabel htmlFor="docs-photo">Passport photo, white background</FieldLabel>
            </FieldContent>
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  );
}

/** Group with description: the consent shape. Each option explains itself
 *  before it asks for a tick. Composition, not a separate variant. */
export function CheckboxGroupDescriptionDemo() {
  const [terms, setTerms] = useState(false);
  const [privacy, setPrivacy] = useState(true);
  return (
    <div className="w-full max-w-md">
      <FieldSet>
        <FieldLegend variant="label">Before you submit</FieldLegend>
        <FieldGroup>
          <Field orientation="horizontal">
            <Checkbox id="terms" checked={terms} onCheckedChange={setTerms} />
            <FieldContent>
              <FieldLabel htmlFor="terms">I confirm the details are true</FieldLabel>
              <FieldDescription>
                Incorrect details can delay processing. You can correct them at the barangay hall
                before release.
              </FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="privacy" checked={privacy} onCheckedChange={setPrivacy} />
            <FieldContent>
              <FieldLabel htmlFor="privacy">I agree to the privacy notice</FieldLabel>
              <FieldDescription>
                Your information is used only for this application and kept by the receiving
                office.
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  );
}

/** Native checkbox: browser-drawn, colored by accent-color. */
export function CheckboxNativeDemo() {
  const [checked, setChecked] = useState(true);
  return (
    <label className="flex cursor-pointer items-center gap-3 text-[13px]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => setChecked(event.target.checked)}
        className="size-4 accent-[var(--fluid-accent)]"
      />
      <span className="text-foreground">Use the native browser checkbox</span>
    </label>
  );
}
