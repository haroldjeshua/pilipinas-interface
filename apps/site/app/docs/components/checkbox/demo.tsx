"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

export function CheckboxDemo() {
  const [items, setItems] = useState({ a: true, b: false, c: false });
  const selected = Object.values(items).filter(Boolean).length;
  return (
    <div className="flex flex-col gap-3">
      {([
        ["a", "May valid ID (UMID, PhilHealth, driver's license, passport)"],
        ["b", "Barangay certification attached"],
        ["c", "Passport photo attached (white background)"],
      ] as const).map(([key, label]) => (
        <label key={key} className="flex items-start gap-3 text-[13px] leading-5 text-neutral-800 dark:text-neutral-200">
          <Checkbox
            checked={items[key]}
            onCheckedChange={(next: boolean) => setItems((s) => ({ ...s, [key]: next }))}
          />
          {label}
        </label>
      ))}
      <p className="text-[12px] text-neutral-500 dark:text-neutral-400">
        {selected} of 3 requirements met — submit is enabled at 3.
      </p>
    </div>
  );
}
