"use client";

import { useState } from "react";
import {
  LocationSelector,
  type LocationSelection,
  type PsgcEntry,
  EMPTY_SELECTION,
} from "@/components/ui/location-selector";
import { PSGC_REGIONS, PSGC_STABLE_RELEASE } from "@/lib/psgc-regions";

// Illustrative demo subset. Real consumers inject their own verified PSA
// export; PSGC data below region level is never bundled by this component.
const BASE_DEMO_DATA: readonly PsgcEntry[] = [
  { code: "DEMO-PROV-NCR-00", name: "Manila Area (illustrative)", level: "province", parentCode: "1300000000" },
  { code: "DEMO-CITY-MANILA", name: "Manila City", level: "city", parentCode: "DEMO-PROV-NCR-00" },
  { code: "DEMO-CITY-CALOOCAN", name: "Caloocan City", level: "city", parentCode: "DEMO-PROV-NCR-00" },
  { code: "DEMO-BRGY-MANILA-1", name: "Barangay 1 (illustrative)", level: "barangay", parentCode: "DEMO-CITY-MANILA" },
  { code: "DEMO-BRGY-MANILA-2", name: "Barangay 2 (illustrative)", level: "barangay", parentCode: "DEMO-CITY-MANILA" },
  { code: "DEMO-BRGY-CALOOCAN-176", name: "Barangay 176 (illustrative)", level: "barangay", parentCode: "DEMO-CITY-CALOOCAN" },
  { code: "DEMO-BRGY-CALOOCAN-177", name: "Barangay 177 (illustrative)", level: "barangay", parentCode: "DEMO-CITY-CALOOCAN" },
  { code: "DEMO-PROV-DAVAO-11", name: "Davao del Sur (illustrative)", level: "province", parentCode: "1100000000" },
  { code: "DEMO-CITY-DAVAO", name: "Davao City", level: "city", parentCode: "DEMO-PROV-DAVAO-11" },
  { code: "DEMO-BRGY-DAVAO-BUNAWAN", name: "Bunawan (illustrative)", level: "barangay", parentCode: "DEMO-CITY-DAVAO" },
  { code: "DEMO-BRGY-DAVAO-BUHANGIN", name: "Buhangin (illustrative)", level: "barangay", parentCode: "DEMO-CITY-DAVAO" },
];

// Every other region gets one clearly illustrative chain so the cascade can
// be completed end to end in the demo. These are DEMO codes, never PSGC cells.
const shortRegion = (name: string) =>
  name.replace(/\s*\([^)]*\)\s*/g, " ").replace(/^Region\s*[IVX0-9]+\s*/i, "").trim() || name;

const REGION_DEMO_DATA: readonly PsgcEntry[] = PSGC_REGIONS.filter(
  (region) => region.code !== "1300000000" && region.code !== "1100000000"
).flatMap((region) => {
  const suffix = region.code.slice(0, 2);
  const province = `DEMO-PROV-${suffix}`;
  const city = `DEMO-CITY-${suffix}`;
  const place = shortRegion(region.name);
  return [
    { code: province, name: `${place} Province (illustrative)`, level: "province" as const, parentCode: region.code },
    { code: city, name: `${place} City (illustrative)`, level: "city" as const, parentCode: province },
    { code: `DEMO-BRGY-${suffix}`, name: "Poblacion (illustrative)", level: "barangay" as const, parentCode: city },
  ];
});

export const DEMO_DATA: readonly PsgcEntry[] = [...BASE_DEMO_DATA, ...REGION_DEMO_DATA];

export function LocationSelectorDemo() {
  const [selection, setSelection] = useState<LocationSelection>(EMPTY_SELECTION);
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <LocationSelector
        data={DEMO_DATA}
        value={selection}
        onChange={setSelection}
        legend="Ipakita ang adres"
        dataCurrency={`${PSGC_STABLE_RELEASE} (demonstration data)`}
      />
      <p className="text-[12px] text-neutral-500 dark:text-neutral-400" aria-live="polite">
        {selection.barangay
          ? `Complete: ${selection.region} → ${selection.province} → ${selection.city} → ${selection.barangay}`
          : "Tab through the cascade; nothing below region is bundled; your PSA export supplies provinces and down."}
      </p>
    </div>
  );
}
