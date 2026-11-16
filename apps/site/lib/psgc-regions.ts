/**
 * PSGC (Philippine Standard Geographic Code) — regions, from research/04
 * (source: PSA PSGC hierarchy). NCR is listed first because it holds the
 * largest population; sorting alphabetically is a known failure mode.
 *
 * Provinces, cities/municipalities, and barangays are NOT bundled. Consumers
 * inject them from a verified PSA export. Never invent them here.
 */
export interface PsgcRegion {
  code: string;
  name: string;
}

export const PSGC_REGIONS: readonly PsgcRegion[] = [
  { code: "13", name: "National Capital Region (NCR)" },
  { code: "01", name: "Region I (Ilocos Region)" },
  { code: "02", name: "Region II (Cagayan Valley)" },
  { code: "03", name: "Region III (Central Luzon)" },
  { code: "04", name: "Region IV-A (CALABARZON)" },
  { code: "17", name: "MIMAROPA Region" },
  { code: "05", name: "Region V (Bicol Region)" },
  { code: "06", name: "Region VI (Western Visayas)" },
  { code: "07", name: "Region VII (Central Visayas)" },
  { code: "08", name: "Region VIII (Eastern Visayas)" },
  { code: "09", name: "Region IX (Zamboanga Peninsula)" },
  { code: "10", name: "Region X (Northern Mindanao)" },
  { code: "11", name: "Region XI (Davao Region)" },
  { code: "12", name: "Region XII (SOCCSKSARGEN)" },
  { code: "16", name: "Caraga Region" },
  { code: "14", name: "Cordillera Administrative Region (CAR)" },
  { code: "15", name: "Autonomous Region in Muslim Mindanao (BARMM)" },
] as const;
