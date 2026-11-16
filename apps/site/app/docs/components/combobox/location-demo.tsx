"use client";

import { useState } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/components/ui/combobox";
import { PSGC_REGIONS } from "@/lib/psgc-regions";

export function LocationDemo() {
  const [region, setRegion] = useState("");
  const selected = PSGC_REGIONS.find((r) => r.code === region);
  return (
    <div className="flex flex-col gap-3">
      <Combobox
        items={PSGC_REGIONS.map((r) => ({ value: r.code, label: r.name }))}
        value={region}
        onValueChange={(next) => setRegion(next as string)}
      >
        <ComboboxInput placeholder="Select your region" />
        <ComboboxContent>
          <ComboboxEmpty>No region found.</ComboboxEmpty>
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
      <p className="text-[12px] text-neutral-500" aria-live="polite">
        {selected ? (
          <>
            Selected: <span className="font-medium text-neutral-700 dark:text-neutral-300">{selected.name}</span>
          </>
        ) : (
          "No region selected yet."
        )}
      </p>
    </div>
  );
}
