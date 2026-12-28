import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { SegmentedControl } from "@/components/ui/segmented-control";

const OPTIONS = [
  { value: "compact", label: "Compact" },
  { value: "default", label: "Default" },
  { value: "spacious", label: "Spacious" },
];

describe("SegmentedControl radiogroup", () => {
  it("exposes radio semantics with the selected option checked", () => {
    render(<SegmentedControl label="Density" options={OPTIONS} value="default" onChange={() => {}} />);
    expect(screen.getByRole("radiogroup", { name: "Density" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Default" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "Compact" })).toHaveAttribute("aria-checked", "false");
  });

  it("keeps a single tab stop on the selected segment", () => {
    render(<SegmentedControl label="Density" options={OPTIONS} value="default" onChange={() => {}} />);
    expect(screen.getByRole("radio", { name: "Default" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("radio", { name: "Compact" })).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("radio", { name: "Spacious" })).toHaveAttribute("tabindex", "-1");
  });

  it("moves selection and focus with arrow keys, wrapping at the ends", () => {
    const onChange = vi.fn();
    render(<SegmentedControl label="Density" options={OPTIONS} value="default" onChange={onChange} />);
    const current = screen.getByRole("radio", { name: "Default" });

    fireEvent.keyDown(current, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith("spacious");

    fireEvent.keyDown(current, { key: "ArrowLeft" });
    fireEvent.keyDown(current, { key: "ArrowLeft" });
    expect(onChange).toHaveBeenLastCalledWith("compact");
  });

  it("never wraps to a second row and lets labels shrink instead", () => {
    render(<SegmentedControl label="Density" options={OPTIONS} value="default" onChange={() => {}} />);
    const group = screen.getByRole("radiogroup", { name: "Density" });
    expect(group.className).not.toContain("flex-wrap");
    const selected = screen.getByRole("radio", { name: "Default" });
    expect(selected.className).toContain("min-w-0");
    expect(selected.querySelector("span")?.className).toContain("truncate");
  });

  it("selects on click", () => {
    const onChange = vi.fn();
    render(<SegmentedControl label="Density" options={OPTIONS} value="default" onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "Spacious" }));
    expect(onChange).toHaveBeenCalledWith("spacious");
  });
});
