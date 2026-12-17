import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Stepper, type StepperStep } from "@/components/ui/stepper";

const STEPS: StepperStep[] = [
  { id: "eligibility", label: "Eligibility" },
  { id: "information", label: "Information" },
  { id: "documents", label: "Documents", description: "Bring one valid ID." },
  { id: "review", label: "Review" },
  { id: "confirmation", label: "Confirmation" },
];

describe("Stepper", () => {
  it("renders every step from the start", () => {
    render(<Stepper steps={STEPS} currentStep="documents" onStepChange={() => {}} />);
    for (const step of STEPS) {
      expect(screen.getByText(step.label)).toBeInTheDocument();
    }
    expect(screen.getByText("Bring one valid ID.")).toBeInTheDocument();
  });

  it("marks only the current step with aria-current", () => {
    render(<Stepper steps={STEPS} currentStep="documents" onStepChange={() => {}} />);
    const current = screen.getByText("Documents").closest("li");
    expect(current).toHaveAttribute("aria-current", "step");
    const completed = screen.getByText("Eligibility").closest("li");
    expect(completed).not.toHaveAttribute("aria-current");
  });

  it("makes completed steps navigable native buttons", () => {
    const onStepChange = vi.fn();
    render(<Stepper steps={STEPS} currentStep="documents" onStepChange={onStepChange} />);

    const back = screen.getByRole("button", { name: "Eligibility" });
    expect(back.tagName).toBe("BUTTON");
    fireEvent.click(back);
    expect(onStepChange).toHaveBeenCalledWith("eligibility");
  });

  it("keeps future steps visible but non-interactive", () => {
    render(<Stepper steps={STEPS} currentStep="documents" onStepChange={() => {}} />);

    expect(screen.queryByRole("button", { name: "Review" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Confirmation" })).not.toBeInTheDocument();
    expect(screen.getByText("Review")).toHaveAttribute("aria-disabled", "true");
    // The current step is where the reader is; it is not a control.
    expect(screen.queryByRole("button", { name: "Documents" })).not.toBeInTheDocument();
  });

  it("uses colour-only transitions, so reduced motion removes nothing else", () => {
    render(<Stepper steps={STEPS} currentStep="documents" onStepChange={() => {}} />);
    const markers = screen.getByText("Documents").closest("li")?.querySelectorAll("span");
    const classNames = [...(markers ?? [])].map((el) => el.className).join(" ");
    expect(classNames).toContain("transition-colors");
    expect(classNames).not.toMatch(/animate-|transform/);
  });
});

describe("Stepper controls", () => {
  it("renders no controls by default", () => {
    render(<Stepper steps={STEPS} currentStep="documents" onStepChange={() => {}} />);
    expect(screen.queryByRole("button", { name: "Continue" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Back" })).not.toBeInTheDocument();
  });

  it("steps forward and back through neighbour ids", () => {
    const onStepChange = vi.fn();
    render(<Stepper steps={STEPS} currentStep="documents" onStepChange={onStepChange} showControls />);

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onStepChange).toHaveBeenLastCalledWith("review");

    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(onStepChange).toHaveBeenLastCalledWith("information");
  });

  it("disables Back at the first step and Continue at the last", () => {
    const { rerender } = render(
      <Stepper steps={STEPS} currentStep="eligibility" onStepChange={() => {}} showControls />
    );
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Continue" })).not.toBeDisabled();

    rerender(<Stepper steps={STEPS} currentStep="confirmation" onStepChange={() => {}} showControls />);
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Back" })).not.toBeDisabled();
  });

  it("offers the same controls in the horizontal orientation", () => {
    const onStepChange = vi.fn();
    render(
      <Stepper orientation="horizontal" steps={STEPS} currentStep="documents" onStepChange={onStepChange} showControls />
    );

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onStepChange).toHaveBeenLastCalledWith("review");
  });
});

describe("Stepper horizontal", () => {
  it("keeps the same state semantics in a row", () => {
    const onStepChange = vi.fn();
    render(
      <Stepper orientation="horizontal" steps={STEPS} currentStep="documents" onStepChange={onStepChange} />
    );

    const current = screen.getByText("Documents").closest("li");
    expect(current).toHaveAttribute("aria-current", "step");

    fireEvent.click(screen.getByRole("button", { name: /Eligibility/ }));
    expect(onStepChange).toHaveBeenCalledWith("eligibility");

    expect(screen.queryByRole("button", { name: /Review/ })).not.toBeInTheDocument();
    expect(screen.getByText("Review")).toBeInTheDocument();
  });
});
