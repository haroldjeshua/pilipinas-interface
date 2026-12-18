"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { StatusTracker, type StatusTrackerStep } from "@/components/ui/status-tracker";

const ON_TRACK: StatusTrackerStep[] = [
  { id: "submitted", label: "Application submitted", timestamp: "Nov 28, 2026" },
  { id: "documents", label: "Documents verified", timestamp: "Dec 2, 2026" },
  {
    id: "interview",
    label: "Interview scheduled",
    description: "Dec 19, 9:00 AM at the provincial office. Bring your reference number.",
    timestamp: "Dec 10, 2026",
  },
  { id: "decision", label: "Decision", timestamp: "To be announced" },
];

const RETURNED: StatusTrackerStep[] = [
  { id: "submitted", label: "Application submitted", timestamp: "Nov 28, 2026" },
  {
    id: "correction",
    label: "Returned for correction",
    description: "The ID photo is blurry. Re-upload a clearer copy by Dec 12 to keep your slot.",
    timestamp: "Dec 5, 2026",
    attention: true,
  },
  { id: "review", label: "Final review", timestamp: "To be announced" },
  { id: "decision", label: "Decision", timestamp: "To be announced" },
];

export function StatusTrackerDemo() {
  const [scenario, setScenario] = useState<"track" | "returned">("track");
  const steps = scenario === "track" ? ON_TRACK : RETURNED;
  const current = scenario === "track" ? "interview" : "correction";

  return (
    <div className="w-full max-w-sm">
      <div className="mb-4">
        <SegmentedControl
          label="Scenario"
          options={[
            { value: "track", label: "On track" },
            { value: "returned", label: "Returned" },
          ]}
          value={scenario}
          onChange={(value) => setScenario(value as "track" | "returned")}
        />
      </div>
      <StatusTracker steps={steps} currentStep={current} label="Scholarship application status" />
    </div>
  );
}
