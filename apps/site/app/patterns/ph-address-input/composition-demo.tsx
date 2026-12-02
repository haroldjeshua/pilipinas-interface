"use client";

import { useMemo, useState } from "react";
import {
  LocationSelector,
  EMPTY_SELECTION,
  type LocationSelection,
} from "@/components/ui/location-selector";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PSGC_REGIONS, PSGC_STABLE_RELEASE } from "@/lib/psgc-regions";
import { DEMO_DATA } from "./demo";

const REGION_LABELS: Record<string, string> = Object.fromEntries(
  PSGC_REGIONS.map((region) => [region.code, region.name])
);

/** A contextual address: the PSGC cascade plus the fields that are genuinely
 * optional, and an output that keeps codes and labels separate. */
export function AddressCompositionDemo() {
  const [selection, setSelection] = useState<LocationSelection>(EMPTY_SELECTION);
  const [street, setStreet] = useState("");
  const [landmark, setLandmark] = useState("");

  const labels = useMemo(() => {
    const byCode = new Map(DEMO_DATA.map((entry) => [entry.code, entry.name]));
    return {
      region: REGION_LABELS[selection.region] ?? selection.region,
      province: byCode.get(selection.province) ?? selection.province,
      city: byCode.get(selection.city) ?? selection.city,
      barangay: byCode.get(selection.barangay) ?? selection.barangay,
    };
  }, [selection]);

  const complete = Boolean(selection.barangay);

  return (
    <div className="not-typeset w-full max-w-none overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
        <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
          Composing a full address
        </p>
        <Badge color="gray" variant="dot">PSGC {PSGC_STABLE_RELEASE} · demo</Badge>
      </div>

      <div className="grid gap-8 p-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:p-8">
        <div className="space-y-5">
          <LocationSelector
            data={DEMO_DATA}
            value={selection}
            onChange={setSelection}
            legend="Address location"
            dataCurrency={`${PSGC_STABLE_RELEASE} (demonstration data)`}
          />
          <Field>
            <FieldLabel htmlFor="pattern-street">Street / subdivision / sitio</FieldLabel>
            <Input
              id="pattern-street"
              value={street}
              onChange={(event) => setStreet(event.target.value)}
              placeholder="Optional"
            />
            <FieldDescription>Not all addresses have a street name. Leave it blank.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="pattern-landmark">Landmark</FieldLabel>
            <Input
              id="pattern-landmark"
              value={landmark}
              onChange={(event) => setLandmark(event.target.value)}
              placeholder="Optional"
            />
            <FieldDescription>Useful for delivery and assisted navigation.</FieldDescription>
          </Field>
        </div>

        <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <p className="m-0 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">
            Output
          </p>
          <div className="mt-3 space-y-1 text-[13px] leading-6 text-neutral-800 dark:text-neutral-200" aria-live="polite">
            <p className="m-0">{labels.barangay || "Barangay"}</p>
            <p className="m-0">{labels.city || "City / Municipality"}</p>
            <p className="m-0">{labels.province || "Province"}</p>
            <p className="m-0">{labels.region || "Region"}</p>
            {street ? <p className="m-0 mt-2 text-neutral-600 dark:text-neutral-400">{street}</p> : null}
            {landmark ? <p className="m-0 text-neutral-600 dark:text-neutral-400">Near {landmark}</p> : null}
          </div>
          <div className="mt-4 border-t border-neutral-200 pt-3 font-mono text-[10px] leading-5 text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            <p className="m-0">region: {selection.region || "—"}</p>
            <p className="m-0">province: {selection.province || "—"}</p>
            <p className="m-0">city: {selection.city || "—"}</p>
            <p className="m-0">barangay: {selection.barangay || "—"}</p>
          </div>
          <p className="mt-3 m-0 text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">
            {complete
              ? "Cascade resolved. Codes are emitted for storage; labels are for reading."
              : "Choose down to barangay to resolve the PSGC codes."}
          </p>
        </div>
      </div>
    </div>
  );
}
