"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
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
 * Demo PSGC slice only — a real consumer injects its verified PSA export
 * through `psgcData` (SKILL.md Rule 3: never invent PSGC cells below region;
 * regions are bundled by LocationSelector per its contract).
 */
const DEMO_PSGC_DATA: readonly PsgcEntry[] = [
  { code: "0412", name: "LAGUNA", level: "province", parentCode: "04" },
  { code: "041201", name: "SANTA CRUZ", level: "city", parentCode: "0412" },
  { code: "041201012", name: "POBLACION II", level: "barangay", parentCode: "041201" },
];

export interface ScholarshipIntakeProps {
  /** Consumer submit handler. Omit to simulate a short delay in this slice. */
  onSubmit?: () => Promise<void>;
  /** Consumer-injected PSA PSGC export (provinces/cities/barangays). */
  psgcData?: readonly PsgcEntry[];
}

interface IntakeErrors {
  name?: string;
  address?: string;
  governmentId?: string;
}

export function ScholarshipIntake({ onSubmit, psgcData }: ScholarshipIntakeProps) {
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState<LocationSelection>(EMPTY_SELECTION);
  const [governmentId, setGovernmentId] = useState<GovernmentIdSelection>({
    type: "",
    number: "",
  });
  const [errors, setErrors] = useState<IntakeErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const nameError = errors.name;
  const addressError = errors.address;
  const governmentIdError = errors.governmentId;

  function validate(): IntakeErrors {
    const next: IntakeErrors = {};

    if (fullName.trim().length < 2) {
      next.name = "Enter your full name as shown on your government ID.";
    }

    if (!address.region || !address.province || !address.city || !address.barangay) {
      next.address = "Complete your address down to barangay.";
    }

    const selectedType = DEFAULT_GOVERNMENT_IDS.find((t) => t.id === governmentId.type);
    if (!selectedType) {
      next.governmentId = "Select a government ID type.";
    } else if (!governmentId.number.trim()) {
      next.governmentId = "Enter your ID number.";
    } else {
      const pattern =
        typeof selectedType.pattern === "string"
          ? new RegExp(selectedType.pattern)
          : selectedType.pattern;
      if (!pattern.test(governmentId.number.trim())) {
        next.governmentId = `Enter the number in the format for ${selectedType.label}: ${selectedType.format}.`;
      }
    }

    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError(undefined);
    setSubmitted(false);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameInputRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit();
      } else {
        await new Promise<void>((resolve) => setTimeout(resolve, 800));
      }
      setSubmitted(true);
    } catch {
      setSubmitError("We could not submit your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-xl flex-col gap-4">
      <FieldGroup>
        <Field data-invalid={nameError ? true : undefined}>
          <FieldLabel htmlFor="scholarship-full-name">Full name</FieldLabel>
          <Input
            ref={nameInputRef}
            id="scholarship-full-name"
            name="fullName"
            autoComplete="name"
            value={fullName}
            disabled={submitting}
            aria-invalid={nameError ? true : undefined}
            onChange={(event) => {
              setFullName(event.target.value);
              setSubmitted(false);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
          />
          {nameError ? (
            <FieldError>{nameError}</FieldError>
          ) : (
            <FieldDescription>As shown on your government ID</FieldDescription>
          )}
        </Field>

        <Field aria-label="Home address" data-invalid={addressError ? true : undefined}>
          <LocationSelector
            data={psgcData ?? DEMO_PSGC_DATA}
            value={address}
            lang="en"
            legend="Home address"
            disabled={submitting}
            onChange={(next) => {
              setAddress(next);
              setSubmitted(false);
              if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
            }}
          />
          {addressError ? <FieldError>{addressError}</FieldError> : null}
        </Field>

        <div className="flex flex-col gap-1">
          <GovernmentIdInput
            value={governmentId}
            lang="en"
            legend="Government ID"
            onChange={(next) => {
              setGovernmentId(next);
              setSubmitted(false);
              if (errors.governmentId) setErrors((prev) => ({ ...prev, governmentId: undefined }));
            }}
          />
          {governmentIdError ? <FieldError>{governmentIdError}</FieldError> : null}
        </div>
      </FieldGroup>

      <Button type="submit" loading={submitting} disabled={submitting}>
        Submit application
      </Button>

      {submitError ? <FieldError>{submitError}</FieldError> : null}

      {submitted ? (
        <p role="status" className="text-muted-foreground">
          Your scholarship application details are ready to submit.
        </p>
      ) : null}
    </form>
  );
}

export default ScholarshipIntake;
