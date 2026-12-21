"use client";

import { useState } from "react";
import { Stepper, type StepperStep } from "@/components/ui/stepper";
import { StatusTracker } from "@/components/ui/status-tracker";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const STEPS: StepperStep[] = [
  { id: "eligibility", label: "Eligibility", description: "Check you qualify before filling anything." },
  { id: "information", label: "Information", description: "Personal details, saved as you go." },
  { id: "documents", label: "Documents", description: "One valid ID; uploads can finish later." },
  { id: "review", label: "Review", description: "Check everything before it is submitted." },
  { id: "confirmation", label: "Confirmation" },
];

const STEP_COPY: Record<string, { title: string; body: string }> = {
  eligibility: {
    title: "Check eligibility first",
    body: "Three questions, a minute to answer. Nobody should fill a long form only to learn they do not qualify.",
  },
  information: {
    title: "Your details, saved as you go",
    body: "Every answer is kept locally as you type, so an interrupted connection never costs the applicant their progress.",
  },
  documents: {
    title: "Documents can finish later",
    body: "One valid ID is enough to proceed. Missing uploads pause the flow — they do not void it.",
  },
  review: {
    title: "Review before you submit",
    body: "Everything entered, in plain language, on one screen. Going back to edit any step is always allowed.",
  },
  confirmation: {
    title: "Received — here is your reference",
    body: "Submitted applications switch to the read-only tracker below, so the applicant can follow dated stages without re-logging in.",
  },
};

export function MultiStepFlowDemo() {
  const [current, setCurrent] = useState("eligibility");
  const index = STEPS.findIndex((s) => s.id === current);
  const copy = STEP_COPY[current];
  const isLast = index === STEPS.length - 1;

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <Stepper
        steps={STEPS}
        currentStep={current}
        onStepChange={setCurrent}
        label="Application progress"
      />
      <section aria-live="polite" aria-label={copy.title} className="flex flex-col gap-2">
        <h3 className="m-0 text-base font-semibold">{copy.title}</h3>
        <p className="m-0 text-sm leading-6 text-muted-foreground">{copy.body}</p>
      </section>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          disabled={index === 0}
          onClick={() => setCurrent(STEPS[index - 1].id)}
        >
          Back
        </Button>
        <Button
          variant="primary"
          disabled={isLast}
          onClick={() => setCurrent(STEPS[index + 1].id)}
        >
          {isLast ? "Submitted" : "Continue"}
        </Button>
        <span className="ml-auto font-mono text-[11px] text-muted-foreground">
          step {index + 1} of {STEPS.length} · draft saved locally
        </span>
      </div>
      {isLast ? (
        <div className="flex flex-col gap-3">
          <Badge color="emerald" variant="dot">
            Application received · DEMO-REF-0042
          </Badge>
          <StatusTracker
            label="Scholarship application status"
            currentStep="verification"
            steps={[
              { id: "received", label: "Received", timestamp: "Dec 16, 9:04 AM" },
              {
                id: "verification",
                label: "Barangay verification",
                description: "Bring your reference number. Dec 17–18, barangay hall.",
              },
              { id: "review", label: "CSWD review", timestamp: "To be announced" },
              { id: "decision", label: "Decision released", timestamp: "To be announced" },
            ]}
          />
        </div>
      ) : null}
    </div>
  );
}
