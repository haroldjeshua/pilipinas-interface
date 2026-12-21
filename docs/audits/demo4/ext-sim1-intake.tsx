"use client";

// External-builder simulation: composed ONLY from public docs/demos
// (README.md, SKILL.md, /docs/foundations/get-started, /docs/components/field,
// /docs/components/button, /patterns/ph-address-input + its demos).
// DEMO-* PSGC rows below are illustrative placeholders copied in shape from
// the pattern demo. Replace with a verified PSA export before production —
// the docs say below-region PSGC data is never bundled / never invented.

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  EMPTY_SELECTION,
  LocationSelector,
  type LocationSelection,
  type PsgcEntry,
} from "@/components/ui/location-selector";

// Illustrative subset only (shape from patterns/ph-address-input/demo.tsx).
// Province parentCode "1300000000" is NCR as used in that demo.
const DEMO_DATA: readonly PsgcEntry[] = [
  { code: "DEMO-PROV-NCR-00", name: "Manila Area (illustrative)", level: "province", parentCode: "1300000000" },
  { code: "DEMO-CITY-MANILA", name: "Manila City (illustrative)", level: "city", parentCode: "DEMO-PROV-NCR-00" },
  { code: "DEMO-BRGY-MANILA-1", name: "Barangay 1 (illustrative)", level: "barangay", parentCode: "DEMO-CITY-MANILA" },
];

function validateName(value: string): string | null {
  if (!value.trim()) return "Name is required.";
  return null;
}

export function IntakeForm() {
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [selection, setSelection] = useState<LocationSelection>(EMPTY_SELECTION);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Field docs: exactly one helper OR one error renders at a time.
  const shownError = touched && nameError ? nameError : null;

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setTouched(true);
        const error = validateName(name);
        setNameError(error);
        if (error || !selection.barangay) return;
        setSubmitting(true);
        // Consumer-owned async work goes here; loading blocks repeat activation.
        window.setTimeout(() => {
          setSubmitting(false);
          setSubmitted(true);
        }, 1200);
      }}
    >
      <Field data-invalid={shownError ? true : undefined}>
        <FieldLabel htmlFor="intake-name">
          Full name <span aria-hidden="true">*</span>
        </FieldLabel>
        <Input
          id="intake-name"
          autoComplete="name"
          placeholder="Maria Santos"
          value={name}
          aria-invalid={shownError ? true : undefined}
          onBlur={() => {
            setTouched(true);
            setNameError(validateName(name));
          }}
          onChange={(event) => {
            const next = event.target.value;
            setName(next);
            if (touched) setNameError(validateName(next));
          }}
        />
        {shownError ? (
          <FieldError>{shownError}</FieldError>
        ) : (
          <FieldDescription>As shown on a government ID.</FieldDescription>
        )}
      </Field>

      <LocationSelector
        data={DEMO_DATA}
        value={selection}
        onChange={setSelection}
        legend="Address location"
        dataCurrency="DEMO (demonstration data — replace with verified PSA export)"
      />
      {!selection.barangay ? (
        <p className="text-[12px] text-neutral-500">
          Choose down to barangay to resolve the PSGC codes.
        </p>
      ) : null}

      <Button type="submit" variant="primary" loading={submitting}>
        {submitting ? "Submitting…" : "Submit intake"}
      </Button>

      {submitted ? (
        <p role="status">Submitted: {name.trim()} — barangay {selection.barangay}</p>
      ) : null}
    </form>
  );
}
