/**
 * PSGC (Philippine Standard Geographic Code) reference data — regions only.
 *
 * Source: our own research note `apps/site/content/research/04-ph-address-structure.mdx`
 * (PSA PSGC hierarchy, 2026). National Capital Region is intentionally listed
 * first — see failure mode #3 in that note: NCR holds ~25% of the population
 * and must not sort to the bottom of an alphabetical dropdown.
 *
 * Provinces, cities/municipalities, and barangays are injected by the
 * consumer (see AddressField props). They are deliberately NOT bundled:
 * the full PSGC dataset changes quarterly and unofficial mirrors must be
 * verified against the latest PSA release before use in production.
 */
export interface PsgcRegion {
  /** PSGC two-digit region code, e.g. "13" for NCR. */
  code: string;
  /** Official English name, e.g. "National Capital Region (NCR)". */
  name: string;
  /** Short Filipino label for compact UIs. */
  fil: string;
}

export const PSGC_REGIONS: readonly PsgcRegion[] = [
  { code: "13", name: "National Capital Region (NCR)", fil: "Rehiyong Pambansa (NCR)" },
  { code: "01", name: "Region I (Ilocos Region)", fil: "Rehiyon I (Ilocos)" },
  { code: "02", name: "Region II (Cagayan Valley)", fil: "Rehiyon II (Lambak ng Cagayan)" },
  { code: "03", name: "Region III (Central Luzon)", fil: "Rehiyon III (Gitnang Luzon)" },
  { code: "04", name: "Region IV-A (CALABARZON)", fil: "Rehiyon IV-A (CALABARZON)" },
  { code: "17", name: "MIMAROPA Region", fil: "MIMAROPA" },
  { code: "05", name: "Region V (Bicol Region)", fil: "Rehiyon V (Bicol)" },
  { code: "06", name: "Region VI (Western Visayas)", fil: "Rehiyon VI (Kanlurang Visayas)" },
  { code: "07", name: "Region VII (Central Visayas)", fil: "Rehiyon VII (Gitnang Visayas)" },
  { code: "08", name: "Region VIII (Eastern Visayas)", fil: "Rehiyon VIII (Silangang Visayas)" },
  { code: "09", name: "Region IX (Zamboanga Peninsula)", fil: "Rehiyon IX (Tangway ng Zamboanga)" },
  { code: "10", name: "Region X (Northern Mindanao)", fil: "Rehiyon X (Hilagang Mindanao)" },
  { code: "11", name: "Region XI (Davao Region)", fil: "Rehiyon XI (Davao)" },
  { code: "12", name: "Region XII (SOCCSKSARGEN)", fil: "Rehiyon XII (SOCCSKSARGEN)" },
  { code: "16", name: "Caraga Region", fil: "Caraga" },
  { code: "14", name: "Cordillera Administrative Region (CAR)", fil: "CAR (Cordillera)" },
  {
    code: "15",
    name: "Autonomous Region in Muslim Mindanao (BARMM)",
    fil: "BARMM (Muslim Mindanao)",
  },
] as const;
