import * as React from "react";

import { cn } from "@/lib/utils";
import { PSGC_REGIONS, type PsgcRegion } from "@/lib/psgc-regions";

export type AddressFieldKey = "region" | "province" | "cityMunicipality" | "barangay";

export interface AddressFieldValue {
  street?: string;
  region?: string;
  province?: string;
  cityMunicipality?: string;
  barangay?: string;
}

export interface PsgcProvince {
  code: string;
  /** Province name. Disambiguate from same-named cities, e.g. "Cebu (Province)". */
  name: string;
  regionCode: string;
}

export interface PsgcCityMunicipality {
  code: string;
  /** Include the classification, e.g. "Manila (City)" vs "Tuy (Municipality)". */
  name: string;
  provinceCode: string;
  /** "City" or "Municipality" — drives the bilingual label suffix. */
  kind: "City" | "Municipality";
}

export interface AddressFieldProps {
  value: AddressFieldValue;
  onChange: (next: AddressFieldValue) => void;
  /** Label language. `fil` sets `lang="fil"` on labels and defaults Filipino names. */
  language?: "fil" | "en";
  /** Level 1 options. Defaults to the bundled 17 PSGC regions, NCR first. */
  regions?: readonly PsgcRegion[];
  /** Level 2 options — injected, never silently guessed. */
  provinces?: readonly PsgcProvince[];
  /** Level 3 options — injected, never silently guessed. */
  cities?: readonly PsgcCityMunicipality[];
  /** Field-level errors, e.g. from parent validation. */
  errors?: Partial<Record<AddressFieldKey, string>>;
  /** Prefix for element ids — required when multiple instances render. */
  idPrefix?: string;
  className?: string;
}

const COPY = {
  en: {
    street: "Street / Purok",
    region: "Region",
    province: "Province",
    cityMunicipality: "City / Municipality",
    barangay: "Barangay",
    selectRegionFirst: "Select a region first.",
    provinceDataMissing:
      "Province list not loaded. Pass `provinces` (verified PSA PSGC data) to enable this field.",
    cityDataMissing:
      "City/municipality list not loaded. Pass `cities` (verified PSA PSGC data) to enable this field.",
    barangayHelper: "e.g. Brgy. Poblacion",
  },
  fil: {
    street: "Kalye / Purok",
    region: "Rehiyon",
    province: "Lalawigan",
    cityMunicipality: "Lungsod o Bayan",
    barangay: "Barangay",
    selectRegionFirst: "Pumili muna ng rehiyon.",
    provinceDataMissing:
      "Hindi pa nailalabas ang listahan ng lalawigan. Magpasa ng `provinces` (verified PSA PSGC data).",
    cityDataMissing:
      "Hindi pa nailalabas ang listahan ng lungsod o bayan. Magpasa ng `cities` (verified PSA PSGC data).",
    barangayHelper: "hal. Brgy. Poblacion",
  },
} as const;

const selectClass = cn(
  "h-11 w-full rounded-md border px-3 text-sm",
  "border-[var(--ph-border-default)] bg-[var(--ph-surface-base)] text-[var(--ph-text-primary)]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ph-focus-ring)]",
  "disabled:cursor-not-allowed disabled:opacity-60"
);

const inputClass = selectClass;

/**
 * PH address field — the PSGC cascade every Filipino builder re-implements.
 * Region (always available) → Province → City/Municipality → freeform
 * Barangay. Barangay remains a text input: it filters poorly and repeats
 * across municipalities (~42k nationally, "Poblacion" everywhere).
 *
 * Data freshness is the consumer's responsibility: inject verified,
 * date-stamped PSA PSGC exports. This component never bundles stale data.
 */
export function AddressField({
  value,
  onChange,
  language = "fil",
  regions = PSGC_REGIONS,
  provinces,
  cities,
  errors,
  idPrefix = "ph-address",
  className,
}: AddressFieldProps) {
  const t = COPY[language];
  const lang = language === "fil" ? "fil" : "en";

  const provinceOptions = React.useMemo(
    () => (provinces ?? []).filter((p) => p.regionCode === value.region),
    [provinces, value.region]
  );
  const cityOptions = React.useMemo(
    () => (cities ?? []).filter((c) => c.provinceCode === value.province),
    [cities, value.province]
  );

  const set = (patch: Partial<AddressFieldValue>) => onChange({ ...value, ...patch });

  const field = (key: "street" | AddressFieldKey, control: React.ReactNode, helper?: string) => {
    const errorKey = key === "street" ? undefined : key;
    const error = errorKey ? errors?.[errorKey] : undefined;
    const helpId = `${idPrefix}-${key}-helper`;
    const errorId = `${idPrefix}-${key}-error`;
    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${idPrefix}-${key}`}
          lang={lang}
          className="text-sm font-medium text-text-primary"
        >
          {t[key]}
        </label>
        {control}
        {helper && !error ? (
          <p id={helpId} className="text-xs text-text-secondary">
            {helper}
          </p>
        ) : null}
        {error ? (
          <p id={errorId} role="alert" className="text-xs font-medium text-status-error-text">
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  const describedBy = (key: AddressFieldKey, hasHelper: boolean) =>
    errors?.[key]
      ? `${idPrefix}-${key}-error`
      : hasHelper
        ? `${idPrefix}-${key}-helper`
        : undefined;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {field(
        "street",
        <input
          id={`${idPrefix}-street`}
          type="text"
          autoComplete="street-address"
          className={inputClass}
          value={value.street ?? ""}
          onChange={(e) => set({ street: e.target.value })}
        />
      )}

      {field(
        "region",
        <select
          id={`${idPrefix}-region`}
          className={selectClass}
          value={value.region ?? ""}
          aria-invalid={errors?.region ? true : undefined}
          aria-describedby={describedBy("region", false)}
          onChange={(e) =>
            set({ region: e.target.value, province: undefined, cityMunicipality: undefined })
          }
        >
          <option value="">
            {language === "fil" ? "— Piliin ang rehiyon —" : "— Select a region —"}
          </option>
          {regions.map((r) => (
            <option key={r.code} value={r.code}>
              {language === "fil" ? r.fil : r.name}
            </option>
          ))}
        </select>
      )}

      {field(
        "province",
        <select
          id={`${idPrefix}-province`}
          className={selectClass}
          value={value.province ?? ""}
          disabled={!value.region || !provinces}
          aria-invalid={errors?.province ? true : undefined}
          aria-describedby={describedBy("province", !provinces || !value.region)}
          onChange={(e) => set({ province: e.target.value, cityMunicipality: undefined })}
        >
          <option value="">
            {!value.region
              ? t.selectRegionFirst
              : language === "fil"
                ? "— Piliin ang lalawigan —"
                : "— Select a province —"}
          </option>
          {provinceOptions.map((p) => (
            <option key={p.code} value={p.code}>
              {p.name}
            </option>
          ))}
        </select>,
        value.region && provinces
          ? undefined
          : !value.region
            ? t.selectRegionFirst
            : t.provinceDataMissing
      )}

      {field(
        "cityMunicipality",
        <select
          id={`${idPrefix}-cityMunicipality`}
          className={selectClass}
          value={value.cityMunicipality ?? ""}
          disabled={!value.province || !cities}
          aria-invalid={errors?.cityMunicipality ? true : undefined}
          aria-describedby={describedBy("cityMunicipality", !!cities && !value.province)}
          onChange={(e) => set({ cityMunicipality: e.target.value })}
        >
          <option value="">
            {!value.province
              ? language === "fil"
                ? "— Piliin muna ang lalawigan —"
                : "— Select a province first —"
              : language === "fil"
                ? "— Piliin ang lungsod o bayan —"
                : "— Select a city or municipality —"}
          </option>
          {cityOptions.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>,
        value.province && cities ? undefined : !value.province ? undefined : t.cityDataMissing
      )}

      {field(
        "barangay",
        <input
          id={`${idPrefix}-barangay`}
          type="text"
          autoComplete="address-level4"
          className={inputClass}
          value={value.barangay ?? ""}
          aria-invalid={errors?.barangay ? true : undefined}
          aria-describedby={describedBy("barangay", true)}
          onChange={(e) => set({ barangay: e.target.value })}
        />,
        t.barangayHelper
      )}
    </div>
  );
}
