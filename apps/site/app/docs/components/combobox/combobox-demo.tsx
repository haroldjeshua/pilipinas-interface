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

const examples = [
  { value: "manila", label: "Manila (City)" },
  { value: "quezon-city", label: "Quezon City" },
  { value: "cebu", label: "Cebu City" },
  { value: "davao", label: "Davao City" },
  { value: "benguet", label: "Benguet (Province)" },
  { value: "ilocos-norte", label: "Ilocos Norte (Province)" },
];

export function ComboboxDemo() {
  const [value, setValue] = useState("");
  return (
    <Combobox items={examples} value={value} onValueChange={(next) => setValue(next as string)}>
      <ComboboxInput placeholder="Pick a place" />
      <ComboboxContent>
        <ComboboxEmpty>No place found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => {
            const entry = item as (typeof examples)[number];
            return (
              <ComboboxItem key={entry.value} value={entry.value}>
                {entry.label}
              </ComboboxItem>
            );
          }}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
