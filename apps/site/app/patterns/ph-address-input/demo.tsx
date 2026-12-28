"use client";

import { useEffect, useState } from "react";
import {
  LocationSelector,
  type LocationSelection,
  EMPTY_SELECTION,
} from "@/components/ui/location-selector";
import {
  loadPsgcRegionData,
  PSGC_DEMO_SOURCE,
  type PsgcRegionData,
  type PsgcRow,
} from "@/lib/psgc-demo";

const EMPTY_DATA: PsgcRegionData = { provinces: [], cities: [], barangays: [] };

/**
 * The inline variant: the registry LocationSelector fed with the site PSGC
 * demo dataset for the chosen region. Same stored codes as the sheet
 * pattern; this layout suits desktop forms where every step stays visible.
 */
export function LocationSelectorDemo() {
  const [selection, setSelection] = useState<LocationSelection>(EMPTY_SELECTION);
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

  const toEntries = (rows: readonly PsgcRow[], level: "province" | "city" | "barangay") =>
    rows.map((row) => ({ code: row[0], name: row[1], level, parentCode: row[2] }));

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <LocationSelector
        data={[
          ...toEntries(regionData.provinces, "province"),
          ...toEntries(regionData.cities, "city"),
          ...toEntries(regionData.barangays, "barangay"),
        ]}
        value={selection}
        onChange={setSelection}
        legend="Ipakita ang adres"
        dataCurrency={PSGC_DEMO_SOURCE}
      />
      <p className="text-[12px] text-neutral-500 dark:text-neutral-400" aria-live="polite">
        {selection.barangay
          ? `Complete: ${selection.region} → ${selection.province || "(no province)"} → ${selection.city} → ${selection.barangay}`
          : "Tab through the cascade. Pick NCR to see the province step disappear."}
      </p>
    </div>
  );
}
