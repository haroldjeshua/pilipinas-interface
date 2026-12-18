import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { StatusTracker, type StatusTrackerStep } from "@/components/ui/status-tracker";

const STEPS: StatusTrackerStep[] = [
  { id: "submitted", label: "Application submitted", timestamp: "Nov 28, 2026" },
  { id: "documents", label: "Documents verified", timestamp: "Dec 2, 2026" },
  {
    id: "correction",
    label: "Returned for correction",
    description: "Re-upload a clearer copy of your valid ID.",
    timestamp: "Dec 5, 2026",
    attention: true,
  },
  { id: "interview", label: "Interview", timestamp: "To be announced" },
];

describe("StatusTracker", () => {
  it("renders every recorded stage with its timestamp", () => {
    render(<StatusTracker steps={STEPS} currentStep="correction" />);
    for (const step of STEPS) {
      expect(screen.getByText(step.label)).toBeInTheDocument();
    }
    expect(screen.getByText("Nov 28, 2026")).toBeInTheDocument();
    expect(screen.getByText("Re-upload a clearer copy of your valid ID.")).toBeInTheDocument();
  });

  it("marks the current step for assistive technology", () => {
    render(<StatusTracker steps={STEPS} currentStep="documents" />);
    expect(screen.getByText("Documents verified").closest("li")).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("Application submitted").closest("li")).not.toHaveAttribute("aria-current");
  });

  it("defaults the current step to the latest event", () => {
    render(<StatusTracker steps={STEPS} />);
    expect(screen.getByText("Interview").closest("li")).toHaveAttribute("aria-current", "step");
  });

  it("is read-only: no step is a control", () => {
    render(<StatusTracker steps={STEPS} currentStep="correction" />);
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });

  it("keeps state off colour alone: attention steps carry their words", () => {
    render(<StatusTracker steps={STEPS} currentStep="correction" />);
    const item = screen.getByText("Returned for correction").closest("li");
    expect(item).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("Re-upload a clearer copy of your valid ID.")).toBeInTheDocument();
  });
});
