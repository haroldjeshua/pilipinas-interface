"use client";

import { useEffect, useState } from "react";
import {
  EMPTY_SELECTION,
  type LocationSelection,
} from "@/components/ui/location-selector";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PSGC_REGIONS, PSGC_STABLE_RELEASE } from "@/lib/psgc-regions";
import {
  loadPsgcRegionData,
  psgcRowName,
  PSGC_DEMO_SOURCE,
  type PsgcRegionData,
} from "@/lib/psgc-demo";
import { AddressSheetField } from "./address-sheet";

const EMPTY_DATA: PsgcRegionData = { provinces: [], cities: [], barangays: [] };

/** A contextual address: the staged PSGC sheet plus address line 1, line 2
 *  and ZIP. This is the shape local services (e-commerce, fintech, delivery) use.
 *  Output keeps codes for storage and labels for reading. */
export function AddressCompositionDemo() {
  const [selection, setSelection] = useState<LocationSelection>(EMPTY_SELECTION);
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [zip, setZip] = useState("");
  const [loaded, setLoaded] = useState<{ key: string; data: PsgcRegionData }>({ key: "", data: EMPTY_DATA });

  useEffect(() => {
    if (!selection.region) return;
    let alive = true;
    loadPsgcRegionData(selection.region).then((data) => {
      if (alive) setLoaded({ key: selection.region.slice(0, 2), data });
    });
    return () => {
      alive = false;
    };
  }, [selection.region]);

  const regionData =
    selection.region && loaded.key === selection.region.slice(0, 2) ? loaded.data : EMPTY_DATA;

  const labels = {
    region: PSGC_REGIONS.find((r) => r.code === selection.region)?.name ?? "",
    province: psgcRowName(regionData.provinces, selection.province),
    city: psgcRowName(regionData.cities, selection.city),
    barangay: psgcRowName(regionData.barangays, selection.barangay),
  };
  const complete = Boolean(selection.barangay);

  return (
    <div className="not-typeset w-full max-w-none overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
        <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
          Edit address, staged sheet pattern
        </p>
        <Badge color="gray" variant="dot">PSGC {PSGC_STABLE_RELEASE} regions · demo data</Badge>
      </div>

      <div className="grid gap-8 p-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:p-8">
        <div className="space-y-5">
          <p className="m-0 rounded-xl bg-amber-50 px-4 py-3 text-[12px] leading-5 text-neutral-600 dark:bg-[var(--surface-2)] dark:text-neutral-300">
            If you cannot find your address in the list, it may be outside this dataset release.
            {PSGC_DEMO_SOURCE}
          </p>

          <Field>
            <FieldLabel htmlFor="pattern-address-sheet">Region, province, city, barangay *</FieldLabel>
            <AddressSheetField id="pattern-address-sheet" value={selection} onChange={setSelection} />
            <FieldDescription>One field on the form; the cascade happens in the sheet.</FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor="pattern-line1">Address Line 1 *</FieldLabel>
            <Input
              id="pattern-line1"
              value={line1}
              onChange={(event) => setLine1(event.target.value)}
              placeholder="Enter street, company, building name, etc."
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="pattern-line2">Address Line 2 (Optional)</FieldLabel>
            <Input
              id="pattern-line2"
              value={line2}
              onChange={(event) => setLine2(event.target.value)}
              placeholder="Enter apartment, unit, floor, etc."
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="pattern-zip">Zip Code *</FieldLabel>
            <Input
              id="pattern-zip"
              value={zip}
              onChange={(event) => setZip(event.target.value.replace(/[^\d]/g, "").slice(0, 4))}
              placeholder="e.g. 4600"
              inputMode="numeric"
              autoComplete="postal-code"
            />
            <FieldDescription>Four digits. Included here because local checkout flows ask for it beside the address.</FieldDescription>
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
            {line1 ? <p className="m-0 mt-2 text-neutral-600 dark:text-neutral-400">{line1}</p> : null}
            {line2 ? <p className="m-0 text-neutral-600 dark:text-neutral-400">{line2}</p> : null}
            {zip ? <p className="m-0 text-neutral-600 dark:text-neutral-400">{zip}</p> : null}
          </div>
          <div className="mt-4 border-t border-neutral-200 pt-3 font-mono text-[10px] leading-5 text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            <p className="m-0">region: {selection.region || "none"}</p>
            <p className="m-0">province: {selection.province || "none (NCR)"}</p>
            <p className="m-0">city: {selection.city || "none"}</p>
            <p className="m-0">barangay: {selection.barangay || "none"}</p>
          </div>
          <p className="mt-3 m-0 text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">
            {complete
              ? "Cascade resolved. Codes are emitted for storage; labels are for reading."
              : "Pick down to barangay in the sheet to resolve the PSGC codes."}
          </p>
        </div>
      </div>
    </div>
  );
}
