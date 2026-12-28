"use client";

/**
 * LocationSelector — PSGC-aware cascading address input.
 *
 * Regions (16 + NCR + MIMAROPA + BARMM, i.e. 18 entries) are bundled in
 * `@/lib/psgc-regions` since they are stable. Provinces, cities and
 * barangays are injected by the consumer from a verified PSA export — that
 * data is never bundled here. A stale cascade is worse than none.
 *
 * Reference: patterns/ph-address-input, research/04-psgc.
 */

import { useMemo, useState, type ReactNode } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/components/ui/combobox";
import { PSGC_REGIONS } from "@/lib/psgc-regions";

export interface PsgcEntry {
  code: string;
  name: string;
  level: "region" | "province" | "city" | "barangay";
  parentCode: string | null;
}

export interface LocationSelection {
  region: string;
  province: string;
  city: string;
  barangay: string;
}

export const EMPTY_SELECTION: LocationSelection = {
  region: "",
  province: "",
  city: "",
  barangay: "",
};

type CascadeLevel = Exclude<PsgcEntry["level"], "region">;

export interface LocationSelectorProps {
  /** Provinces, cities and barangays (any non-region levels). Required. */
  data: readonly PsgcEntry[];
  value?: LocationSelection;
  defaultValue?: LocationSelection;
  onChange?: (selection: LocationSelection) => void;
  labels?: Partial<Record<CascadeLevel | "region", string>>;
  /** Filipino-first labels by default; English is available. */
  lang?: "fil" | "en";
  size?: "default" | "compact";
  /** Shown under the cascade. Set this to your PSGC export date; omit to hide. */
  dataCurrency?: string;
  disabled?: boolean;
  /** Announcement for the fieldset legend. */
  legend?: ReactNode;
}

const defaultLabels = {
  fil: {
    region: "Rehiyon",
    province: "Lalawigan",
    city: "Lungsod/Bayan",
    barangay: "Barangay",
  },
  en: {
    region: "Region",
    province: "Province",
    city: "City/Municipality",
    barangay: "Barangay",
  },
} as const;

const placeholders = {
  fil: { region: "Pumili ng rehiyon", province: "Pumili ng lalawigan", city: "Pumili ng lungsod/bayan", barangay: "Pumili ng barangay" },
  en: { region: "Choose a region", province: "Choose a province", city: "Choose a city/municipality", barangay: "Choose a barangay" },
} as const;

function displayName(entry: PsgcEntry): string {
  // Ambiguous sibling names are the top failure mode. Levels disambiguate.
  if (entry.level === "city") return `${entry.name} (City)`;
  if (entry.level === "province") return `${entry.name} (Province)`;
  return entry.name;
}

export function LocationSelector({
  data,
  value,
  defaultValue,
  onChange,
  labels,
  lang = "fil",
  size = "default",
  dataCurrency,
  disabled,
  legend,
}: LocationSelectorProps) {
  const [internal, setInternal] = useState<LocationSelection>(
    defaultValue ?? EMPTY_SELECTION,
  );
  const selection = value ?? internal;
  const resolvedLabels = useMemo(
    () => ({ ...defaultLabels[lang], ...labels }),
    [lang, labels],
  );

  function commit(next: LocationSelection) {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  }

  const provinces = useMemo(
    () => data.filter((e) => e.level === "province" && e.parentCode === selection.region),
    [data, selection.region],
  );
  // NCR has no province level: its cities carry the region as parent. When a
  // region has no provinces but does have direct cities, the province step is
  // skipped instead of rendering an empty combobox the reader must escape.
  const provinceOptional = provinces.length === 0;
  const cities = useMemo(
    () =>
      data.filter(
        (e) =>
          e.level === "city" &&
          e.parentCode === (provinceOptional ? selection.region : selection.province),
      ),
    [data, provinceOptional, selection.province, selection.region],
  );
  const barangays = useMemo(
    () => data.filter((e) => e.level === "barangay" && e.parentCode === selection.city),
    [data, selection.city],
  );

  const setRegion = (next: string) =>
    commit({ ...EMPTY_SELECTION, region: next });
  const setProvince = (next: string) =>
    commit({ ...EMPTY_SELECTION, region: selection.region, province: next });
  const setCity = (next: string) =>
    commit({ ...EMPTY_SELECTION, region: selection.region, province: selection.province, city: next });
  const setBarangay = (next: string) =>
    commit({ ...selection, barangay: next });

  const announce =
    selection.barangay
      ? "Address complete"
      : selection.city
        ? "Choose a barangay"
        : selection.province || (selection.region && provinceOptional)
          ? "Choose a city or municipality"
          : selection.region
            ? "Choose a province"
            : "Choose a region";

  return (
    <fieldset className="flex flex-col gap-3" disabled={disabled}>
      {legend ? <legend className="sr-only">{legend}</legend> : null}
      <CascadeCombobox
        label={resolvedLabels.region}
        placeholder={placeholders[lang].region}
        items={PSGC_REGIONS.map((r) => ({ value: r.code, label: r.name }))}
        value={selection.region}
        onValueChange={setRegion}
        size={size}
        disabled={disabled}
        empty="Walang rehiyon / No regions found."
      />
      {selection.region && !provinceOptional ? (
        <CascadeCombobox
          label={resolvedLabels.province}
          placeholder={placeholders[lang].province}
          items={provinces.map((p) => ({ value: p.code, label: displayName(p) }))}
          value={selection.province}
          onValueChange={setProvince}
          size={size}
          disabled={disabled}
          empty="Walang lalawigan / No provinces found."
        />
      ) : null}
      {selection.province || (selection.region && provinceOptional) ? (
        <CascadeCombobox
          label={resolvedLabels.city}
          placeholder={placeholders[lang].city}
          items={cities.map((c) => ({ value: c.code, label: displayName(c) }))}
          value={selection.city}
          onValueChange={setCity}
          size={size}
          disabled={disabled}
          empty="Walang lungsod / No cities found."
        />
      ) : null}
      {selection.city ? (
        <CascadeCombobox
          label={resolvedLabels.barangay}
          placeholder={placeholders[lang].barangay}
          items={barangays.map((b) => ({ value: b.code, label: b.name }))}
          value={selection.barangay}
          onValueChange={setBarangay}
          size={size}
          disabled={disabled}
          empty="Walang barangay / No barangays found."
        />
      ) : null}
      <p className="text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">
        {dataCurrency
          ? `PSGC data as of ${dataCurrency}`
          : "PSGC data currency not declared — supply your PSA export date."}
      </p>
      <span aria-live="polite" className="sr-only">
        {announce}
      </span>
    </fieldset>
  );
}

function CascadeCombobox({
  label,
  placeholder,
  items,
  value,
  onValueChange,
  size,
  disabled,
  empty,
}: {
  label: string;
  placeholder: string;
  items: readonly { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  size: "default" | "compact";
  disabled?: boolean;
  empty: string;
}) {
  const id = `phloc-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[12px] font-medium text-neutral-700 dark:text-neutral-200"
      >
        {label}
      </label>
      <Combobox
        items={items}
        value={value}
        onValueChange={(next) => onValueChange(next as string)}
        size={size}
        disabled={disabled}
      >
        <ComboboxInput id={id} placeholder={placeholder} />
        <ComboboxContent>
          <ComboboxEmpty>{empty}</ComboboxEmpty>
          <ComboboxList>
            {(item) => {
              const entry = item as { value: string; label: string };
              return (
                <ComboboxItem key={entry.value} value={entry.value}>
                  {entry.label}
                </ComboboxItem>
              );
            }}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
