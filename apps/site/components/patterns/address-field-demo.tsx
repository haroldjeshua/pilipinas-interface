"use client";

import { useState } from "react";

import { AddressField, type AddressFieldValue } from "@/components/ui/address-field";

// SAMPLE data for the docs specimen — not the real PSGC dataset.
// Real consumers must inject verified, date-stamped PSA PSGC exports.
const SAMPLE_PROVINCES = [
  { code: "sample-13", name: "Metro Manila (sample)", regionCode: "13" },
  { code: "sample-0103", name: "Ilocos Norte (sample)", regionCode: "01" },
] as const;

const SAMPLE_CITIES = [
  {
    code: "sample-1301",
    name: "Manila (sample)",
    provinceCode: "sample-13",
    kind: "City" as const,
  },
  {
    code: "sample-1302",
    name: "Quezon City (sample)",
    provinceCode: "sample-13",
    kind: "City" as const,
  },
  {
    code: "sample-0101",
    name: "Laoag (sample)",
    provinceCode: "sample-0103",
    kind: "City" as const,
  },
] as const;

export function AddressFieldDemo() {
  const [value, setValue] = useState<AddressFieldValue>({ region: "13" });

  return (
    <div className="not-prose max-w-xl rounded-xl border border-border-subtle p-4">
      <AddressField
        value={value}
        onChange={setValue}
        provinces={SAMPLE_PROVINCES}
        cities={SAMPLE_CITIES}
      />
      <p className="mt-3 text-[11px] leading-4 text-text-tertiary">
        Sample data only. Real PSGC provinces, cities/municipalities, and barangays must be injected
        from a verified, date-stamped PSA export — never bundled stale.
      </p>
    </div>
  );
}
