"use client";

import { useState } from "react";
import { GovernmentIdInput, type GovernmentIdSelection, type GovernmentIdType } from "@/components/ui/government-id-input";

const DEMO_TYPES: readonly GovernmentIdType[] = [
  { id: "umid", label: "UMID", labelFil: "UMID", format: "12 digits", pattern: /^\d{12}$/, placeholder: "123456789012", issuingAuthority: "SSS / GSIS", example: "1234-5678-9012" },
  { id: "passport", label: "Passport", labelFil: "Pasaporte", format: "1 letter + 7 digits + optional letter", pattern: /^[A-Za-z]\d{7}[A-Za-z]?$/, placeholder: "P1234567M", issuingAuthority: "DFA", example: "P1234567M" },
  { id: "sss", label: "SSS ID", labelFil: "SSS", format: "10 digits (XX-XXXXXXX-X)", pattern: /^\d{2}-\d{7}-\d{1}$/, placeholder: "12-3456789-0", issuingAuthority: "SSS", example: "12-3456789-0" },
  { id: "philhealth", label: "PhilHealth ID", labelFil: "PhilHealth", format: "12 digits (XX-XXXXXXX-X)", pattern: /^\d{2}-\d{7}-\d{1}$/, placeholder: "12-3456789-0", issuingAuthority: "PhilHealth", example: "12-3456789-0" },
  { id: "gsis", label: "GSIS ID", labelFil: "GSIS", format: "8 digits", pattern: /^\d{8}$/, placeholder: "12345678", issuingAuthority: "GSIS", example: "1234-5678" },
  { id: "drivers-license", label: "Driver's License", labelFil: "Lisensiya sa Pagmamaneho", format: "2 letters + 6–7 digits", pattern: /^[A-Za-z]{2}\d{2}-?\d{2}-?\d{4,5}$/, placeholder: "AB12-34-567890", issuingAuthority: "LTO", example: "AB12-34-567890" },
];

export function GovernmentIdDemo() {
  const [selection, setSelection] = useState<GovernmentIdSelection>({ type: "", number: "" });
  return (
    <div className="not-typeset flex max-w-sm flex-col gap-2">
      <GovernmentIdInput
        value={selection}
        onChange={setSelection}
        types={DEMO_TYPES}
      />
      <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
        {selection.type ? `${selection.type}: ${selection.number || "(no number typed)"}` : "No ID selected yet."}
      </p>
    </div>
  );
}
