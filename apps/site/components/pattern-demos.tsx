"use client";

import { useState } from "react";

const steps = ["Eligibility", "Information", "Documents", "Review", "Confirmation"] as const;

export function MultiStepFlowDemo() {
  const [step, setStep] = useState(1);

  return (
    <div className="not-prose rounded-xl border border-border-subtle overflow-hidden">
      <div className="px-4 py-3 bg-surface-muted border-b border-border-subtle">
        <span className="text-xs font-medium text-text-tertiary uppercase tracking-wider">
          Live Demo — Multi-Step Service Flow
        </span>
      </div>
      <div className="p-4">
        <ol aria-label="Progress" className="flex items-center gap-0 mb-6">
          {steps.map((s, i) => {
            const index = i + 1;
            const state = index === step ? "current" : index < step ? "complete" : "upcoming";
            return (
              <li
                key={s}
                aria-current={state === "current" ? "step" : undefined}
                className="flex-1 flex flex-col items-center"
              >
                <div
                  aria-hidden="true"
                  className={`size-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                    state === "current"
                      ? "bg-ph-blue-600 text-white"
                      : state === "complete"
                        ? "bg-ph-green-500 text-white"
                        : "bg-surface-muted text-text-tertiary"
                  }`}
                >
                  {state === "complete" ? "✓" : index}
                </div>
                <span className="text-[10px] text-text-tertiary mt-1 text-center leading-tight max-w-16">
                  {s}
                </span>
              </li>
            );
          })}
        </ol>
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-border-subtle p-4 bg-surface-base text-center"
        >
          <p className="text-sm text-text-primary font-medium">
            Step {step}: {steps[step - 1]}
          </p>
          <p className="text-xs text-text-tertiary mt-1">
            Interactive demo — click below to navigate
          </p>
        </div>
        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="px-3 py-1.5 text-xs rounded-md border border-border-default bg-surface-base text-text-primary disabled:opacity-40 hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ph-focus-ring)]"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setStep(Math.min(steps.length, step + 1))}
            disabled={step === steps.length}
            className="px-3 py-1.5 text-xs rounded-md bg-ph-blue-600 text-white disabled:opacity-40 hover:bg-ph-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ph-focus-ring)]"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
