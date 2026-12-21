"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import {
  DEFAULT_GOVERNMENT_IDS,
  GovernmentIdInput,
  type GovernmentIdSelection,
} from "@/components/ui/government-id-input";
import { Input } from "@/components/ui/input";
import {
  EMPTY_SELECTION,
  LocationSelector,
  type LocationSelection,
  type PsgcEntry,
} from "@/components/ui/location-selector";

/**
 * DEMO slice only — a real intake injects a verified PSA export via `psgcData`.
 * Codes are the published 10-digit shape, chained to the bundled region
 * 0400000000 (Region IV-A CALABARZON) in `psgc-regions.ts`:
 * region 0400000000 → province 0412000000 → city 0412010000 → barangay 0412010120.
 */
const DEMO_PSGC_DATA: readonly PsgcEntry[] = [
  { code: "0412000000", name: "LAGUNA", level: "province", parentCode: "0400000000" },
  { code: "0412010000", name: "SANTA CRUZ", level: "city", parentCode: "0412000000" },
  { code: "0412010120", name: "POBLACION II", level: "barangay", parentCode: "0412010000" },
];

export interface ScholarshipIntakeProps {
  /** Consumer-injected provinces/cities/barangays; defaults to the DEMO slice. */
  psgcData?: readonly PsgcEntry[];
  /** Called on a valid submit; the submit button stays in its loading state meanwhile. */
  onSubmit?: () => Promise<void>;
}

export function ScholarshipIntake({ psgcData = DEMO_PSGC_DATA, onSubmit }: ScholarshipIntakeProps) {
  const [fullName, setFullName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);
  const [location, setLocation] = useState<LocationSelection>(EMPTY_SELECTION);
  const [governmentId, setGovernmentId] = useState<GovernmentIdSelection>({ type: "", number: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameError = fullName.trim().length === 0;
  const showNameError = nameTouched && nameError;

  const selectedIdType = DEFAULT_GOVERNMENT_IDS.find((type) => type.id === governmentId.type);
  const governmentIdValid = Boolean(
    selectedIdType &&
      governmentId.number.length > 0 &&
      (typeof selectedIdType.pattern === "string"
        ? new RegExp(selectedIdType.pattern).test(governmentId.number)
        : selectedIdType.pattern.test(governmentId.number)),
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNameTouched(true);
    if (nameError || !governmentIdValid || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit?.();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full flex-col gap-5">
      <Field data-invalid={showNameError || undefined}>
        <FieldLabel htmlFor="scholarship-full-name">Full name</FieldLabel>
        <Input
          id="scholarship-full-name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          onBlur={() => setNameTouched(true)}
          aria-invalid={showNameError || undefined}
          autoComplete="name"
        />
        {showNameError ? (
          <FieldError>Enter your full name as shown on your government ID.</FieldError>
        ) : (
          <FieldDescription>As shown on your government ID</FieldDescription>
        )}
      </Field>

      <LocationSelector
        data={psgcData}
        value={location}
        onChange={setLocation}
        legend="Home address"
        lang="en"
        dataCurrency="Demonstration data — replace with a verified PSA export"
      />

      <GovernmentIdInput
        value={governmentId}
        onChange={setGovernmentId}
        legend="Government ID"
        lang="en"
      />

      <Button type="submit" loading={isSubmitting}>
        Submit application
      </Button>
    </form>
  );
}

export default ScholarshipIntake;
