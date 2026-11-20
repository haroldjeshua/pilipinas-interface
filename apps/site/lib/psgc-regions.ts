/**
 * PSGC (Philippine Standard Geographic Code) — regions, from research/04
 * (source: PSA PSGC 3Q 2026 stable release). Region codes are the published
 * 10-digit codes, so a consumer's verified PSA export filters by parentCode
 * without a translation layer. NCR is listed first because it holds the
 * largest population; sorting alphabetically is a known failure mode.
 *
 * Provinces, cities/municipalities, and barangays are NOT bundled. Consumers
 * inject them from a verified PSA export. Never invent them here.
 */
export interface PsgcRegion {
  code: string;
  name: string;
}

/**
 * Latest stable PSA release referenced by this repo's demos: 3Q 2026,
 * released 12 October 2026, data as of 30 September 2026.
 * Source: https://psa.gov.ph/classification/psgc
 */
export const PSGC_STABLE_RELEASE = "3Q 2026";

export const PSGC_REGIONS: readonly PsgcRegion[] = [
  { code: "1300000000", name: "National Capital Region (NCR)" },
  { code: "0100000000", name: "Region I (Ilocos Region)" },
  { code: "0200000000", name: "Region II (Cagayan Valley)" },
  { code: "0300000000", name: "Region III (Central Luzon)" },
  { code: "0400000000", name: "Region IV-A (CALABARZON)" },
  { code: "0500000000", name: "Region V (Bicol Region)" },
  { code: "0600000000", name: "Region VI (Western Visayas)" },
  { code: "0700000000", name: "Region VII (Central Visayas)" },
  { code: "0800000000", name: "Region VIII (Eastern Visayas)" },
  { code: "0900000000", name: "Region IX (Zamboanga Peninsula)" },
  { code: "1000000000", name: "Region X (Northern Mindanao)" },
  { code: "1100000000", name: "Region XI (Davao Region)" },
  { code: "1200000000", name: "Region XII (SOCCSKSARGEN)" },
  { code: "1400000000", name: "Cordillera Administrative Region (CAR)" },
  { code: "1600000000", name: "Region XIII (Caraga)" },
  { code: "1700000000", name: "MIMAROPA Region" },
  { code: "1800000000", name: "Negros Island Region (NIR)" },
  { code: "1900000000", name: "Bangsamoro Autonomous Region in Muslim Mindanao (BARMM)" },
] as const;
