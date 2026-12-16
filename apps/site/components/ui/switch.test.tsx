import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Switch } from "@/components/ui/switch";

describe("Switch keyboard interaction", () => {
  it("exposes switch semantics with its label and checked state", () => {
    render(<Switch label="Notifications" checked={false} onToggle={() => {}} />);
    const control = screen.getByRole("switch", { name: "Notifications" });
    expect(control).toHaveAttribute("aria-checked", "false");
  });

  it("toggles from Space and Enter", () => {
    const onToggle = vi.fn();
    render(<Switch label="Notifications" checked={false} onToggle={onToggle} />);
    const control = screen.getByRole("switch", { name: "Notifications" });

    // Space activates on keyup, like a native button.
    fireEvent.keyDown(control, { key: " " });
    fireEvent.keyUp(control, { key: " " });
    expect(onToggle).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(control, { key: "Enter" });
    expect(onToggle).toHaveBeenCalledTimes(2);
  });

  it("does not toggle while disabled", () => {
    const onToggle = vi.fn();
    render(<Switch label="Notifications" checked={false} onToggle={onToggle} disabled />);
    const control = screen.getByRole("switch", { name: "Notifications" });

    fireEvent.keyDown(control, { key: " " });
    expect(onToggle).not.toHaveBeenCalled();
  });
});
