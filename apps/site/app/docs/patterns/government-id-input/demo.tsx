"use client";

import { useState } from "react";
import {
  GovernmentIdInput,
  DEFAULT_GOVERNMENT_IDS,
  type GovernmentIdSelection,
} from "@/components/ui/government-id-input";

export function GovernmentIdDemo() {
  const [selection, setSelection] = useState<GovernmentIdSelection>({ type: "", number: "" });
  return (
    <div className="not-typeset flex max-w-sm flex-col gap-2">
      <GovernmentIdInput
        value={selection}
        onChange={setSelection}
        types={DEFAULT_GOVERNMENT_IDS.slice(0, 6)}
      />
      <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
        {selection.type ? `${selection.type}: ${selection.number || "(no number typed)"}` : "No ID selected yet."}
      </p>
    </div>
  );
}
