"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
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
        className="flex w-full items-center justify-between gap-3 rounded-[var(--radius)] border border-border bg-[var(--surface-2)] px-4 py-3.5 text-left text-[14px] text-foreground outline-none transition-colors duration-80 hover:bg-[var(--hover)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-50"
      >
        <span className={cn("truncate", !value.barangay && "text-muted-foreground")}>
          {summary.length > 0 ? summary.join(", ") : "Region, province, city, barangay"}
        </span>
        <ChevronRight size={18} strokeWidth={2} aria-hidden className="shrink-0 text-muted-foreground" />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent size="xl" position="top" className="flex max-h-[86dvh] flex-col">
          <DialogHeader>
            <DialogTitle>Select Address</DialogTitle>
          </DialogHeader>

          <div className="grid min-h-0 flex-1 overflow-hidden rounded-[var(--radius)] border border-border md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
            {/* Step rail */}
            <ol className="flex flex-col gap-1 border-b border-border bg-[var(--surface-1)] px-4 py-4 md:border-b-0 md:border-r md:py-5" aria-label="Address level">
              {steps.map((key) => {
                const chosen = nameFor(key);
                const isCurrent = key === effectiveStep;
                const done = Boolean(chosen) && !isCurrent;
                return (
                  <li key={key}>
                    <button
                      type="button"
                      disabled={!done && !isCurrent}
                      onClick={() => {
                        setStep(key);
                        setQuery("");
                      }}
                      aria-current={isCurrent ? "step" : undefined}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-[var(--radius)] px-3 py-2.5 text-left text-[14px] outline-none transition-colors duration-80 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] disabled:pointer-events-none",
                        isCurrent
                          ? "bg-[var(--surface-3)] font-semibold text-foreground ring-1 ring-border"
                          : "text-muted-foreground",
                        done && "hover:bg-[var(--hover)] hover:text-foreground",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "size-2.5 shrink-0 rounded-full transition-colors duration-80",
                          done
                            ? "bg-foreground"
                            : isCurrent
                              ? "border-2 border-foreground bg-transparent"
                              : "border-2 border-border bg-transparent",
                        )}
                      />
                      <span className="min-w-0 flex-1 truncate">{chosen || STEP_LABELS[key]}</span>
                      {done ? (
                        <ChevronRight size={16} aria-hidden className="ml-auto shrink-0 text-muted-foreground/60" />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Current level list */}
            <div className="flex min-h-0 flex-col bg-background">
              <div className="border-b border-border px-4 py-3">
                <Input
                  ref={searchRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={`Search ${STEP_LABELS[effectiveStep].toLowerCase()}`}
                  aria-label={`Search ${STEP_LABELS[effectiveStep]}`}
                />
              </div>
              <ul className="min-h-0 flex-1 overflow-y-auto p-1.5" aria-label={STEP_LABELS[effectiveStep]}>
                {visibleOptions.length === 0 ? (
                  <li className="px-4 py-10 text-center text-[13px] leading-6 text-muted-foreground">
                    {draft.region && effectiveStep !== "region" && regionData.provinces.length === 0 && regionData.cities.length === 0
                      ? "No entries in this dataset release for this region yet."
                      : `No ${STEP_LABELS[effectiveStep].toLowerCase()} matches "${query}".`}
                  </li>
                ) : (
                  visibleOptions.map((row) => (
                    <li key={row[0]}>
                      <button
                        type="button"
                        onClick={() => pick(effectiveStep, row[0])}
                        className="flex w-full items-center justify-between gap-3 rounded-[calc(var(--radius)-4px)] px-3 py-3 text-left text-[14px] text-foreground outline-none transition-colors duration-80 hover:bg-[var(--hover)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                      >
                        <span className="min-w-0 truncate">{row[1]}</span>
                        <ChevronRight size={16} aria-hidden className="shrink-0 text-muted-foreground/50" />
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