"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";
import { PSGC_REGIONS } from "@/lib/psgc-regions";
import {
  loadPsgcRegionData,
  psgcRowName,
  type PsgcRegionData,
  type PsgcRow,
} from "@/lib/psgc-demo";
import {
  EMPTY_SELECTION,
  type LocationSelection,
} from "@/components/ui/location-selector";

type StepKey = "region" | "province" | "city" | "barangay";

const STEP_LABELS: Record<StepKey, string> = {
  region: "Region",
  province: "Province",
  city: "City / Municipality",
  barangay: "Barangay",
};

const EMPTY_DATA: PsgcRegionData = { provinces: [], cities: [], barangays: [] };

/**
 * The full-address picker as one summary field that opens a staged sheet:
 * a rail of completed steps on the left, a searchable list for the current
 * level below. NCR skips the province step. Data is the site PSGC demo
 * dataset, lazy-loaded per region.
 */
export function AddressSheetField({
  value,
  onChange,
  id,
  disabled,
}: {
  value: LocationSelection;
  onChange: (next: LocationSelection) => void;
  id?: string;
  disabled?: boolean;
}) {
  const icons = useIcons();
  const ChevronRight = icons["chevron-right"];
  const SearchIcon = icons.search;

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<LocationSelection>(EMPTY_SELECTION);
  const [step, setStep] = useState<StepKey>("region");
  const [query, setQuery] = useState("");
  const [loadedRegion, setLoadedRegion] = useState<{ key: string; data: PsgcRegionData }>({ key: "", data: EMPTY_DATA });
  const searchRef = useRef<HTMLInputElement>(null);

  // Region data loads once a region is picked (and on open for a saved value).
  useEffect(() => {
    if (!draft.region) return;
    let alive = true;
    loadPsgcRegionData(draft.region).then((data) => {
      if (alive) setLoadedRegion({ key: draft.region.slice(0, 2), data });
    });
    return () => {
      alive = false;
    };
  }, [draft.region]);

  const regionData =
    draft.region && loadedRegion.key === draft.region.slice(0, 2) ? loadedRegion.data : EMPTY_DATA;

  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open, step]);

  const provinceOptional = regionData.provinces.length === 0 && Boolean(draft.region);
  const steps: StepKey[] = provinceOptional
    ? ["region", "city", "barangay"]
    : ["region", "province", "city", "barangay"];

  const nameFor = (key: StepKey): string => {
    switch (key) {
      case "region":
        return PSGC_REGIONS.find((r) => r.code === draft.region)?.name ?? "";
      case "province":
        return psgcRowName(regionData.provinces, draft.province);
      case "city":
        return psgcRowName(regionData.cities, draft.city);
      case "barangay":
        return psgcRowName(regionData.barangays, draft.barangay);
    }
  };

  const optionsFor = (key: StepKey): readonly PsgcRow[] => {
    switch (key) {
      case "region":
        return PSGC_REGIONS.map((r) => [r.code, r.name, ""] as const);
      case "province":
        return regionData.provinces;
      case "city":
        return regionData.cities.filter(
          (c) => c[2] === (provinceOptional ? draft.region : draft.province),
        );
      case "barangay":
        return regionData.barangays.filter((b) => b[2] === draft.city);
    }
  };

  const visibleOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = optionsFor(step);
    return q ? rows.filter((row) => row[1].toLowerCase().includes(q)) : [...rows];
    // optionsFor reads draft/regionData, which change with step picks.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, query, draft, regionData, provinceOptional]);

  const [loadedSummary, setLoadedSummary] = useState<{ key: string; data: PsgcRegionData }>({ key: "", data: EMPTY_DATA });
  useEffect(() => {
    if (!value.region) return;
    let alive = true;
    loadPsgcRegionData(value.region).then((data) => {
      if (alive) setLoadedSummary({ key: value.region.slice(0, 2), data });
    });
    return () => {
      alive = false;
    };
  }, [value.region]);
  const summaryData =
    value.region && loadedSummary.key === value.region.slice(0, 2) ? loadedSummary.data : EMPTY_DATA;

  const summary = [
    PSGC_REGIONS.find((r) => r.code === value.region)?.name ?? "",
    psgcRowName(summaryData.provinces, value.province),
    psgcRowName(summaryData.cities, value.city),
    psgcRowName(summaryData.barangays, value.barangay),
  ].filter(Boolean);

  function openSheet() {
    setDraft({ ...value });
    setStep(
      value.barangay
        ? "region"
        : value.city
          ? "barangay"
          : value.province
            ? "city"
            : value.region
              ? "province"
              : "region",
    );
    setQuery("");
    setOpen(true);
  }

  function pick(key: StepKey, code: string) {
    const next: LocationSelection = { ...draft };
    if (key === "region") {
      next.region = code;
      next.province = "";
      next.city = "";
      next.barangay = "";
    } else if (key === "province") {
      next.province = code;
      next.city = "";
      next.barangay = "";
    } else if (key === "city") {
      next.city = code;
      next.barangay = "";
    } else {
      next.barangay = code;
    }
    setDraft(next);
    setQuery("");
    if (key === "barangay") {
      onChange(next);
      setOpen(false);
      return;
    }
    // Advance, skipping the province step for province-less regions. Region
    // data for a fresh pick may not have landed yet, so the NCR check also
    // considers the picked code's prefix via the loaded bundle next render.
    if (key === "region") {
      setStep("province");
    } else if (key === "province") {
      setStep("city");
    } else {
      setStep("barangay");
    }
  }

  // When region data lands and the region turns out province-less (NCR),
  // "province" drops out of `steps` and the effective step falls to city.
  const stepIndex = steps.indexOf(step);
  const effectiveStep = stepIndex === -1 ? "city" : step;

  return (
    <>
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={openSheet}
        aria-haspopup="dialog"
        className="flex w-full items-center justify-between gap-3 rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-left text-[14px] text-neutral-900 outline-none transition-colors hover:border-neutral-400 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-700 dark:bg-[var(--surface-2)] dark:text-neutral-100 dark:hover:border-neutral-600"
      >
        <span className={cn("truncate", !value.barangay && "text-neutral-400 dark:text-neutral-500")}>
          {summary.length > 0 ? summary.join(", ") : "Region, province, city, barangay"}
        </span>
        <ChevronRight size={18} strokeWidth={2} aria-hidden className="shrink-0 text-neutral-500 dark:text-neutral-400" />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent size="xl" position="top" className="flex max-h-[86dvh] flex-col p-0">
          <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
            <DialogTitle>Select Address</DialogTitle>
          </div>

          <div className="grid min-h-0 flex-1 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
            {/* Step rail */}
            <ol className="relative flex flex-col gap-1 border-b border-neutral-200 bg-neutral-50 px-5 py-4 md:border-r md:border-b-0 md:py-6 dark:border-neutral-800 dark:bg-[var(--surface-1)]" aria-label="Address level">
              {steps.map((key, index) => {
                const chosen = nameFor(key);
                const isCurrent = key === effectiveStep;
                const done = Boolean(chosen) && !isCurrent;
                return (
                  <li key={key} className="relative">
                    {index < steps.length - 1 ? (
                      <span aria-hidden className="absolute left-[5px] top-5 h-[calc(100%-12px)] w-px bg-neutral-300 dark:bg-neutral-700" />
                    ) : null}
                    <button
                      type="button"
                      disabled={!done && !isCurrent}
                      onClick={() => {
                        setStep(key);
                        setQuery("");
                      }}
                      aria-current={isCurrent ? "step" : undefined}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-[14px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
                        isCurrent
                          ? "border border-neutral-300 bg-white font-semibold text-neutral-900 dark:border-neutral-700 dark:bg-[var(--surface-3)] dark:text-neutral-50"
                          : "text-neutral-600 dark:text-neutral-300",
                        done && "hover:text-neutral-900 dark:hover:text-neutral-50",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "size-[11px] shrink-0 rounded-full",
                          done
                            ? "bg-neutral-900 dark:bg-neutral-100"
                            : isCurrent
                              ? "border-2 border-neutral-900 dark:border-neutral-100"
                              : "border-2 border-neutral-300 dark:border-neutral-600",
                        )}
                      />
                      <span className="truncate">{chosen || STEP_LABELS[key]}</span>
                      {done ? (
                        <ChevronRight size={16} aria-hidden className="ml-auto shrink-0 text-neutral-300 dark:text-neutral-600" />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Current level list */}
            <div className="flex min-h-0 flex-col">
              <div className="px-5 pt-4">
                <div className="flex items-center gap-2 rounded-lg bg-neutral-100 px-3 py-2.5 dark:bg-[var(--surface-2)]">
                  <SearchIcon size={16} aria-hidden className="shrink-0 text-neutral-400" />
                  <input
                    ref={searchRef}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={`Search ${STEP_LABELS[effectiveStep].toLowerCase()}`}
                    aria-label={`Search ${STEP_LABELS[effectiveStep]}`}
                    className="w-full bg-transparent text-[14px] text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-neutral-100"
                  />
                </div>
              </div>
              <ul className="min-h-0 flex-1 overflow-y-auto px-2 py-2" aria-label={STEP_LABELS[effectiveStep]}>
                {visibleOptions.length === 0 ? (
                  <li className="px-4 py-8 text-center text-[13px] text-neutral-500 dark:text-neutral-400">
                    {draft.region && effectiveStep !== "region" && regionData.provinces.length === 0 && regionData.cities.length === 0
                      ? "No entries in this dataset release for this region yet."
                      : `No ${STEP_LABELS[effectiveStep].toLowerCase()} matches “${query}”.`}
                  </li>
                ) : (
                  visibleOptions.map((row) => (
                    <li key={row[0]}>
                      <button
                        type="button"
                        onClick={() => pick(effectiveStep, row[0])}
                        className="flex w-full items-center justify-between gap-3 border-b border-neutral-100 px-4 py-3.5 text-left text-[14px] text-neutral-700 outline-none transition-colors hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:text-neutral-200 dark:hover:bg-[var(--surface-2)]"
                      >
                        <span>{row[1]}</span>
                        <ChevronRight size={16} aria-hidden className="shrink-0 text-neutral-300 dark:text-neutral-600" />
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
