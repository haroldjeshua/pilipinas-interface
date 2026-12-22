"use client";

import { useState, type ReactNode } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";

const OPTIONS = [
  { value: "existing", label: "Existing project" },
  { value: "new", label: "New project" },
  { value: "manual", label: "Manual copy" },
] as const;

type OptionId = (typeof OPTIONS)[number]["value"];

/** Switchable starting points for installation. Panels are server-rendered children. */
export function StartingPoints({
  existing,
  fresh,
  manual,
}: {
  existing: ReactNode;
  fresh: ReactNode;
  manual: ReactNode;
}) {
  const [active, setActive] = useState<OptionId>("existing");
  const panels: Record<OptionId, ReactNode> = { existing, new: fresh, manual };

  return (
    <div className="not-typeset">
      {/* mt-3 matches the typeset h2-to-content rhythm; the panel clears the control by one step. */}
      <div className="mt-3">
        <SegmentedControl
          label="Starting point"
          options={[...OPTIONS]}
          value={active}
          onChange={(next) => setActive(next as OptionId)}
        />
      </div>
      <div key={active} className="pt-5">
        {panels[active]}
      </div>
    </div>
  );
}
