"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldContent, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  EMPTY_SELECTION,
  LocationSelector,
  type LocationSelection,
  type PsgcEntry,
} from "@/components/ui/location-selector";
import { PSGC_STABLE_RELEASE } from "@/lib/psgc-regions";

/**
 * DEMO-only cascade data. Region codes are the real bundled codes from
 * `@/lib/psgc-regions` (NCR `1300000000`, Region XI `1100000000`); every
 * province/city/barangay code below is a `DEMO-*` placeholder, per SKILL.md
 * rule 3. In production, inject a verified PSA export instead.
 */
const DEMO_DATA: readonly PsgcEntry[] = [
  { code: "DEMO-PROV-NCR", name: "Manila Area (illustrative)", level: "province", parentCode: "1300000000" },
  { code: "DEMO-CITY-MANILA", name: "Manila City", level: "city", parentCode: "DEMO-PROV-NCR" },
  { code: "DEMO-BRGY-MANILA-1", name: "Barangay 1 (illustrative)", level: "barangay", parentCode: "DEMO-CITY-MANILA" },
  { code: "DEMO-BRGY-MANILA-2", name: "Barangay 2 (illustrative)", level: "barangay", parentCode: "DEMO-CITY-MANILA" },
  { code: "DEMO-PROV-DAVAO", name: "Davao del Sur (illustrative)", level: "province", parentCode: "1100000000" },
  { code: "DEMO-CITY-DAVAO", name: "Davao City", level: "city", parentCode: "DEMO-PROV-DAVAO" },
  { code: "DEMO-BRGY-DAVAO-BUNAWAN", name: "Bunawan (illustrative)", level: "barangay", parentCode: "DEMO-CITY-DAVAO" },
  { code: "DEMO-BRGY-DAVAO-BUHANGIN", name: "Buhangin (illustrative)", level: "barangay", parentCode: "DEMO-CITY-DAVAO" },
];

export interface PermitIntakeProps {
  /** Consumer-owned submit handler. Omit for the built-in demo delay. */
  onSubmit?: (values: { applicantName: string; location: LocationSelection }) => void | Promise<void>;
}

export function PermitIntake({ onSubmit }: PermitIntakeProps) {
  const [applicantName, setApplicantName] = useState("");
  const [location, setLocation] = useState<LocationSelection>(EMPTY_SELECTION);
  const [submitting, setSubmitting] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const nameInvalid = applicantName.trim().length < 2;
  const locationInvalid = !location.barangay;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    if (nameInvalid || locationInvalid || submitting) return;

    setSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit({ applicantName: applicantName.trim(), location });
      } else {
        // Demo only: stand-in for a real request to the barangay/LGU service.
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
      setReference(`DEMO-PERMIT-${String(Math.floor(1000 + Math.random() * 9000))}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Barangay permit intake</CardTitle>
        <CardDescription>
          Pakisagutan ang pangalan ng aplikante at kumpletong lokasyon.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
          <Field data-invalid={attempted && nameInvalid ? true : undefined}>
            <FieldContent>
              <FieldLabel htmlFor="permit-applicant-name">Applicant name</FieldLabel>
              <Input
                id="permit-applicant-name"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="As written on your government ID"
                autoComplete="name"
                aria-invalid={attempted && nameInvalid ? true : undefined}
                disabled={submitting}
              />
              {attempted && nameInvalid ? (
                <FieldError>Enter the applicant&apos;s full name.</FieldError>
              ) : null}
            </FieldContent>
          </Field>

          <LocationSelector
            data={DEMO_DATA}
            value={location}
            onChange={(next) => {
              setLocation(next);
              setReference(null);
            }}
            legend="Permit location (barangay)"
            dataCurrency={`${PSGC_STABLE_RELEASE} (demonstration data)`}
            disabled={submitting}
          />
          {attempted && locationInvalid ? (
            <FieldError>Complete the cascade down to barangay.</FieldError>
          ) : null}

          <div className="flex justify-end">
            <Button type="submit" variant="primary" loading={submitting}>
              Submit permit request
            </Button>
          </div>

          {reference ? (
            <p className="text-sm text-muted-foreground" role="status">
              Permit intake received. Reference{" "}
              <span className="font-mono font-medium text-foreground">{reference}</span> —
              bring a government-issued ID on validation day.
            </p>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
