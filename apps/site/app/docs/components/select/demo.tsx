"use client";

import { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectSeparator,
} from "@/components/ui/select";

const REGIONS = [
  { value: "ncr", label: "National Capital Region" },
  { value: "region-3", label: "Central Luzon" },
  { value: "region-4a", label: "CALABARZON" },
  { value: "region-7", label: "Central Visayas" },
];

export function SelectDemo() {
  const [value, setValue] = useState("ncr");

  return (
    <div className="not-typeset w-full max-w-xs">
      <Select value={value} onValueChange={setValue}>
        <SelectTrigger placeholder="Choose a region" aria-label="Region" />
        <SelectContent>
          <SelectLabel>Common regions</SelectLabel>
          {REGIONS.map((region, index) => (
            <SelectItem key={region.value} index={index} value={region.value}>
              {region.label}
            </SelectItem>
          ))}
          <SelectSeparator />
          <SelectLabel>Other regions</SelectLabel>
          <SelectItem index={REGIONS.length} value="other">
            Other region
          </SelectItem>
        </SelectContent>
      </Select>
      <p className="mt-2 font-mono text-[10px] text-neutral-400">value: {value}</p>
    </div>
  );
}
