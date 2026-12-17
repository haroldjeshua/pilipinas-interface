"use client";

import { useState } from "react";
import { Stepper, type StepperStep } from "@/components/ui/stepper";

const STEPS: StepperStep[] = [
  { id: "eligibility", label: "Eligibility", description: "Check if you qualify before you start." },
  { id: "information", label: "Information", description: "Personal details, saved as you go." },
  { id: "documents", label: "Documents", description: "Bring one valid ID when you claim it." },
  { id: "review", label: "Review", description: "Check everything before submitting." },
  { id: "confirmation", label: "Confirmation" },
];

const SHORT_STEPS: StepperStep[] = [
  { id: "eligibility", label: "Eligibility" },
  { id: "documents", label: "Documents" },
  { id: "confirmation", label: "Confirmation" },
];

export function StepperHorizontalDemo() {
  const [current, setCurrent] = useState("documents");
  return (
    <Stepper
      orientation="horizontal"
      steps={SHORT_STEPS}
      currentStep={current}
      onStepChange={setCurrent}
      label="Application progress"
      showControls
    />
  );
}

export function StepperDemo() {
  const [current, setCurrent] = useState("documents");
  const index = STEPS.findIndex((step) => step.id === current);

  return (
    <div className="w-full max-w-sm">
      <Stepper steps={STEPS} currentStep={current} onStepChange={setCurrent} label="Application progress" showControls />
      <p className="m-0 mt-2 flex items-center justify-between text-[11px] leading-4 text-neutral-500">
        <span>Completed steps stay clickable. Tap Eligibility to go back.</span>
        <span className="font-mono text-[10px] text-neutral-400">
          step {index + 1} of {STEPS.length}
        </span>
      </p>
    </div>
  );
}
